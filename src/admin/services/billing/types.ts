export interface BillingCustomer {
  id: string;

  customer_id: string;
  customer_name: string;

  mobile_number: string;
  address: string;

  isp_name: string;

  serial_number: string;
  copy_number: string;

  portal_password: string;

  plan_id: string;
  plan_name: string;
  plan_amount: number;
  plan_validity: number;

  renewal_date: string;
  expiry_date?: string;
  payment_date: string;

  total_due_amount: number;
  total_paid_amount: number;

  created_at: string;
  updated_at: string;
}

export interface BillingPayment {
  id: string;

  customer_id: string;

  amount: number;

  payment_date: string;

  source?: string;

  created_at?: string;
}

export interface BillingPlan {
  id: string;

  name: string;

  price: number;

  validity_days: number;

  speed?: string;

  description?: string;

  popular?: boolean;
}

export interface DashboardStats {

  totalCustomers: number;

  activeCustomers: number;

  dueCustomers: number;

  expiredCustomers: number;

  totalDue: number;

  totalRevenue: number;

  todayCollection: number;

}

export interface BillingTransaction {

  id: string;

  customer_id: string;

  type: string;

  amount: number;

  description?: string;

  created_at: string;

}