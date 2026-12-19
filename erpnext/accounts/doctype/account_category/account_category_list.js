const accountCategoryLabels = {
	"Cash and Cash Equivalents": __("Cash and Cash Equivalents"),
	"Cost of Goods Sold": __("Cost of Goods Sold"),
	"Current Tax Liabilities": __("Current Tax Liabilities"),
	"Finance Costs": __("Finance Costs"),
	"Intangible Assets": __("Intangible Assets"),
	"Investment Income": __("Investment Income"),
	"Long-term Borrowings": __("Long-term Borrowings"),
	"Long-term Investments": __("Long-term Investments"),
	"Long-term Provisions": __("Long-term Provisions"),
	"Operating Expenses": __("Operating Expenses"),
	"Other Current Assets": __("Other Current Assets"),
	"Other Current Liabilities": __("Other Current Liabilities"),
	"Other Direct Costs": __("Other Direct Costs"),
	"Other Non-current Assets": __("Other Non-current Assets"),
	"Other Non-current Liabilities": __("Other Non-current Liabilities"),
	"Other Operating Income": __("Other Operating Income"),
	"Other Payables": __("Other Payables"),
	"Other Receivables": __("Other Receivables"),
	"Reserves and Surplus": __("Reserves and Surplus"),
	"Revenue from Operations": __("Revenue from Operations"),
	"Share Capital": __("Share Capital"),
	"Short-term Borrowings": __("Short-term Borrowings"),
	"Short-term Investments": __("Short-term Investments"),
	"Short-term Provisions": __("Short-term Provisions"),
	"Stock Assets": __("Stock Assets"),
	"Tangible Assets": __("Tangible Assets"),
	"Tax Expense": __("Tax Expense"),
	"Trade Payables": __("Trade Payables"),
	"Trade Receivables": __("Trade Receivables"),
};

const formatAccountCategoryName = (value) => accountCategoryLabels[value] || value;

frappe.listview_settings["Account Category"] = {
	formatters: {
		name: formatAccountCategoryName,
		account_category_name: formatAccountCategoryName,
	},
};
