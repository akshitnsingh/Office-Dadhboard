import React, { useState, useCallback, useMemo } from 'react';
import {
  Box,
  Typography,
  Paper,
  Grid,
  Button,
  Alert,
  CircularProgress,
  useMediaQuery
} from '@mui/material';
import {
  CloudUpload,
  Assessment,
  BarChart,
  PieChart
} from '@mui/icons-material';
import { PieChart as RechartsPieChart, Pie, Cell, BarChart as RechartsBarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import * as XLSX from 'xlsx';

const TimeReports = () => {
  const [uploadedData, setUploadedData] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const [isDragActive, setIsDragActive] = useState(false);
  const [filterRange, setFilterRange] = useState('All');
  const [selectedMetric, setSelectedMetric] = useState('');
  const isXs = useMediaQuery('(max-width:600px)');

  const renderPieLabel = useCallback((props) => {
    const RADIAN = Math.PI / 180;
    const { cx, cy, midAngle, outerRadius, percent, name, payload } = props;
    const labelRadius = outerRadius * 1.15;
    const x = cx + labelRadius * Math.cos(-midAngle * RADIAN);
    const y = cy + labelRadius * Math.sin(-midAngle * RADIAN);
    const fontSize = isXs ? 10 : 12;
    const labelColor = (payload && payload.color) ? payload.color : '#333';
    
    // Show label only for filtered item when filtering is active, or all labels when no filter
    if (filterRange && filterRange !== 'All' && !payload?.isFiltered) {
      return null;
    }
    
    return (
      <text x={x} y={y} fill={labelColor} stroke="#fff" strokeWidth={0.8} paintOrder="stroke" textAnchor={x > cx ? 'start' : 'end'} dominantBaseline="central" style={{ fontSize }}>
        {`${name} ${(percent * 100).toFixed(0)}%`}
      </text>
    );
  }, [isXs, filterRange]);

  // Real data only; no sample fallback

  const handleDragEnter = useCallback((e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragActive(true);
  }, []);

  const handleDragLeave = useCallback((e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragActive(false);
  }, []);

  const handleDragOver = useCallback((e) => {
    e.preventDefault();
    e.stopPropagation();
  }, []);

  const handleDrop = useCallback((e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragActive(false);
    
    const files = e.dataTransfer.files;
    if (files && files[0]) {
      handleFileUpload(files[0]);
    }
  }, []);

  const handleFileUpload = (file) => {
    if (!file.name.endsWith('.xlsx') && !file.name.endsWith('.xls')) {
      setError('Please upload an Excel file (.xlsx or .xls)');
      return;
    }

    setIsLoading(true);
    setError(null);

    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const data = new Uint8Array(e.target.result);
        const workbook = XLSX.read(data, { type: 'array' });

        // Strategy:
        // - Use first sheet as pie data: columns [Category, Value]
        // - Use second sheet (if available) as bar data: columns [Day, Hours]
        const sheetNames = workbook.SheetNames;
        if (!sheetNames || sheetNames.length === 0) {
          throw new Error('Workbook is empty');
        }

        // Parse Pie Data from first sheet
        const pieSheetName = sheetNames[0];
        const firstSheet = workbook.Sheets[pieSheetName];
        const pieJson = XLSX.utils.sheet_to_json(firstSheet, { header: 1, defval: '' });
        // Expect header row: Category | Value
        const pieHeaderRow = Array.isArray(pieJson) && pieJson.length ? pieJson[0] : [];
        const pieRows = pieJson.slice(1).filter(r => r.length >= 2 && r[0] !== '' && r[1] !== '');
        const parsedPieData = pieRows.map((row, idx) => ({
          name: String(row[0]),
          value: Number(row[1]) || 0,
          color: ['#4A90E2','#7ED321','#F5A623','#BD10E0','#B8E986','#50E3C2','#D0021B','#9013FE','#F8E71C','#417505'][idx % 10]
        }));

        // Parse Bar/Wide Data from second sheet if present; otherwise derive from first
        let parsedBarData = [];
        let parsedBarWideData = [];
        let barSheetName = null;
        let barHeaderRow = [];
        if (sheetNames.length > 1) {
          barSheetName = sheetNames[1];
          const secondSheet = workbook.Sheets[barSheetName];
          const barJson = XLSX.utils.sheet_to_json(secondSheet, { header: 1, defval: '' });
          barHeaderRow = Array.isArray(barJson) && barJson.length ? barJson[0] : [];
          // Build wide data: first column is category, remaining numeric columns are metrics
          const barRows = barJson.slice(1).filter(r => r.length >= 2 && r[0] !== '');
          parsedBarWideData = barRows.map(row => {
            const name = String(row[0]);
            const values = {};
            for (let i = 1; i < (barHeaderRow?.length || row.length); i++) {
              const key = String(barHeaderRow[i] || `Metric ${i}`);
              values[key] = Number(row[i]) || 0;
            }
            return { name, values };
          });
          // Default barData using the second column if available
          parsedBarData = parsedBarWideData.map(item => ({ name: item.name, hours: Object.values(item.values)[0] || 0 }));
        } else {
          // Single-sheet: build wide data from all columns in first sheet
          const rows = pieJson.slice(1).filter(r => r.length >= 2 && r[0] !== '');
          parsedBarWideData = rows.map(row => {
            const name = String(row[0]);
            const values = {};
            for (let i = 1; i < (pieHeaderRow?.length || row.length); i++) {
              const key = String(pieHeaderRow[i] || `Metric ${i}`);
              values[key] = Number(row[i]) || 0;
            }
            return { name, values };
          });
          // Default barData using the second column if available
          parsedBarData = parsedBarWideData.map(item => ({ name: item.name, hours: Object.values(item.values)[0] || 0 }));
          barHeaderRow = pieHeaderRow;
          barSheetName = pieSheetName;
        }

        // Validate parsed data; require at least one row
        const finalPie = parsedPieData;
        const finalBar = parsedBarData;
        if (!finalPie.length && !finalBar.length) {
          throw new Error('No data rows found in the uploaded file');
        }

        // Build dynamic titles from headers when possible
        const categoryLabel = (pieHeaderRow && pieHeaderRow[0]) ? String(pieHeaderRow[0]) : 'Category';
        const valueLabel = (pieHeaderRow && pieHeaderRow[1]) ? String(pieHeaderRow[1]) : 'Value';
        const barCategoryLabel = (barHeaderRow && barHeaderRow[0]) ? String(barHeaderRow[0]) : 'Category';
        const barValueLabel = (barHeaderRow && barHeaderRow[1]) ? String(barHeaderRow[1]) : 'Hours';

        const numericKeys = (barHeaderRow || []).slice(1).map((h, idx) => String(h || `Metric ${idx+1}`));
        const meta = {
          pieTitle: `Distribution of ${valueLabel} by ${categoryLabel}`,
          barTitle: `${barValueLabel} by ${barCategoryLabel}`,
          barValueLabel,
          barCategoryLabel,
          metricOptions: numericKeys,
          colorPalette: ['#4A90E2','#7ED321','#F5A623','#BD10E0','#B8E986','#50E3C2','#D0021B','#9013FE','#F8E71C','#417505']
        };

        setUploadedData({ pieData: finalPie, barData: finalBar, barWideData: parsedBarWideData, meta });
        if (numericKeys && numericKeys.length) {
          setSelectedMetric(numericKeys[0]);
        }
        setFilterRange('All');
      } catch (err) {
        console.error(err);
        setError('Failed to parse the Excel file. Please check the format.');
      } finally {
        setIsLoading(false);
      }
    };
    reader.onerror = () => {
      setIsLoading(false);
      setError('Unable to read the file.');
    };
    reader.readAsArrayBuffer(file);
  };

  const handleFileInputChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      handleFileUpload(file);
    }
  };

  const barOptions = useMemo(() => {
    if (!uploadedData?.barData) return ['All'];
    const names = Array.from(new Set(uploadedData.barData.map((d) => String(d.name))));
    return ['All', ...names];
  }, [uploadedData]);

  const metricOptions = useMemo(() => {
    const opts = uploadedData?.meta?.metricOptions || [];
    return opts.length ? ['All', ...opts] : opts;
  }, [uploadedData]);

  React.useEffect(() => {
    if (!selectedMetric && metricOptions.length) {
      setSelectedMetric(metricOptions[0]); // defaults to 'All' when present
    }
  }, [metricOptions, selectedMetric]);

  const displayedBarData = useMemo(() => {
    if (!uploadedData) return [];
    // If 'All' metrics selected, include all columns
    if (uploadedData.barWideData && selectedMetric === 'All') {
      const rows = uploadedData.barWideData.map(item => ({ name: item.name, ...item.values }));
      return (filterRange && filterRange !== 'All') ? rows.filter(d => String(d.name) === String(filterRange)) : rows;
    }
    const base = (uploadedData.barWideData && selectedMetric)
      ? uploadedData.barWideData.map(item => ({ name: item.name, [selectedMetric]: Number(item.values?.[selectedMetric]) || 0 }))
      : uploadedData.barData;
    if (filterRange && filterRange !== 'All') {
      return base.filter((d) => String(d.name) === String(filterRange));
    }
    return base;
  }, [uploadedData, filterRange, selectedMetric]);

  const displayedPieData = useMemo(() => {
    if (!uploadedData) return [];
    
    // If wide data is available and a metric is selected, derive pie from it so it matches bar
    if (uploadedData.barWideData && selectedMetric && selectedMetric !== 'All') {
      const palette = uploadedData.meta?.colorPalette || ['#4A90E2','#7ED321','#F5A623','#BD10E0','#B8E986','#50E3C2','#D0021B','#9013FE','#F8E71C','#417505'];
      let data = uploadedData.barWideData.map((item, idx) => ({
        name: item.name,
        value: Number(item.values?.[selectedMetric]) || 0,
        color: palette[idx % palette.length],
        isFiltered: filterRange && filterRange !== 'All' && String(item.name) === String(filterRange)
      }));
      
      // Don't filter the data - show all data but mark which one is filtered
      return data;
    }

    // If 'All' metrics are selected, sum across all metric columns per category
    if (uploadedData.barWideData && selectedMetric === 'All') {
      const palette = uploadedData.meta?.colorPalette || ['#4A90E2','#7ED321','#F5A623','#BD10E0','#B8E986','#50E3C2','#D0021B','#9013FE','#F8E71C','#417505'];
      let data = uploadedData.barWideData.map((item, idx) => {
        const total = Object.values(item.values || {}).reduce((sum, n) => sum + (Number(n) || 0), 0);
        return {
          name: item.name,
          value: total,
          color: palette[idx % palette.length],
          isFiltered: filterRange && filterRange !== 'All' && String(item.name) === String(filterRange)
        };
      });
      return data;
    }
    
    // Fallback to original pie data
    const palette = uploadedData.meta?.colorPalette || ['#4A90E2','#7ED321','#F5A623','#BD10E0','#B8E986','#50E3C2','#D0021B','#9013FE','#F8E71C','#417505'];
    let data = uploadedData.pieData.map((item, idx) => ({
      ...item,
      color: item.color || palette[idx % palette.length],
      isFiltered: filterRange && filterRange !== 'All' && String(item.name) === String(filterRange)
    }));
    
    return data;
  }, [uploadedData, filterRange, selectedMetric]);

  const exportToCSV = () => {
    if (!uploadedData) return;
    const categoryLabel = uploadedData?.meta?.barCategoryLabel || 'Category';
    const currentMetricLabel = selectedMetric === 'All' ? (uploadedData?.meta?.metricOptions || []).join(',') : (selectedMetric || uploadedData?.meta?.barValueLabel || 'Value');

    // Only export BAR data (exclude pie chart data entirely)
    let barHeader;
    let barRows;
    if (uploadedData.barWideData && selectedMetric === 'All') {
      const keys = uploadedData.meta?.metricOptions || [];
      barHeader = `${categoryLabel},${keys.join(',')}`;
      barRows = displayedBarData.map((row) => `${row.name},${keys.map(k => Number(row[k]) || 0).join(',')}`);
    } else {
      const metricKey = selectedMetric || 'hours';
      barHeader = `${categoryLabel},${currentMetricLabel}`;
      const barSource = displayedBarData; // This already respects filtering
      barRows = barSource.map((b) => `${b.name},${Number(b[metricKey]) || 0}`);
    }

    const csv = [barHeader, ...barRows].join('\n');

    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', 'time-report.csv');
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <Box sx={{ p: 3 ,ml:{sm:-3,md:0}}}>
      {/* Header Section */}
      <Box sx={{ mb: 4 }}>
        <Typography variant="h4" component="h1" gutterBottom sx={{ 
          color: 'rgb(77, 46, 131)',
          fontWeight: 'bold'
        }}>
          Time Reports Dashboard
        </Typography>
        <Typography variant="body1" color="text.secondary" sx={{ mb: 3 }}>
          Upload an Excel file to generate comprehensive time tracking reports and analytics.
        </Typography>
      </Box>

      {/* File Upload Dropzone */}
      <Paper
        sx={{
          p: uploadedData ? 2 : 4,
          mb: 4,
          border: '2px dashed',
          borderColor: uploadedData ? '#4caf50' : (isDragActive ? 'rgb(77, 46, 131)' : 'rgba(0,0,0,0.23)'),
          backgroundColor: uploadedData ? 'rgba(76, 175, 80, 0.05)' : (isDragActive ? 'rgba(77, 46, 131, 0.05)' : 'transparent'),
          transition: 'all 0.3s ease',
          cursor: 'pointer',
          textAlign: 'center',
          '&:hover': {
            borderColor: uploadedData ? '#4caf50' : 'rgb(77, 46, 131)',
            backgroundColor: uploadedData ? 'rgba(76, 175, 80, 0.1)' : 'rgba(77, 46, 131, 0.05)'
          }
        }}
        onDragEnter={handleDragEnter}
        onDragLeave={handleDragLeave}
        onDragOver={handleDragOver}
        onDrop={handleDrop}
        onClick={() => document.getElementById('file-input').click()}
      >
        <input
          id="file-input"
          type="file"
          accept=".xlsx,.xls"
          onChange={handleFileInputChange}
          style={{ display: 'none' }}
        />
        
        {isLoading ? (
          <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
            <CircularProgress size={60} sx={{ color: 'rgb(77, 46, 131)', mb: 2 }} />
            <Typography variant="h6" color="text.secondary">
              Processing Excel file...
            </Typography>
          </Box>
        ) : (
          <Box>
            {console.log('Dropzone rendering, uploadedData:', uploadedData)}
            <CloudUpload sx={{ fontSize: uploadedData ? 40 : 60, color: uploadedData ? '#4caf50' : 'rgb(77, 46, 131)', mb: 2 }} />
            <Typography variant="h6" gutterBottom sx={{ color: uploadedData ? '#4caf50' : 'inherit' }}>
              {uploadedData ? 'File imported successfully!' : 'Drop your Excel file here or click to browse'}
            </Typography>
            <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
              {uploadedData ? 'Your data has been processed and charts are ready' : 'Supports .xlsx and .xls formats'}
            </Typography>
            <Button
              variant="contained"
              sx={{ 
                backgroundColor: 'rgb(77, 46, 131)',
                '&:hover': { backgroundColor: 'rgb(77, 46, 131)', opacity: 0.9 }
              }}
              onClick={uploadedData ? () => {
                setUploadedData(null);
                setFilterRange('All');
                setSelectedMetric('');
              } : undefined}
            >
              {uploadedData ? 'Upload Another File' : 'Choose File'}
            </Button>
          </Box>
        )}
      </Paper>

      {/* Error Alert */}
      {error && (
        <Alert severity="error" sx={{ mb: 3 }}>
          {error}
        </Alert>
      )}

      {/* Charts Section */}
      {uploadedData ? (
        <Box>
          <Box sx={{ display: 'flex', alignItems: { xs: 'stretch', sm: 'center' }, justifyContent: 'space-between', mb: 3, flexDirection: { xs: 'column', sm: 'row' }, gap: { xs: 2, sm: 0 } }}>
            <Typography variant="h5" sx={{ color: 'rgb(77, 46, 131)', fontWeight: 'bold' }}>
              Data Visualization
            </Typography>
            <Box sx={{ display: 'flex', alignItems: { xs: 'stretch', sm: 'center' }, gap: 2, flexDirection: { xs: 'column', sm: 'row' }, width: { xs: '100%', sm: 'auto' } }}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, width: { xs: '100%', sm: 'auto' } }}>
                <Typography variant="body2" color="text.secondary">Filter:</Typography>
                <select
                  value={filterRange}
                  onChange={(e) => setFilterRange(e.target.value)}
                  style={{ padding: '8px 10px', borderRadius: 4, border: '1px solid rgba(0,0,0,0.23)', width: isXs ? '100%' : 'auto' }}
                >
                  {barOptions.map((opt) => (
                    <option key={opt} value={opt}>{opt}</option>
                  ))}
                </select>
              </Box>
              <select
                value={selectedMetric}
                onChange={(e) => setSelectedMetric(e.target.value)}
                style={{ padding: '8px 10px', borderRadius: 4, border: '1px solid rgba(0,0,0,0.23)', width: isXs ? '100%' : 'auto' }}
              >
                {metricOptions.map((opt) => (
                  <option key={opt} value={opt}>{opt}</option>
                ))}
              </select>
              <Button variant="outlined" onClick={exportToCSV} sx={{ borderColor: 'rgb(77, 46, 131)', color: 'rgb(77, 46, 131)', width: { xs: '100%', sm: 'auto' } }}>
                Export CSV
              </Button>
            </Box>
          </Box>

          <Grid container spacing={3}>
            {/* Pie Chart */}
            <Grid item xs={12} md={6}>
              <Paper sx={{ p: 2, height: { xs: 260, sm: 340, md: 420 }, minWidth: { sm: 560 ,md: 760,lg: 580,xl:623} }}>
                <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                  <PieChart sx={{ mr: 1, color: 'rgb(77, 46, 131)', fontSize: 20 }} />
                  <Typography variant="h6" sx={{ fontWeight: 'bold', fontSize: { xs: '0.95rem', sm: '1.1rem' } }}>
                    {selectedMetric ? `Distribution of ${selectedMetric} by ${uploadedData?.meta?.barCategoryLabel || 'Category'}` : (uploadedData?.meta?.pieTitle || `Time Distribution by Category (${uploadedData?.pieData?.length || 0} categories)`)}
                  </Typography>
                </Box>
                <Box sx={{ width: '100%', height: { xs: 200, sm: 300, md: 320 } }}>
                  <ResponsiveContainer width="100%" height="100%">
                    <RechartsPieChart>
                      <Pie
                        data={displayedPieData || []}
                        cx="50%"
                        cy="50%"
                        labelLine={false}
                        label={renderPieLabel}
                        outerRadius={isXs ? 60 : 100}
                        fill="#8884d8"
                        dataKey="value"
                      >
                        {(displayedPieData || []).map((entry, index) => (
                          <Cell 
                            key={`cell-${index}`} 
                            fill={entry.color} 
                            fillOpacity={filterRange && filterRange !== 'All' ? (entry.isFiltered ? 1 : 0.3) : 1}
                            stroke={filterRange && filterRange !== 'All' && entry.isFiltered ? '#000' : 'none'}
                            strokeWidth={filterRange && filterRange !== 'All' && entry.isFiltered ? 2 : 0}
                          />
                        ))}
                      </Pie>
                      <Tooltip />
                    </RechartsPieChart>
                  </ResponsiveContainer>
                </Box>
              </Paper>
            </Grid>

            {/* Bar Chart */}
            <Grid item xs={12} md={6}>
              <Paper sx={{ p: 2, height: { xs: 280, sm: 360, md: 420 }, minWidth: { xs:273,sm: 560 ,md: 760,lg: 580,xl:623} }}>
                <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                  <BarChart sx={{ mr: 1, color: 'rgb(77, 46, 131)', fontSize: 20 }} />
                  <Typography variant="h6" sx={{ fontWeight: 'bold', fontSize: { xs: '0.95rem', sm: '1.1rem' } }}>
                    {selectedMetric ? `${selectedMetric} by ${uploadedData?.meta?.barCategoryLabel || 'Category'}` : (uploadedData?.meta?.barTitle || 'Weekly Hours Breakdown')}
                  </Typography>
                </Box>
                <Box sx={{ width: '100%', height: { xs: 220, sm: 300, md: 320 } }}>
                  <ResponsiveContainer width="100%" height="100%">
                    <RechartsBarChart data={displayedBarData} margin={{ top: 5, right: 10, left: isXs ? -30 : 10, bottom: 60 }}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis 
                        dataKey="name" 
                        interval={0} 
                        tickMargin={15} 
                        tick={{ 
                          fontSize: 12, 
                          angle: -30,
                          fill: '#333',
                          textAnchor: 'end'
                        }} 
                      />
                      <YAxis tick={{ fontSize: isXs ? 10 : 12 }} />
                      <Tooltip />
                      {selectedMetric === 'All' && uploadedData?.barWideData
                        ? (
                          (uploadedData?.meta?.metricOptions || []).map((key, idx) => (
                            <Bar
                              key={key}
                              name={key}
                              dataKey={key}
                              fill={(uploadedData?.meta?.colorPalette || ['#4A90E2','#7ED321','#F5A623','#BD10E0','#B8E986','#50E3C2','#D0021B','#9013FE','#F8E71C','#417505'])[idx % ((uploadedData?.meta?.colorPalette || []).length || 10)]}
                            />
                          ))
                        )
                        : (
                          <Bar name={selectedMetric || uploadedData?.meta?.barValueLabel || 'Value'} dataKey={selectedMetric || 'hours'} fill="rgb(77, 46, 131)" />
                        )}
                    </RechartsBarChart>
                  </ResponsiveContainer>
                  <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', mt:{xs:-3,sm:-3,md:0}   }}>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                      <Box sx={{ width: 12, height: 12, backgroundColor: 'rgb(77, 46, 131)', borderRadius: 1 }}></Box>
                      <Typography variant="body2" sx={{ fontSize: isXs ? 10 : 12 }}>
                        {selectedMetric || uploadedData?.meta?.barValueLabel || 'Value'}
                      </Typography>
                    </Box>
                  </Box>
                </Box>
              </Paper>
            </Grid>
          </Grid>

        </Box>
      ) : (
        <Box sx={{ p: 4, textAlign: 'center', color: 'text.secondary' }}>
          <Assessment sx={{ fontSize: 48, color: 'rgb(77, 46, 131)', mb: 1 }} />
          <Typography variant="h6" sx={{ mb: 1 }}>No data to display</Typography>
          <Typography variant="body2">Upload an Excel file above to generate charts.</Typography>
        </Box>
      )}
    </Box>
  );
};

export default TimeReports;


