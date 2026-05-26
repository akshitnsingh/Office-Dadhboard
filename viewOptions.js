import {
  GridView as AccordionIcon,
  CalendarToday as CardIcon,
  TableChart as TableIcon,
  Dashboard as KanbanIcon
} from '@mui/icons-material';

export const viewOptions = [
  {
    id: 'accordion',
    name: 'Accordion',
    icon: AccordionIcon,
    title: 'Accordion View',
    description: 'Collapsible date groups with bulk actions'
  },
  {
    id: 'card',
    name: 'Cards',
    icon: CardIcon,
    title: 'Card View',
    description: 'Detailed cards grouped by date'
  },
  {
    id: 'table',
    name: 'Table',
    icon: TableIcon,
    title: 'Table View',
    description: 'Traditional table with date headers'
  },
  {
    id: 'kanban',
    name: 'Kanban',
    icon: KanbanIcon,
    title: 'Kanban View',
    description: 'Status-based columns for workflow'
  }
];
