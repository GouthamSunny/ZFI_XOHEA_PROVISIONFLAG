sap.ui.define(['sap/ui/core/mvc/ControllerExtension', "sap/ui/export/Spreadsheet"], function (ControllerExtension, Spreadsheet) {
    'use strict';

    ControllerExtension.extend('zfixoheaprovisionflag.ext.controller.ExportData', {
        /**
         * Generated event handler.
         *
         * @param oContext the context of the page on which the event was fired. `undefined` for list report page.
         * @param aSelectedContexts the selected contexts of the table rows.
         */
       
        ExportData: async function () {

			let aSelectedContexts = this.base.getExtensionAPI().getSelectedContexts();

			if (!aSelectedContexts || !aSelectedContexts.length) {
				sap.m.MessageBox.information("Please select at least one record for export.");
				return;
			}

			try {

				// Date conversion function: MM-DD-YYYY
				let formatDate = function (vDate) {

					if (!vDate) {
						return "";
					}

					let oDate;

					if (vDate instanceof Date) {
						oDate = vDate;
					} else if (typeof vDate === "string" && /^\d{4}-\d{2}-\d{2}$/.test(vDate)) {
						let aParts = vDate.split("-");
						oDate = new Date(
							Number(aParts[0]),
							Number(aParts[1]) - 1,
							Number(aParts[2])
						);
					} else {
						oDate = new Date(vDate);
					}

					if (isNaN(oDate.getTime())) {
						return vDate;
					}

					let sMonth = String(oDate.getMonth() + 1).padStart(2, "0");
					let sDay = String(oDate.getDate()).padStart(2, "0");
					let sYear = oDate.getFullYear();

					return sMonth + "-" + sDay + "-" + sYear;
				};

				let aData = aSelectedContexts.map(function (oContext) {
					return oContext.getObject();
				});



				let aExportData = aData.map(function (oData) {

					return {
						CompanyCode: oData.Compnaycode,
						XONumber: oData.Xonum,
						VoucherNumber: oData.Vocherno,
						XOCount: oData.Xocount,
						VoucherReversal: oData.Vocherrev,
						XODate: formatDate(oData.Xodate),
						TourDate: formatDate(oData.Tourdate),
						TourCode: oData.Tourcode,
						FileCode: oData.Filecode,
						VoucherType: oData.Vochertype,
						VendorCode: oData.Vendorcode,
						TransactionCurrency: oData.Currency,
						CompanyCodeCurrency: oData.Loccurrency,
						XOAmountTransactionCurrency: oData.Amountdoc,
						ROE: oData.Roe,
						XOAmountCompanyCodeCurrency: oData.Amountloc,
						Signatory: oData.Signatory,
						Location: oData.Location,
						SBU: oData.Sbu,
						ServiceDate: formatDate(oData.Servdate),
						DocDate: formatDate(oData.Docdate),
						PostingDate: formatDate(oData.Postingdate),
						ProcessingStatus: oData.Procstatus,
						ProcessStatusDate : oData.ProcessStatusDate,
						XOPostingPeriod: oData.Postperiod,
						SAPDocNumber: oData.Sapdocnum,
						XOHeaderText: oData.Docheadtxt,
						GLPostingKey: oData.Glpostkey,
						CostCenter: oData.Costcenter,
						ProfitCenter: oData.Profitcenter,
						BusinessPlace: oData.Businessplace,
						SectionCode: oData.Sectioncode,
						Segment: oData.Segment,
						ProvisionFlag: oData.Provflag,
						BillPassedAmount: oData.Billpassedamt,
						VendorPostingKey: oData.Vendorpostkey,
						AvailableAmount: oData.Availamount
					};

				});




				let aColumns = [
					{ label: "Company Code", property: "CompanyCode", type: "string" },
					{ label: "XO Number", property: "XONumber", type: "string" },
					{ label: "Voucher Number", property: "VoucherNumber", type: "string" },
					{ label: "XO Count", property: "XOCount", type: "string" },
					{ label: "Voucher Reversal", property: "VoucherReversal", type: "string" },
					{ label: "XO Date", property: "XODate", type: "string" },
					{ label: "Tour Date", property: "TourDate", type: "string" },
					{ label: "Tour Code", property: "TourCode", type: "string" },
					{ label: "File Code", property: "FileCode", type: "string" },
					{ label: "Voucher Type", property: "VoucherType", type: "string" },
					{ label: "Vendor Code", property: "VendorCode", type: "string" },
					{ label: "Transaction Currency", property: "TransactionCurrency", type: "string" },
					{ label: "Company Code Currency", property: "CompanyCodeCurrency", type: "string" },
					{ label: "XO Amount In Transaction Currency", property: "XOAmountTransactionCurrency", type: "string" },
					{ label: "ROE", property: "ROE", type: "string" },
					{ label: "XO Amount In Company Code Currency", property: "XOAmountCompanyCodeCurrency", type: "string" },
					{ label: "Signatory", property: "Signatory", type: "string" },
					{ label: "Location", property: "Location", type: "string" },
					{ label: "SBU", property: "SBU", type: "string" },
					{ label: "Service Date", property: "ServiceDate", type: "string" },
					{ label: "Doc Date", property: "DocDate", type: "string" },
					{ label: "XO Posting Date", property: "PostingDate", type: "string" },
					{ label: "Processing Status", property: "ProcessingStatus", type: "string" },
					{ label: "Processing Status Date", property: "ProcessStatusDate", type: "string" },
					{ label: "XO Posting Period", property: "XOPostingPeriod", type: "string" },
					{ label: "SAP Doc Number", property: "SAPDocNumber", type: "string" },
					{ label: "XO Header Text", property: "XOHeaderText", type: "string" },
					{ label: "Posting Key - GL Account Leg", property: "GLPostingKey", type: "string" },
					{ label: "Cost Center", property: "CostCenter", type: "string" },
					{ label: "Profit Center", property: "ProfitCenter", type: "string" },
					{ label: "Business Place", property: "BusinessPlace", type: "string" },
					{ label: "Section Code", property: "SectionCode", type: "string" },
					{ label: "Segment", property: "Segment", type: "string" },
					{ label: "Provision Flag", property: "ProvisionFlag", type: "string" },
					{ label: "Bill Passed Amount", property: "BillPassedAmount", type: "string" },
					{ label: "Posting Key - Vendor Leg", property: "VendorPostingKey", type: "string" },
					{ label: "Available Amount", property: "AvailableAmount", type: "string" }
				];


				let oSpreadsheet = new Spreadsheet({
					workbook: {
						columns: aColumns,
						context: {
							sheetName: "XOHEA Report"
						}
					},
					dataSource: aExportData,
					fileName: "XOHEA_Export_Report.xlsx"
				});

				await oSpreadsheet.build();
				oSpreadsheet.destroy();

				sap.m.MessageToast.show(
					aExportData.length + " record(s) exported successfully."
				);

			} catch (oError) {

				sap.m.MessageBox.error(
					"Error while exporting Excel: " + oError.message
				);
			}
		}
        // };
    });

});