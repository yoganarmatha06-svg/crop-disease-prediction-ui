export interface Client {
  id: string;
  name: string;
  email: string;
  phone: string;
  company: string;
  status: 'lead' | 'active' | 'inactive';
  lastContact: string;
  notes?: string;
}


export interface Employee {
  id: string;
  name: string;
  email: string;
  designation: string;
  department: string;
  role: 'admin' | 'manager' | 'employee';
  status: 'active' | 'on_leave' | 'inactive';
  joinDate: Date;
  imageUrl: string;
}

export interface Project {
  id: string;
  name: string;
  clientId: string;
  description: string;
  deadline: Date;
  budget: number;
  status: 'not_started' | 'in_progress' | 'on_hold' | 'completed';
  progress: number;
}