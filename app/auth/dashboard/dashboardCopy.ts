export const dashboardCopy = {
  "formDataNotice": "Submitting stores the information you provide in AeroSun Energy’s database so we can respond to or manage your request.",
  "invoiceReceipt": {
    "defaultValues": {
      "customerName": "",
      "companyName": "",
      "email": "",
      "phone": "",
      "invoiceNumber": "",
      "projectName": "",
      "invoiceDate": "",
      "amount": "",
      "paymentMode": "",
      "receiptNote": "",
      "paymentReceived": false
    },
    "labels": {
      "badge": "Invoice",
      "title": "Invoice and receipt template",
      "description": "Generate a brief invoice and receipt record for payment confirmation, project billing, and customer acknowledgment for renewable energy solutions.",
      "sections": {
        "summary": {
          "title": "1. Invoice summary",
          "text": "The invoice records the project value, purchase order reference, payment mode, and customer acknowledgment for services rendered or equipment supplied. It acts as a commercial record for part payment, final settlement, and receipt tracking."
        },
        "paymentBreakdown": {
          "title": "2. Payment breakdown",
          "items": [
            {
              "label": "Advance:",
              "text": "Initial deposit or milestone payment before project execution."
            },
            {
              "label": "Progress billing:",
              "text": "Amount billed at agreed project phases or material dispatch milestones."
            },
            {
              "label": "Final settlement:",
              "text": "Balance payment on commissioning, handover, and final documentation."
            }
          ]
        },
        "acknowledgement": {
          "title": "3. Receipt and acknowledgement",
          "text": "Receipt acknowledgement confirms the customer has received payment documentation and accepted the amount as final, subject to the project agreement, tax conditions, and supporting commercial terms recorded in the transaction."
        },
        "support": {
          "title": "4. Support and dispute handling",
          "text": "Any discrepancy in billing, payment schedule, or receipt details should be reported promptly. Clarifications can be reviewed through the customer support process, the project agreement, and the commercial documentation associated with the project."
        }
      },
      "formTitle": "Receipt form",
      "formHeading": "Create invoice record",
      "fields": {
        "customerName": {
          "label": "Customer name",
          "placeholder": "Enter your full name"
        },
        "companyName": {
          "label": "Company name",
          "placeholder": "Optional company / organization"
        },
        "email": {
          "label": "Email address",
          "placeholder": "you@example.com"
        },
        "phone": {
          "label": "Phone number",
          "placeholder": "+91 98765 43210"
        },
        "invoiceNumber": {
          "label": "Invoice number",
          "placeholder": "INV-2026-001"
        },
        "projectName": {
          "label": "Project name",
          "placeholder": "Solar rooftop project"
        },
        "invoiceDate": {
          "label": "Invoice date"
        },
        "amount": {
          "label": "Invoice amount",
          "placeholder": "Example: ₹4,50,000"
        },
        "paymentMode": {
          "label": "Payment mode",
          "placeholder": "Select payment mode"
        },
        "receiptNote": {
          "label": "Receipt note / remarks",
          "placeholder": "Add booking notes, payment reference, GST detail, and any remarks relevant to the invoice."
        },
        "paymentReceived": "I confirm that the payment for this invoice has been received and acknowledged as part of the project record."
      },
      "paymentOptions": [
        "Bank transfer",
        "UPI",
        "Cheque",
        "Cash",
        "Demand draft",
        "Other"
      ],
      "submit": "Submit invoice",
      "submitting": "Submitting..."
    },
    "validation": {
      "customerName": "Customer name is required.",
      "email": "Please enter a valid email address.",
      "phoneLength": "Use a 10-digit Indian mobile number, optionally with +91.",
      "phoneFormat": "Enter a valid Indian mobile number starting with 6-9, optionally with +91.",
      "invoiceNumber": "Please enter the invoice number.",
      "projectName": "Please enter the project name.",
      "invoiceDate": "Please enter the invoice date.",
      "amount": "Please enter the invoice amount.",
      "paymentMode": "Please select the payment mode.",
      "receiptNote": "Please provide a brief receipt note or remarks.",
      "paymentReceived": "Please confirm that the payment has been received."
    },
    "feedback": {
      "success": "Your invoice has been submitted successfully.",
      "error": "There was a problem submitting your request. Please try again."
    },
    "email": {
      "subject": "Invoice & Receipt - {invoiceNumber}",
      "title": "INVOICE AND RECEIPT TEMPLATE",
      "separator": "===========================",
      "customerName": "Customer Name",
      "companyName": "Company Name",
      "notProvided": "Not provided",
      "email": "Email",
      "phone": "Phone",
      "invoiceNumber": "Invoice Number",
      "projectName": "Project Name",
      "invoiceDate": "Invoice Date",
      "amount": "Amount",
      "paymentMode": "Payment Mode",
      "paymentReceived": "Payment Received",
      "yes": "Yes",
      "no": "No",
      "receiptNotes": "Receipt Notes:"
    }
  },
  "purchaseOrder": {
    "defaultValues": {
      "customerName": "",
      "companyName": "",
      "email": "",
      "phone": "",
      "poNumber": "",
      "projectTitle": "",
      "supplierName": "",
      "productLine": "",
      "quantity": "",
      "unitPrice": "",
      "totalValue": "",
      "deliverySchedule": "",
      "warranty": "",
      "termsAccepted": false
    },
    "labels": {
      "badge": "Purchase order",
      "title": "Purchase order and supplier agreement template",
      "description": "Use this template to record the purchase order, commercial terms, delivery expectations, and supplier agreement acceptance for renewable energy equipment and services.",
      "sections": {
        "summary": {
          "title": "1. Purchase order summary",
          "text": "This purchase order confirms the supply of equipment, materials, installation support, or associated services as agreed between the buyer and the supplier. Final order details are governed by the approved scope, pricing, timelines, and commercial conditions described in this document."
        },
        "commercialTerms": {
          "title": "2. Commercial terms",
          "items": [
            {
              "label": "Advance payment:",
              "text": "30% of the total contract value is payable on order confirmation."
            },
            {
              "label": "Procurement stage:",
              "text": "40% is payable upon equipment procurement and dispatch scheduling."
            },
            {
              "label": "Installation stage:",
              "text": "20% is payable upon site installation and commissioning verification."
            },
            {
              "label": "Final settlement:",
              "text": "10% is retained until final documentation, testing, and closing formalities are completed."
            }
          ]
        },
        "delivery": {
          "title": "3. Delivery and execution",
          "text": "The supplier shall provide goods and services in accordance with the agreed schedule, quality standards, and site access conditions. Delivery timelines may be revised if client approvals, import constraints, weather, or local access conditions affect execution."
        },
        "warranty": {
          "title": "4. Warranty and support",
          "text": "All supplied equipment, materials, and installation workmanship are subject to the applicable manufacturer warranty and service support terms. Maintenance, after-sales service, and AMC arrangements will be governed by the final scope and contract documents."
        },
        "riskCompliance": {
          "title": "5. Risk and compliance",
          "text": "The supplier shall comply with all relevant quality, safety, labour, and statutory requirements applicable to the project. The buyer remains responsible for site access, local permissions, and any third-party approvals required for project execution."
        }
      },
      "formTitle": "Order acceptance",
      "formHeading": "Confirm order details",
      "fields": {
        "customerName": {
          "label": "Customer name",
          "placeholder": "Enter your full name"
        },
        "companyName": {
          "label": "Company name",
          "placeholder": "Optional company / organization"
        },
        "email": {
          "label": "Email address",
          "placeholder": "you@example.com"
        },
        "phone": {
          "label": "Phone number",
          "placeholder": "+91 98765 43210"
        },
        "poNumber": {
          "label": "Purchase order number",
          "placeholder": "PO-2026-001"
        },
        "projectTitle": {
          "label": "Project title",
          "placeholder": "Residential solar installation"
        },
        "supplierName": {
          "label": "Supplier name",
          "placeholder": "Supplier / vendor name"
        },
        "productLine": {
          "label": "Product line",
          "placeholder": "Select product line"
        },
        "quantity": {
          "label": "Quantity",
          "placeholder": "Example: 12 units"
        },
        "unitPrice": {
          "label": "Unit price",
          "placeholder": "Example: ₹42,000"
        },
        "totalValue": {
          "label": "Total value",
          "placeholder": "Example: ₹5,04,000"
        },
        "deliverySchedule": {
          "label": "Delivery schedule",
          "placeholder": "Example: 30-45 days from order confirmation"
        },
        "warranty": {
          "label": "Warranty details",
          "placeholder": "Example: 5 years product warranty"
        },
        "termsAccepted": "I accept the purchase order terms, commercial conditions, and supplier agreement as stated above."
      },
      "productOptions": [
        "Solar PV modules",
        "Inverters and controllers",
        "Batteries and storage",
        "Wind turbine equipment",
        "Mounting and balance of system",
        "Maintenance and AMC"
      ],
      "submit": "Confirm purchase order",
      "submitting": "Submitting..."
    },
    "validation": {
      "customerName": "Customer name is required.",
      "email": "Please enter a valid email address.",
      "phoneLength": "Use a 10-digit Indian mobile number, optionally with +91.",
      "phoneFormat": "Enter a valid Indian mobile number starting with 6-9, optionally with +91.",
      "poNumber": "Please enter the purchase order number.",
      "projectTitle": "Please enter the project title.",
      "supplierName": "Please enter the supplier name.",
      "productLine": "Please select the product line.",
      "quantity": "Please enter the quantity.",
      "unitPrice": "Please enter the unit price.",
      "totalValue": "Please enter the total value.",
      "deliverySchedule": "Please enter the delivery schedule.",
      "warranty": "Please enter the warranty details.",
      "termsAccepted": "Please accept the purchase terms and agreement."
    },
    "feedback": {
      "success": "Your purchase order has been submitted successfully.",
      "error": "There was a problem submitting your request. Please try again."
    },
    "email": {
      "subject": "Purchase Order Confirmation - {poNumber}",
      "title": "PURCHASE ORDER AND SUPPLIER AGREEMENT",
      "separator": "===================================",
      "customerName": "Customer Name",
      "companyName": "Company Name",
      "notProvided": "Not provided",
      "email": "Email",
      "phone": "Phone",
      "poNumber": "PO Number",
      "projectTitle": "Project Title",
      "supplierName": "Supplier Name",
      "productLine": "Product Line",
      "quantity": "Quantity",
      "unitPrice": "Unit Price",
      "totalValue": "Total Value",
      "deliverySchedule": "Delivery Schedule",
      "warranty": "Warranty",
      "termsAccepted": "Terms accepted by customer: Yes"
    }
  },
  "customerEnquiryPage": {
    "eyebrow": "Customer Enquiry",
    "title": "Solar Project Quotation",
    "description": "Complete the technical and commercial proposal with the customer and project details.",
    "companyName": "AeroSun Energy Private Limited",
    "companyTagline": "Power from Sun and Wind.",
    "proposalTitle": "Solar Energy System – Technical & Commercial Proposal",
    "phoneValue": "+91 8099181075",
    "revisionPlaceholder": "00",
    "acceptanceValue": "Accepted",
    "parameter": "Parameter",
    "proposedSpecification": "Proposed Specification",
    "company": {
      "cin": "CIN:",
      "cinValue": "U35106AP2026PTC128748",
      "registeredOffice": "Registered Office:",
      "registeredOfficeValue": "D.No. 11-184, Gollavanigunta, T.N. Pallem, Tirupati, Andhra Pradesh – 517501, India.",
      "msme": "MSME/Udyam:",
      "msmeValue": "Registered",
      "startupIndia": "Startup India:",
      "startupIndiaValue": "DPIIT Recognised",
      "website": "Website:",
      "websiteValue": "aerosunenergy.in",
      "email": "Email:",
      "phone": "Phone:"
    },
    "sections": [
      "Company Details",
      "Customer Details",
      "Project Overview",
      "Proposed System Technical Specifications",
      "Bill of Materials (BOM)",
      "Project Price Breakdown",
      "Estimated Energy Generation",
      "Estimated Financial Benefits",
      "Project Execution Scope",
      "Exclusions",
      "Warranty Details",
      "Payment Terms",
      "Quotation Terms and Conditions",
      "Customer Acceptance",
      "AeroSun Energy Authorisation"
    ],
    "quotationReference": "Quotation Reference",
    "quotationReferencePlaceholder": "ASE-SOL-QTN-0001",
    "revision": "Revision",
    "quotationDate": "Quotation Date",
    "validUntil": "Valid Until",
    "customerName": "Customer Name",
    "customerNamePlaceholder": "Full name",
    "companyOrganisation": "Company / Organisation",
    "ifApplicable": "If applicable",
    "contactPerson": "Contact Person",
    "mobileNumber": "WhatsApp/Mobile Number",
    "mobileNumberPlaceholder": "+91 98765 43210",
    "emailAddress": "Email Address",
    "emailPlaceholder": "name@example.com",
    "customerEnquiryReference": "Customer Enquiry Reference",
    "installationAddress": "Installation Address",
    "district": "District",
    "state": "State",
    "pinCode": "PIN Code",
    "pinCodePlaceholder": "6-digit PIN code",
    "customerCategory": "Customer Category",
    "siteSurveyDate": "Site Survey Date",
    "customerCategories": [
      "Residential",
      "Commercial",
      "Industrial",
      "Agricultural"
    ],
    "projectName": "Project Name",
    "projectNamePlaceholder": "Solar Power Installation",
    "proposedCapacity": "Proposed System Capacity (kWp)",
    "systemConfiguration": "System Configuration",
    "systemConfigurations": [
      "On-Grid Solar System",
      "Off-Grid Solar System",
      "Hybrid Solar System",
      "Grid-Connected Solar with Battery Backup",
      "Ground-Mounted Solar System",
      "Rooftop Solar System"
    ],
    "installationType": "Installation Type",
    "installationTypes": [
      "Residential",
      "Commercial",
      "Industrial",
      "Agricultural",
      "Institutional"
    ],
    "projectObjective": "Project Objective",
    "projectObjectiveCopy": "The proposed solar energy system is intended to utilise solar photovoltaic technology to generate electricity for the customer’s premises. The final system configuration will be based on electricity consumption, available installation area, site conditions, equipment specifications and applicable electrical requirements.",
    "technicalSpecifications": [
      {
        "label": "Total Solar Capacity",
        "name": "solar_capacity",
        "type": "number",
        "unit": "kWp"
      },
      {
        "label": "Solar Module Technology",
        "name": "module_technology"
      },
      {
        "label": "Solar Module Manufacturer",
        "name": "module_manufacturer"
      },
      {
        "label": "Solar Module Model",
        "name": "module_model"
      },
      {
        "label": "Individual Module Capacity",
        "name": "module_capacity",
        "type": "number",
        "unit": "Wp"
      },
      {
        "label": "Total Number of Modules",
        "name": "module_quantity",
        "type": "number",
        "unit": "modules"
      },
      {
        "label": "Solar Inverter Manufacturer",
        "name": "inverter_manufacturer"
      },
      {
        "label": "Inverter Model",
        "name": "inverter_model"
      },
      {
        "label": "Inverter Capacity",
        "name": "inverter_capacity",
        "type": "number",
        "unit": "kW"
      },
      {
        "label": "System Configuration",
        "name": "technical_configuration"
      },
      {
        "label": "Mounting Structure",
        "name": "mounting_structure"
      },
      {
        "label": "Mounting Structure Material",
        "name": "mounting_material"
      },
      {
        "label": "DC Cable Specification",
        "name": "dc_cable"
      },
      {
        "label": "AC Cable Specification",
        "name": "ac_cable"
      },
      {
        "label": "Earthing Arrangement",
        "name": "earthing_arrangement"
      },
      {
        "label": "Lightning Protection",
        "name": "lightning_protection"
      },
      {
        "label": "Monitoring System",
        "name": "monitoring_system"
      },
      {
        "label": "Battery Type",
        "name": "battery_type"
      },
      {
        "label": "Battery Capacity",
        "name": "battery_capacity",
        "type": "number",
        "unit": "kWh"
      },
      {
        "label": "Battery Voltage",
        "name": "battery_voltage",
        "type": "number",
        "unit": "V"
      },
      {
        "label": "Estimated Installation Area",
        "name": "installation_area",
        "type": "number",
        "unit": "sq. ft."
      }
    ],
    "technicalSpecificationNote": "Final specifications will be confirmed in the approved technical design and equipment datasheets.",
    "billOfMaterials": [
      "Solar PV Modules",
      "Solar Inverter",
      "Mounting Structure",
      "DC Cables",
      "AC Cables",
      "DC Distribution Box",
      "AC Distribution Box",
      "DC Protection Devices",
      "AC Protection Devices",
      "Earthing Materials",
      "Lightning Protection",
      "Connectors",
      "Monitoring Equipment",
      "Battery System, if applicable",
      "Other Accessories"
    ],
    "billOfMaterialsRowHeader": "Product / Component",
    "brandModel": "Brand / Model",
    "specification": "Specification",
    "quantity": "Quantity",
    "billOfMaterialsNote": "All equipment supplied will be subject to the specifications and commercial terms agreed in the final purchase order.",
    "priceItems": [
      "Solar PV Modules",
      "Solar Inverter",
      "Mounting Structure",
      "DC and AC Cables",
      "Electrical Protection Equipment",
      "Earthing and Lightning Protection",
      "Battery System, if applicable",
      "Monitoring Equipment",
      "Transportation and Logistics",
      "Installation and Labour",
      "Engineering and Project Coordination",
      "Testing and Commissioning"
    ],
    "serialNumber": "S.No.",
    "descriptionLabel": "Description",
    "amountRupees": "Amount (₹)",
    "amountInRupees": "amount in rupees",
    "subtotal": "Subtotal",
    "gst": "GST",
    "otherApplicableCharges": "Other Applicable Charges",
    "totalProjectCost": "TOTAL PROJECT COST",
    "totalAmountInWords": "Total Amount in Words",
    "totalAmountPlaceholder": "Rupees … only",
    "gstTreatmentNotes": "GST Treatment / Notes",
    "gstPlaceholder": "GST charged as applicable to goods and services",
    "gstNote": "GST will be charged as applicable to the individual goods and services and the agreed supply structure.",
    "estimatedValue": "Estimated Value",
    "unit": "Unit",
    "generationParameters": [
      {
        "label": "Installed Solar Capacity",
        "name": "installed_capacity",
        "unit": "kWp"
      },
      {
        "label": "Estimated Daily Generation",
        "name": "daily_generation",
        "unit": "kWh"
      },
      {
        "label": "Estimated Monthly Generation",
        "name": "monthly_generation",
        "unit": "kWh"
      },
      {
        "label": "Estimated Annual Generation",
        "name": "annual_generation",
        "unit": "kWh"
      },
      {
        "label": "Estimated Self-Consumption",
        "name": "self_consumption",
        "unit": "%"
      },
      {
        "label": "Estimated Grid Export",
        "name": "grid_export",
        "unit": "kWh"
      },
      {
        "label": "Estimated System Performance Ratio",
        "name": "performance_ratio",
        "unit": "%"
      }
    ],
    "generationAssumptions": "Generation assumptions",
    "generationAssumptionFields": [
      {
        "label": "Site location",
        "name": "generation_site_location"
      },
      {
        "label": "Solar resource assessment",
        "name": "solar_resource_assessment"
      },
      {
        "label": "Panel orientation",
        "name": "panel_orientation"
      },
      {
        "label": "Panel tilt",
        "name": "panel_tilt"
      },
      {
        "label": "Shading assessment",
        "name": "shading_assessment"
      },
      {
        "label": "System losses considered",
        "name": "system_losses"
      }
    ],
    "generationDisclaimer": "Actual electricity generation will vary depending on solar irradiation, weather, shading, module temperature, equipment performance, maintenance and grid availability. These estimates are not guaranteed generation figures.",
    "financialParameters": [
      {
        "label": "Average Monthly Electricity Bill",
        "name": "average_monthly_bill",
        "unit": "₹"
      },
      {
        "label": "Estimated Monthly Solar Generation",
        "name": "estimated_monthly_generation",
        "unit": "kWh"
      },
      {
        "label": "Estimated Monthly Electricity Savings",
        "name": "estimated_monthly_savings",
        "unit": "₹"
      },
      {
        "label": "Estimated Annual Electricity Savings",
        "name": "estimated_annual_savings",
        "unit": "₹"
      },
      {
        "label": "Total Project Investment",
        "name": "total_project_investment",
        "unit": "₹"
      },
      {
        "label": "Estimated Simple Payback Period",
        "name": "payback_period",
        "unit": "Years"
      }
    ],
    "calculationAssumptions": "Calculation assumptions",
    "electricityTariff": "Applicable Electricity Tariff (₹/kWh)",
    "financialSelfConsumption": "Estimated Self-Consumption (%)",
    "exportCompensation": "Export Compensation, if applicable (₹/kWh)",
    "annualDegradation": "Annual Performance Degradation Assumption (%)",
    "fixedDemandCharges": "Applicable Fixed Charges and Demand Charges",
    "excluded": "Excluded",
    "included": "Included",
    "fixedDemandOptions": [
      "Excluded",
      "Included"
    ],
    "savingsDisclaimer": "Savings and payback estimates are indicative and depend on actual consumption, tariffs, self-consumption, applicable export arrangements and system performance.",
    "scopeActivities": [
      "Initial Customer Consultation",
      "Site Survey",
      "Technical System Design",
      "Equipment Procurement",
      "Solar Module Supply",
      "Inverter Supply",
      "Mounting Structure Supply",
      "Electrical Accessories",
      "Installation",
      "Electrical Connections",
      "Earthing Installation",
      "Testing and Commissioning",
      "Customer Handover",
      "System Operation Guidance",
      "Monitoring Setup",
      "After-Sales Support"
    ],
    "scopeInstructions": "Select whether each activity is included or excluded in the offer.",
    "includedExcludedOptions": [
      "Included",
      "Excluded"
    ],
    "scheduleTitle": "Proposed Execution Schedule",
    "scheduleActivities": [
      "Customer Approval",
      "Technical Design Finalisation",
      "Equipment Procurement",
      "Material Delivery",
      "Installation",
      "Testing and Commissioning",
      "Final Handover"
    ],
    "estimatedDuration": "– Estimated Duration",
    "durationPlaceholder": "e.g. 5 working days",
    "scheduleNote": "The execution schedule will begin after the agreed advance payment, technical approvals and site readiness, as applicable.",
    "exclusionsIntro": "Unless specifically mentioned in the commercial offer, the following are excluded:",
    "exclusions": [
      "Civil construction and major structural modifications.",
      "Roof strengthening and waterproofing repairs.",
      "Land acquisition or leasing.",
      "Major electrical infrastructure upgrades.",
      "Transformer upgrades.",
      "DISCOM application and statutory fees.",
      "Government approval charges.",
      "Net-metering or grid-interconnection charges.",
      "Additional cable routing beyond the agreed scope.",
      "Battery replacement after warranty expiry.",
      "Unforeseen site modifications.",
      "Taxes or charges not included in the quotation."
    ],
    "additionalWork": "Additional work / separately priced items",
    "additionalWorkPlaceholder": "Any additional work will be communicated and priced separately with customer approval.",
    "warrantyItems": [
      "Solar Modules",
      "Solar Inverter",
      "Battery System",
      "Mounting Structure",
      "Electrical Accessories",
      "Installation Workmanship"
    ],
    "equipment": "Equipment",
    "manufacturerWarrantyProvider": "Manufacturer / Warranty Provider",
    "warrantyPeriod": "Warranty Period",
    "manufacturerOrProvider": "manufacturer or provider",
    "warrantyPeriodField": "warranty period",
    "warrantyCoverageNote": "Warranty coverage is subject to the respective manufacturer’s or service provider’s written warranty terms. AeroSun Energy will communicate the applicable warranty arrangements before order confirmation. No warranty period should be assumed unless stated in the final quotation or supporting warranty document.",
    "paymentMilestones": [
      "Advance Payment on Order Confirmation",
      "Before Equipment Dispatch",
      "After Installation",
      "After Testing and Handover"
    ],
    "paymentScheduleIntro": "Proposed payment schedule (percentages must total 100%).",
    "paymentPercentage": "Payment Percentage (%)",
    "paymentAmount": "Payment Amount (₹)",
    "totalPaymentPercentage": "Total payment percentage: 100%",
    "accountName": "Account Name",
    "bankName": "Bank Name",
    "accountNumber": "Account Number",
    "ifscCode": "IFSC Code",
    "branch": "Branch",
    "bankDetailsNote": "Bank details will be provided through an authenticated company invoice or payment document.",
    "termsAndConditions": [
      "This quotation is valid until the date specified on the first page.",
      "Prices are subject to equipment availability and supplier confirmation.",
      "Final project pricing may change if site conditions or customer requirements change.",
      "Equipment specifications will be confirmed before procurement.",
      "Installation will be subject to site readiness and applicable safety requirements.",
      "Grid-connected systems will require applicable DISCOM and statutory approvals.",
      "Subsidy eligibility is not guaranteed by this quotation.",
      "Any applicable subsidy will be processed only through the relevant authorised procedure.",
      "Delivery timelines are subject to supplier availability and logistics.",
      "Customer changes after order confirmation may result in revised pricing and timelines.",
      "Warranty coverage will follow the respective manufacturer's written terms.",
      "Any additional work outside the agreed scope will require a separate quotation or written variation approval."
    ],
    "acceptanceCopy": "I / We have reviewed the technical proposal, equipment specifications, project price, payment schedule and terms and conditions. I / We agree to proceed with the proposed project subject to the final approved scope and purchase agreement.",
    "signatureName": "Signature / Name of Signatory",
    "date": "Date",
    "place": "Place",
    "authorisedRepresentative": "Authorised Representative",
    "designation": "Designation",
    "authorisedSignature": "Authorised Signature / Name",
    "authorisationDate": "Authorisation Date",
    "companySeal": "Company Seal",
    "companySealPlaceholder": "Company seal / stamp details",
    "forCompany": "For AeroSun Energy Private Limited",
    "thankYou": "Thank You",
    "documentReference": "Document Reference: ASE-SOL-QTN-0001 | Revision 00",
    "selectOption": "Select an option",
    "paymentPercentageValidation": "Payment milestone percentages must add up to 100%.",
    "contactEmail": "customercare@aerosunenergy.in",
    "feedback": "Your completed quotation has been submitted successfully.",
    "acceptTerms": "I have reviewed the quotation details and accept the terms and conditions.",
    "submit": "Submit Quotation",
    "requiredFieldsNote": "Required fields are marked with an asterisk. Your browser will validate the form before submission.",
    "quotationSectionsTitle": "Quotation Sections",
    "quotationSectionsAriaLabel": "Quotation sections"
  },
  "ninetyDayTrackerPage": {
    "hero": {
      "badge": "Business tracker",
      "title": "90-Day Tracker",
      "planTitle": "Business execution plan",
      "description": "I've created the AeroSun Energy 90-Day Business Execution Tracker in Excel.",
      "downloadLabel": "Download AeroSun 90-Day Business Execution Tracker (.xlsx)",
      "contactLabel": "Connect with AeroSun Energy"
    },
    "overview": {
      "title": "Execution overview",
      "capitalLabel": "Capital",
      "highlights": [
        "Expense tracking and GST visibility",
        "Lead conversion and follow-up control",
        "Order and receivables monitoring",
        "Daily action and milestone review"
      ]
    },
    "plan": {
      "eyebrow": "Clear 90-day plan",
      "summary": "The execution plan is simple: generate revenue, secure funding, validate product, and scale only after demand is proven.",
      "phasesEyebrow": "90-day action plan",
      "phasesTitle": "A practical timeline from business preparation to technology and funding",
      "expectedResult": "Expected result"
    },
    "workbook": {
      "eyebrow": "What's included?",
      "title": "Business execution workbook",
      "sheetColumn": "Sheet",
      "purposeColumn": "Purpose"
    },
    "assumptionsTitle": "Preconfigured assumptions",
    "recommendation": {
      "eyebrow": "Recommendation",
      "description": "The workbook includes automatic calculations, dropdown selections, overdue follow-up highlighting and a dashboard.",
      "personalEyebrow": "My recommendation:",
      "personalDescription": "Update the Expenses, Leads and Activities sheets at least once every day. Review the Dashboard every week. This will help you control your ₹1 lakh investment and avoid unnecessary spending."
    },
    "sheetRows": [
      [
        "Dashboard",
        "Overall business performance and financial summary"
      ],
      [
        "Expenses",
        "Track spending, GST, payments and receipts"
      ],
      [
        "Leads",
        "Manage customer enquiries and follow-ups"
      ],
      [
        "Orders",
        "Track confirmed projects, payments and outstanding balances"
      ],
      [
        "Activities",
        "Manage daily tasks and 90-day milestones"
      ],
      [
        "Setup",
        "Edit capital, reserve and business targets"
      ]
    ],
    "assumptionItems": [
      "Starting capital: ₹1,00,000",
      "Emergency reserve target: ₹35,000",
      "Customer conversation target: 50",
      "Initial paid project target: 1",
      "Tracking period: 4 November 2026 – 1 February 2027"
    ],
    "actionPlan": [
      {
        "title": "Stage 1: Generate revenue",
        "points": [
          "Start solar rooftop consultations and coordination services.",
          "Convert enquiries into paid site surveys and design support.",
          "Collect customer advances under written agreements before procurement."
        ]
      },
      {
        "title": "Stage 2: Build the support network",
        "points": [
          "Develop supplier and contractor relationships for installation and procurement.",
          "Maintain low-overhead operations without renting office, factory or warehouse space.",
          "Keep focus on revenue-generating activities and customer follow-up."
        ]
      },
      {
        "title": "Stage 3: Secure funding and incubation support",
        "points": [
          "Apply for Startup India, MSME and innovation programme support.",
          "Prepare technology and business plan documents for incubators and lenders.",
          "Use external technical support instead of spending on unnecessary infrastructure."
        ]
      },
      {
        "title": "Stage 4: Develop the wind prototype",
        "points": [
          "Validate the 3 kW wind generator through design, BOM and testing.",
          "Use outsourced fabrication and contract work before full manufacturing.",
          "Do not invest heavily in a complete prototype before funding is confirmed."
        ]
      },
      {
        "title": "Stage 5: Scale with control",
        "points": [
          "Start small-scale manufacturing through contract manufacturing only when demand is proven.",
          "Review dashboard weekly and update the tracker every day.",
          "Protect the ₹1 lakh capital and avoid unnecessary spending."
        ]
      }
    ],
    "phases": [
      {
        "period": "Days 1–15",
        "title": "Business preparation",
        "actions": [
          "Finalise the company profile.",
          "Finalise the solar product catalogue.",
          "Prepare quotation and customer enquiry formats.",
          "Create a supplier database.",
          "Identify local solar installation contractors.",
          "Prepare a basic customer site-survey checklist.",
          "Set up a customer enquiry tracking sheet."
        ],
        "outcome": "AeroSun is ready to approach customers professionally."
      },
      {
        "period": "Days 16–30",
        "title": "Customer acquisition",
        "actions": [
          "Approach homeowners.",
          "Approach farmers.",
          "Approach small industries.",
          "Approach shops and commercial buildings.",
          "Approach schools and institutions.",
          "Approach farmhouses and remote properties."
        ],
        "target": "Set a target of 50 genuine customer conversations.",
        "note": "This is a target, not a guaranteed conversion figure."
      },
      {
        "period": "Days 31–60",
        "title": "First commercial projects",
        "actions": [
          "Conduct site surveys.",
          "Prepare quotations.",
          "Compare supplier prices.",
          "Close your first customer order.",
          "Coordinate installation through qualified contractors.",
          "Collect customer feedback and project documentation."
        ],
        "outcome": "First paid project or project coordination assignment."
      },
      {
        "period": "Days 61–90",
        "title": "Technology and funding",
        "actions": [
          "Finalise the preliminary AS-WG-3000 design.",
          "Obtain component quotations.",
          "Prepare a prototype budget.",
          "Approach incubators.",
          "Prepare a technical pitch deck.",
          "Explore government-supported prototype funding.",
          "Identify a suitable testing facility."
        ],
        "outcome": "A credible wind-generator development and funding proposal."
      }
    ]
  },
  "formSubmission": {
    "duplicate": "This email address and mobile number have already been used for a submission.",
    "error": "We couldn’t save your submission. Check your connection and try again.",
    "referenceLabel": "Submission reference",
    "saving": "Saving submission…"
  },
  "energySavingsReport": {
    "uploadBill": "Upload Electricity Bill",
    "downloadUploadedBill": "Download uploaded bill",
    "billDownloadRestricted": "Download available to authorized staff only",
    "dashboardFormType": "Energy savings report"
  }
};

export type CustomerEnquiryCopy = typeof dashboardCopy.customerEnquiryPage;
export type NinetyDayTrackerCopy = typeof dashboardCopy.ninetyDayTrackerPage;
