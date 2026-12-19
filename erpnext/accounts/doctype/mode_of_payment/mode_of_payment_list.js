const modeOfPaymentLabels = {
	Cheque: __("Cheque"),
	Cash: __("Cash"),
	"Credit Card": __("Credit Card"),
	"Wire Transfer": __("Wire Transfer"),
	"Bank Draft": __("Bank Draft"),
};

const formatModeOfPaymentName = (value) => modeOfPaymentLabels[value] || value;

frappe.listview_settings["Mode of Payment"] = {
	formatters: {
		name: formatModeOfPaymentName,
		mode_of_payment: formatModeOfPaymentName,
	},
};
