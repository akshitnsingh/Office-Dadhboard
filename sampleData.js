/**
 * Sample data for testing infinite scroll functionality
 * This file contains realistic HR gallery data for testing purposes
 */

export const sampleCategories = [
  'Marketing', 'Events', 'Profiles', 'Training', 'Workplace', 
  'Company', 'Team Building', 'Office', 'HR Documents', 
  'Presentations', 'Reports', 'Photos', 'Videos', 'Documents',
  'Finance', 'Legal', 'IT', 'Operations', 'Sales', 'Customer Service',
  'Research', 'Development', 'Quality Assurance', 'Security', 'Compliance'
];

export const sampleNames = [
  'Sarah Chen', 'Mike Johnson', 'Lisa Wang', 'David Brown', 'Emma Davis', 
  'Alex Thompson', 'Maria Garcia', 'John Smith', 'Anna Wilson', 'Tom Lee', 
  'Jennifer Kim', 'Robert Taylor', 'Michelle Rodriguez', 'James Wilson', 
  'Amanda Clark', 'Christopher Lee', 'Jessica Martinez', 'Daniel Anderson', 
  'Ashley White', 'Matthew Thomas', 'Nicole Jackson', 'Kevin Moore',
  'Rachel Green', 'Mark Davis', 'Laura Wilson', 'Steven Brown', 'Amy Johnson',
  'Michael Rodriguez', 'Sarah Williams', 'David Kim', 'Lisa Anderson', 'James Taylor',
  'Emily Chen', 'Robert Garcia', 'Jennifer Brown', 'Christopher Wilson', 'Amanda Lee',
  'Matthew Johnson', 'Ashley Davis', 'Daniel Martinez', 'Nicole Thompson', 'Kevin Wang',
  'Rachel Smith', 'Mark Wilson', 'Laura Garcia', 'Steven Chen', 'Amy Rodriguez',
  'Michael Brown', 'Sarah Taylor', 'David Anderson', 'Lisa Williams', 'James Kim'
];

export const sampleTitles = [
  // Marketing
  'Corporate Hero Banner', 'Brand Guidelines', 'Marketing Campaign', 'Product Launch', 'Sales Materials',
  'Client Presentation', 'Brand Workshop', 'Marketing Strategy', 'Social Media Content', 'Email Templates',
  
  // Events
  'Company Event', 'Annual Conference', 'Team Building', 'Holiday Party', 'Birthday Celebration',
  'Award Ceremony', 'Farewell Party', 'New Employee Welcome', 'Company Retreat', 'Town Hall Meeting',
  
  // Training
  'Training Session', 'Workshop Session', 'Safety Training', 'Diversity Workshop', 'Onboarding Guide',
  'Performance Review', 'Leadership Summit', 'Sales Training', 'Customer Success', 'Training Materials',
  
  // Workplace
  'Office Workspace', 'Office Tour', 'Office Decor', 'Workspace Setup', 'Meeting Room',
  'Team Photo', 'Group Activity', 'Company Culture', 'Mission Statement', 'Vision Board',
  
  // HR Documents
  'Employee Handbook', 'Policy Update', 'New Hire Orientation', 'Employee Portrait', 'HR Policies',
  'Benefits Guide', 'Code of Conduct', 'Workplace Guidelines', 'Employee Directory', 'Org Chart',
  
  // Presentations
  'Board Presentation', 'All Hands Meeting', 'Department Meeting', 'Project Kickoff', 'Quarterly Review',
  'Client Demo', 'Product Demo', 'Sales Pitch', 'Strategy Session', 'Planning Meeting',
  
  // Reports
  'Monthly Report', 'Quarterly Analysis', 'Annual Review', 'Performance Metrics', 'Budget Report',
  'Project Status', 'Team Performance', 'Client Feedback', 'Market Analysis', 'Financial Summary',
  
  // Photos
  'Team Meeting', 'Office Photos', 'Event Photos', 'Product Photos', 'Client Photos',
  'Company Photos', 'Team Photos', 'Event Coverage', 'Behind the Scenes', 'Candid Shots',
  
  // Finance
  'Budget Report', 'Financial Analysis', 'Expense Report', 'Revenue Summary', 'Cost Analysis',
  'Investment Review', 'Financial Planning', 'Audit Report', 'Tax Documents', 'Payroll Summary',
  
  // Legal
  'Contract Review', 'Legal Compliance', 'Policy Document', 'Terms of Service', 'Privacy Policy',
  'Legal Agreement', 'Compliance Report', 'Risk Assessment', 'Legal Notice', 'Regulatory Update',
  
  // IT
  'System Documentation', 'Technical Manual', 'Software Guide', 'Network Diagram', 'Security Protocol',
  'IT Policy', 'System Architecture', 'Database Schema', 'API Documentation', 'Troubleshooting Guide',
  
  // Operations
  'Process Flow', 'Operational Manual', 'Workflow Diagram', 'Standard Operating Procedure', 'Quality Control',
  'Inventory Report', 'Supply Chain', 'Logistics Plan', 'Operational Metrics', 'Process Improvement',
  
  // Sales
  'Sales Report', 'Customer Analysis', 'Market Research', 'Sales Strategy', 'Lead Generation',
  'Customer Feedback', 'Sales Forecast', 'Competitor Analysis', 'Pricing Strategy', 'Sales Training',
  
  // Customer Service
  'Customer Support Guide', 'FAQ Document', 'Service Manual', 'Customer Feedback', 'Support Ticket',
  'Service Level Agreement', 'Customer Journey', 'Support Metrics', 'Escalation Process', 'Customer Survey',
  
  // Research
  'Research Report', 'Market Analysis', 'User Study', 'Data Analysis', 'Survey Results',
  'Research Methodology', 'Findings Summary', 'Statistical Analysis', 'Research Proposal', 'Literature Review',
  
  // Development
  'Project Plan', 'Development Roadmap', 'Technical Specification', 'Code Review', 'Testing Plan',
  'Release Notes', 'Feature Documentation', 'Bug Report', 'Performance Analysis', 'Development Metrics',
  
  // Quality Assurance
  'Test Plan', 'Quality Metrics', 'Defect Report', 'Test Results', 'Quality Standards',
  'Testing Checklist', 'Quality Review', 'Compliance Check', 'Audit Report', 'Quality Improvement',
  
  // Security
  'Security Policy', 'Risk Assessment', 'Security Audit', 'Incident Report', 'Security Training',
  'Access Control', 'Data Protection', 'Security Guidelines', 'Threat Analysis', 'Security Compliance',
  
  // Compliance
  'Compliance Report', 'Regulatory Update', 'Policy Review', 'Audit Checklist', 'Compliance Training',
  'Regulatory Change', 'Compliance Metrics', 'Risk Management', 'Governance Report', 'Compliance Assessment'
];

/**
 * Generate sample data for testing
 * @param {number} count - Number of items to generate
 * @returns {Array} Array of sample data objects
 */
export const generateSampleData = (count = 500) => {
  return Array.from({ length: count }, (_, i) => {
    const title = sampleTitles[i % sampleTitles.length];
    const titleWithNumber = i >= sampleTitles.length ? `${title} ${Math.floor(i / sampleTitles.length) + 1}` : title;
    
    // Generate more realistic file sizes based on category
    const category = sampleCategories[i % sampleCategories.length];
    let fileSize;
    if (['Photos', 'Videos'].includes(category)) {
      fileSize = `${(Math.random() * 10 + 2).toFixed(1)} MB`; // Larger for media
    } else if (['Documents', 'Reports', 'Presentations'].includes(category)) {
      fileSize = `${(Math.random() * 3 + 0.5).toFixed(1)} MB`; // Medium for documents
    } else {
      fileSize = `${(Math.random() * 2 + 0.1).toFixed(1)} MB`; // Smaller for other files
    }

    // Generate dates over a longer period (last 2 years)
    const date = new Date(Date.now() - Math.random() * 730 * 24 * 60 * 60 * 1000).toISOString().split('T')[0];
    
    // Generate multiple images for some cards (about 30% of cards will have 2 images)
    const hasMultipleImages = Math.random() < 0.3;
    const imageCount = hasMultipleImages ? 2 : 1;
    
    const images = Array.from({ length: imageCount }, (_, imgIndex) => ({
      id: `${i + 1}_${imgIndex + 1}`,
      src: `https://picsum.photos/400/300?seed=${i + 1}_${imgIndex + 1}`,
      title: imgIndex === 0 ? titleWithNumber : `${titleWithNumber} - View ${imgIndex + 1}`,
      description: imgIndex === 0 
        ? `This is a sample ${category.toLowerCase()} document for testing purposes. It contains relevant information and data for the ${category} category.`
        : `Additional view of the ${category.toLowerCase()} document. This provides a different perspective or detail of the same content.`
    }));

    return {
      id: i + 1,
      title: titleWithNumber,
      name: sampleNames[i % sampleNames.length],
      category: category,
      size: fileSize,
      date: date,
      src: images[0].src, // Keep the first image as the main src for backward compatibility
      images: images, // New property for multiple images
      description: `This is a sample ${category.toLowerCase()} document for testing purposes. It contains relevant information and data for the ${category} category.`,
      tags: [
        category,
        sampleNames[i % sampleNames.length].split(' ')[0],
        'sample',
        'test',
        'hr-gallery'
      ]
    };
  });
};

/**
 * Pre-generated sample data for immediate use
 */
export const sampleData = generateSampleData(500);

/**
 * Get sample data by category
 * @param {string} category - Category to filter by
 * @returns {Array} Filtered sample data
 */
export const getSampleDataByCategory = (category) => {
  return sampleData.filter(item => item.category === category);
};

/**
 * Search sample data
 * @param {string} query - Search query
 * @returns {Array} Filtered sample data
 */
export const searchSampleData = (query) => {
  const lowerQuery = query.toLowerCase();
  return sampleData.filter(item => 
    item.title.toLowerCase().includes(lowerQuery) ||
    item.name.toLowerCase().includes(lowerQuery) ||
    item.category.toLowerCase().includes(lowerQuery) ||
    item.description.toLowerCase().includes(lowerQuery)
  );
};

export default {
  sampleCategories,
  sampleNames,
  sampleTitles,
  generateSampleData,
  sampleData,
  getSampleDataByCategory,
  searchSampleData
};
