const financialReportTemplateLabels = {
	"Financial Ratios Analysis": __("Financial Ratios Analysis"),
	"Standard Balance Sheet (IFRS)": __("Standard Balance Sheet (IFRS)"),
	"Horizontal Balance Sheet (Columnar)": __("Horizontal Balance Sheet (Columnar)"),
	"Horizontal Profit and Loss (Columnar)": __("Horizontal Profit and Loss (Columnar)"),
	"Standard Cash Flow Statement (IFRS)": __("Standard Cash Flow Statement (IFRS)"),
	"Standard Profit and Loss (IFRS)": __("Standard Profit and Loss (IFRS)"),
};

const formatFinancialReportTemplateName = (value) => financialReportTemplateLabels[value] || value;

frappe.listview_settings["Financial Report Template"] = {
	formatters: {
		name: formatFinancialReportTemplateName,
		template_name: formatFinancialReportTemplateName,
	},
};
