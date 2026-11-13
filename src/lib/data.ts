import dashboardJson from "../data/dashboard_data.json";
import retentionAuditJson from "../data/retention_audit.json";
import { DashboardData, RetentionAudit } from "../types/data";

export const dashboardData: DashboardData = dashboardJson as unknown as DashboardData;
export const retentionAudit: RetentionAudit = retentionAuditJson as unknown as RetentionAudit;
