"use client";

import { useState, useRef, useEffect } from "react";
import axios from "axios";
import toast from "react-hot-toast";
import {
  HiOutlineShieldCheck,
  HiOutlineLightningBolt,
  HiOutlineCash,
  HiOutlineDocumentText,
  HiOutlineUserGroup,
  HiOutlineClock,
  HiOutlineCheckCircle,
  HiOutlineArrowRight,
  HiOutlineMail,
  HiOutlineMenu,
  HiOutlineX,
} from "react-icons/hi";
import { HiOutlineMapPin } from "react-icons/hi2";

// ─── Legal Modal Content ───────────────────────────────────────────────────────

const LEGAL_CONTENT = {
  privacy: {
    title: "Privacy Policy",
    lastUpdated: "January 1, 2026",
    sections: [
      {
        heading: "1. Information We Collect",
        body: `We collect information you provide directly to us when applying for a loan, including your full name, email address, phone number, residential address, ID Number (Driver's License), employment details, and financial information.\n\nWe also collect documents you upload such as government-issued ID, proof of address, and bank statements. We may automatically collect certain information about your device and how you interact with our platform, including IP address, browser type, and usage data.`,
      },
      {
        heading: "2. How We Use Your Information",
        body: `ZaLoan uses the information we collect to process and evaluate your loan application, verify your identity and creditworthiness, communicate with you about your application and account, comply with legal and regulatory obligations, detect and prevent fraud or other illegal activities, and improve our products and services.\n\nWe will never sell your personal data to third parties for marketing purposes.`,
      },
      {
        heading: "3. Information Sharing",
        body: `We may share your information with credit bureaus and financial institutions for credit verification purposes, regulatory bodies such as the South African Reserve Bank (SARB) as required by law, service providers who assist in operating our platform under strict confidentiality agreements, and law enforcement or government agencies when legally compelled.\n\nAny third party that receives your data is bound by strict data protection obligations.`,
      },
      {
        heading: "4. Data Security",
        body: `We implement industry-standard security measures including 256-bit SSL encryption, secure data storage with access controls, regular security audits, and employee training on data protection. Despite these measures, no internet transmission is 100% secure and we cannot guarantee absolute security.`,
      },
      {
        heading: "5. Data Retention",
        body: `We retain your personal information for as long as necessary to fulfill the purposes outlined in this policy, including satisfying legal, accounting, or reporting requirements. Loan application data is typically retained for 7 years after the loan is fully repaid or the application is closed, in accordance with South African financial regulations.`,
      },
      {
        heading: "6. Your Rights",
        body: `You have the right to access the personal data we hold about you, request correction of inaccurate data, request deletion of your data (subject to legal obligations), withdraw consent at any time where processing is based on consent, and lodge a complaint with the South African Information Regulator (IR).\n\nTo exercise any of these rights, contact us at privacy@zaloan.com.`,
      },
      {
        heading: "7. Contact Us",
        body: `If you have questions about this Privacy Policy, please contact our Data Protection Officer at privacy@zaloan.com. Our registered address is: ZaLoan Limited, Bloemfontein, Free State, South Africa.`,
      },
    ],
  },
  terms: {
    title: "Terms & Conditions",
    lastUpdated: "January 1, 2026",
    sections: [
      {
        heading: "1. Acceptance of Terms",
        body: `By accessing or using ZaLoan's services, you agree to be bound by these Terms and Conditions and all applicable laws and regulations. If you do not agree with any of these terms, you are prohibited from using our services. These terms apply to all visitors, users, and applicants of ZaLoan.`,
      },
      {
        heading: "2. Eligibility",
        body: `To be eligible for a ZaLoan loan, you must be a South African citizen or legal resident aged 18 or above, have a valid Government-issued Driver's License or ID, have a verifiable source of income of at least R3,500 per month, not have any outstanding unpaid loans with ZaLoan, and not be currently undergoing bankruptcy proceedings.\n\nZaLoan reserves the right to verify all eligibility requirements and decline any application at its sole discretion.`,
      },
      {
        heading: "3. Loan Terms",
        body: `Loans are offered between R50,000 and R5,000,000 with repayment periods of 3 to 60 months. Interest rates are determined based on your credit profile, loan amount, and tenor. The annual percentage rate (APR) ranges from 18% to 36% depending on these factors.\n\nAll charges, including a 20% processing fee and late payment penalties, will be clearly disclosed before you accept any loan offer. By accepting a loan offer, you agree to repay the full amount including all applicable fees and interest. No collateral is required.`,
      },
      {
        heading: "4. Repayment Obligations",
        body: `You are obligated to repay your loan in full according to the agreed repayment schedule. Missed payments attract a late fee of 1% of the outstanding balance per day. We reserve the right to report delinquent accounts to credit bureaus, which may negatively affect your credit score.\n\nYou authorize ZaLoan to debit your registered bank account on due dates using Direct Debit or any payment method you authorize.`,
      },
      {
        heading: "5. Prohibited Activities",
        body: `You agree not to use loan proceeds for illegal purposes, gambling, or activities prohibited by South African law. You agree not to provide false or misleading information in your application. Any fraudulent activity will result in immediate loan recall, legal action, and reporting to relevant authorities.`,
      },
      {
        heading: "6. Limitation of Liability",
        body: `ZaLoan shall not be liable for any indirect, incidental, special, or consequential damages arising from your use of our services. Our total liability for any claim arising from these terms shall not exceed the amount of the loan disbursed to you. We do not guarantee continuous, uninterrupted access to our platform.`,
      },
      {
        heading: "7. Governing Law",
        body: `These Terms shall be governed by and construed in accordance with the laws of the Republic of South Africa. Any disputes shall first be resolved through good-faith negotiation. If unresolved, disputes shall be submitted to arbitration in Bloemfontein, Free State, South Africa.`,
      },
      {
        heading: "8. Changes to Terms",
        body: `ZaLoan reserves the right to modify these Terms at any time. We will provide at least 30 days' notice before any material changes take effect, either via email or a prominent notice on our website. Your continued use of our services after such changes constitutes acceptance of the new Terms.`,
      },
    ],
  },
  cookies: {
    title: "Cookie Policy",
    lastUpdated: "January 1, 2026",
    sections: [
      {
        heading: "1. What Are Cookies?",
        body: `Cookies are small text files that are placed on your device when you visit our website. They help us recognize your device, remember your preferences, and understand how you interact with our platform. Cookies do not contain personal information on their own but can be linked to information we hold about you.`,
      },
      {
        heading: "2. Types of Cookies We Use",
        body: `Essential Cookies: These are necessary for the website to function properly. They enable core features like security, network management, and account access. You cannot opt out of these cookies.\n\nAnalytics Cookies: We use analytics tools (such as Google Analytics) to understand how visitors use our site — which pages are visited most, how long users stay, and where they come from. This helps us improve our service.\n\nFunctional Cookies: These cookies remember your preferences (like language settings and form data) to provide a more personalized experience.\n\nMarketing Cookies: With your consent, we may use cookies to show you relevant advertisements on other platforms. We do not sell this data to third parties.`,
      },
      {
        heading: "3. How Long Do Cookies Last?",
        body: `Session cookies are temporary and are deleted when you close your browser. Persistent cookies remain on your device for a set period — typically between 30 days and 2 years — or until you delete them. The specific duration for each cookie type is detailed in our full cookie declaration available on request.`,
      },
      {
        heading: "4. Third-Party Cookies",
        body: `We use services from third parties that may also set cookies on your device, including Google Analytics for website analytics, payment processors for secure transactions, and customer support tools. These third parties have their own privacy and cookie policies which we encourage you to review.`,
      },
      {
        heading: "5. Managing Cookies",
        body: `You can control and manage cookies through your browser settings. Most browsers allow you to view cookies stored on your device, delete some or all cookies, and block cookies from specific or all websites.\n\nPlease note that disabling certain cookies may affect the functionality of our website. For example, blocking essential cookies may prevent you from completing a loan application.\n\nYou can also opt out of Google Analytics tracking by installing the Google Analytics Opt-out Browser Add-on available at tools.google.com/dlpage/gaoptout.`,
      },
      {
        heading: "6. Updates to This Policy",
        body: `We may update this Cookie Policy from time to time to reflect changes in technology, regulation, or our business practices. We will notify you of significant changes via a banner on our website. The "Last Updated" date at the top of this document indicates when this policy was last revised.`,
      },
      {
        heading: "7. Contact Us",
        body: `If you have any questions about our use of cookies, please email us at privacy@zaloan.com or write to: ZaLoan Limited, Data Privacy Team, Bloemfontein, Free State, South Africa.`,
      },
    ],
  },
};

// ─── Legal Modal Component ─────────────────────────────────────────────────────

function LegalModal({ type, onClose }) {
  const modalRef = useRef(null);
  const content = LEGAL_CONTENT[type];

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (modalRef.current && !modalRef.current.contains(e.target)) onClose();
    };
    const handleEsc = (e) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleEsc);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleEsc);
      document.body.style.overflow = "";
    };
  }, [onClose]);

  if (!content) return null;

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-[60] p-4">
      <div
        ref={modalRef}
        className="bg-white rounded-2xl max-w-2xl w-full max-h-[85vh] flex flex-col shadow-2xl"
      >
        <div className="sticky top-0 bg-white border-b border-slate-200 px-6 py-4 flex items-center justify-between rounded-t-2xl">
          <div>
            <h2 className="text-xl font-bold text-slate-900">
              {content.title}
            </h2>
            <p className="text-xs text-slate-400 mt-0.5">
              Last updated: {content.lastUpdated}
            </p>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-slate-100 rounded-lg transition-colors"
            aria-label="Close"
          >
            <HiOutlineX className="w-5 h-5 text-slate-500" />
          </button>
        </div>
        <div className="overflow-y-auto px-6 py-5 space-y-6 flex-1">
          {content.sections.map((section, idx) => (
            <div key={idx}>
              <h3 className="text-sm font-semibold text-blue-800 uppercase tracking-wide mb-2">
                {section.heading}
              </h3>
              {section.body.split("\n\n").map((para, i) => (
                <p
                  key={i}
                  className="text-sm text-slate-600 leading-relaxed mb-2"
                >
                  {para}
                </p>
              ))}
            </div>
          ))}
        </div>
        <div className="border-t border-slate-200 px-6 py-4 rounded-b-2xl bg-slate-50">
          <button
            onClick={onClose}
            className="w-full bg-gradient-to-r from-blue-700 to-indigo-800 text-white py-2.5 rounded-xl font-medium hover:shadow-md transition-all"
          >
            I Understand
          </button>
        </div>
      </div>
    </div>
  );
}

// ─── Main Page ─────────────────────────────────────────────────────────────────

export default function Home() {
  const LOAN_MIN = 50000;
  const LOAN_MAX = 5000000;
  const MONTH_MIN = 1;
  const MONTH_MAX = 6;

  const [showModal, setShowModal] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [currentStep, setCurrentStep] = useState(1);
  const [submitting, setSubmitting] = useState(false);
  const [legalModal, setLegalModal] = useState(null);
  const [calcAmount, setCalcAmount] = useState(250000);
  const [calcMonths, setCalcMonths] = useState(3);
  const modalRef = useRef(null);

  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phoneNumber: "",
    address: { street: "", city: "", state: "", postalCode: "" },
    employment: {
      status: "",
      companyName: "",
      jobTitle: "",
      monthlyIncome: "",
      employmentDuration: "",
    },
    loanAmount: "",
    loanPurpose: "",
    loanDuration: "",
    bvn: "",
    idDoc: null,
    proofOfAddress: null,
    bankStatement: null,
    termsAccepted: false,
    privacyAccepted: false,
  });

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (modalRef.current && !modalRef.current.contains(event.target)) {
        setShowModal(false);
        setCurrentStep(1);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleChange = (e) => {
    const { name, value, type, files, dataset, checked } = e.target;
    if (type === "file") {
      setForm((prev) => ({ ...prev, [name]: files[0] }));
    } else if (type === "checkbox") {
      setForm((prev) => ({ ...prev, [name]: checked }));
    } else if (dataset.group) {
      setForm((prev) => ({
        ...prev,
        [dataset.group]: { ...prev[dataset.group], [name]: value },
      }));
    } else {
      setForm((prev) => ({ ...prev, [name]: value }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      const data = new FormData();
      Object.keys(form).forEach((key) => {
        if (key === "address" || key === "employment") {
          Object.keys(form[key]).forEach((subKey) => {
            data.append(`${key}[${subKey}]`, form[key][subKey]);
          });
        } else if (
          key !== "idDoc" &&
          key !== "proofOfAddress" &&
          key !== "bankStatement"
        ) {
          data.append(key, form[key]);
        }
      });
      if (form.idDoc) data.append("idDoc", form.idDoc);
      if (form.proofOfAddress)
        data.append("proofOfAddress", form.proofOfAddress);
      if (form.bankStatement) data.append("bankStatement", form.bankStatement);

      await axios.post("https://app.zaloan.app/api/applications/submit", data, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      toast.success(
        "Application submitted successfully! Check your email for confirmation.",
      );
      setShowModal(false);
      setCurrentStep(1);
      resetForm();
    } catch (err) {
      toast.error(
        err?.response?.data?.error ||
          "Failed to submit application. Try again.",
      );
    } finally {
      setSubmitting(false);
    }
  };

  const resetForm = () => {
    setForm({
      firstName: "",
      lastName: "",
      email: "",
      phoneNumber: "",
      address: { street: "", city: "", state: "", postalCode: "" },
      employment: {
        status: "",
        companyName: "",
        jobTitle: "",
        monthlyIncome: "",
        employmentDuration: "",
      },
      loanAmount: "",
      loanPurpose: "",
      loanDuration: "",
      bvn: "",
      idDoc: null,
      proofOfAddress: null,
      bankStatement: null,
      termsAccepted: false,
      privacyAccepted: false,
    });
  };

  const nextStep = () => {
    if (currentStep === 1) {
      if (
        !form.firstName ||
        !form.lastName ||
        !form.email ||
        !form.phoneNumber
      ) {
        toast.error("Please fill in all personal information");
        return;
      }
      setCurrentStep(2);
    } else if (currentStep === 2) {
      if (!form.employment.status || !form.employment.monthlyIncome) {
        toast.error("Please fill in employment details");
        return;
      }
      setCurrentStep(3);
    } else if (currentStep === 3) {
      if (!form.loanAmount || !form.loanPurpose || !form.loanDuration) {
        toast.error("Please fill in loan details");
        return;
      }
      setCurrentStep(4);
    }
  };

  const prevStep = () => setCurrentStep(currentStep - 1);

  const calcInterestRate = calcMonths <= 3 ? 0.15 : 0.25;
  const processingFee = calcAmount * 0.2;
  const interestAmount = calcAmount * calcInterestRate;
  const totalRepayment = calcAmount + processingFee + interestAmount;
  const monthlyRepayment = totalRepayment / calcMonths;

  const formatCurrency = (value: number) =>
    new Intl.NumberFormat("en-ZA", {
      style: "currency",
      currency: "ZAR",
      maximumFractionDigits: 0,
    }).format(value);
  const PRIMARY_BUTTON =
    "bg-gradient-to-r from-blue-700 to-indigo-900 text-white px-8 py-3 rounded-xl font-semibold shadow-lg shadow-blue-900/20 hover:shadow-xl hover:shadow-blue-900/30 transition-all transform hover:scale-[1.02]";
  const SECONDARY_BUTTON =
    "border-2 border-blue-800/40 text-blue-900 bg-white/80 px-8 py-3 rounded-xl font-semibold hover:border-blue-700 hover:text-blue-700 hover:bg-white transition-all";

  const features = [
    {
      icon: HiOutlineLightningBolt,
      title: "Quick Approval",
      description: "Get approved within 24-48 hours",
      color: "from-amber-500 to-orange-500",
    },
    {
      icon: HiOutlineShieldCheck,
      title: "Secure & Safe",
      description: "Your data is encrypted and protected",
      color: "from-blue-600 to-indigo-700",
    },
    {
      icon: HiOutlineCash,
      title: "Flexible Amounts",
      description: "Loans from R50,000 to R5,000,000",
      color: "from-blue-500 to-indigo-500",
    },
    {
      icon: HiOutlineClock,
      title: "Fast Disbursement",
      description: "Funds sent within 24 hours of approval",
      color: "from-purple-500 to-pink-500",
    },
  ];

  const requirements = [
    {
      icon: HiOutlineDocumentText,
      title: "Valid ID (Driver's License)",
      desc: "Government issued identification",
    },
    {
      icon: HiOutlineUserGroup,
      title: "Proof of Income",
      desc: "Bank statements or payslips",
    },
    {
      icon: HiOutlineArrowRight,
      title: "Proof of Address",
      desc: "Utility bill or bank statement",
    },
    {
      icon: HiOutlineCash,
      title: "No Collateral",
      desc: "Zero collateral required",
    },
  ];

  const stats = [
    { value: "50,000+", label: "Happy Customers", icon: HiOutlineUserGroup },
    { value: "R2.5B+", label: "Loans Disbursed", icon: HiOutlineCash },
    { value: "98%", label: "Approval Rate", icon: HiOutlineCheckCircle },
    { value: "24hrs", label: "Average Approval", icon: HiOutlineClock },
  ];

  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-slate-50">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-slate-200 shadow-sm">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-gradient-to-r from-blue-700 to-indigo-800 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-sm">Z</span>
              </div>
              <a
                href="#"
                className="text-xl font-bold bg-gradient-to-r from-blue-700 to-indigo-800 bg-clip-text text-transparent"
              >
                ZaLoan
              </a>
            </div>

            <div className="hidden md:flex items-center gap-8">
              <a
                href="#features"
                className="text-slate-600 hover:text-blue-700 transition-colors"
              >
                Features
              </a>
              <a
                href="#requirements"
                className="text-slate-600 hover:text-blue-700 transition-colors"
              >
                Requirements
              </a>
              <a
                href="#how-it-works"
                className="text-slate-600 hover:text-blue-700 transition-colors"
              >
                How It Works
              </a>
              <a
                href="#contact"
                className="text-slate-600 hover:text-blue-700 transition-colors"
              >
                Contact
              </a>
              <button
                className="bg-gradient-to-r from-blue-700 to-indigo-900 text-white px-6 py-2 rounded-xl font-medium shadow-md shadow-blue-900/20 hover:shadow-lg hover:shadow-blue-900/30 transition-all transform hover:scale-[1.02]"
                onClick={() => setShowModal(true)}
              >
                Apply Now
              </button>
            </div>

            <button
              className="md:hidden p-2 rounded-lg hover:bg-slate-100"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? (
                <HiOutlineX className="w-6 h-6" />
              ) : (
                <HiOutlineMenu className="w-6 h-6" />
              )}
            </button>
          </div>

          {mobileMenuOpen && (
            <div className="md:hidden py-4 border-t border-slate-200">
              <div className="flex flex-col gap-3">
                <a
                  href="#features"
                  className="text-slate-600 hover:text-blue-700 py-2"
                >
                  Features
                </a>
                <a
                  href="#requirements"
                  className="text-slate-600 hover:text-blue-700 py-2"
                >
                  Requirements
                </a>
                <a
                  href="#how-it-works"
                  className="text-slate-600 hover:text-blue-700 py-2"
                >
                  How It Works
                </a>
                <a
                  href="#contact"
                  className="text-slate-600 hover:text-blue-700 py-2"
                >
                  Contact
                </a>
                <button
                  className="bg-gradient-to-r from-blue-700 to-indigo-900 text-white px-6 py-3 rounded-xl font-medium shadow-md shadow-blue-900/20"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    setShowModal(true);
                  }}
                >
                  Apply Now
                </button>
              </div>
            </div>
          )}
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-100 via-indigo-100 to-slate-100 opacity-60"></div>
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-32 relative">
          <div className="grid lg:grid-cols-2 gap-10 lg:gap-14 items-start">
            <div className="text-center lg:text-left">
              <div className="inline-flex items-center gap-2 bg-blue-100 text-blue-800 px-4 py-2 rounded-full mb-6">
                <HiOutlineLightningBolt className="w-4 h-4" />
                <span className="text-sm font-medium">
                  Fast Approval • Transparent Pricing
                </span>
              </div>
              <h1 className="text-4xl md:text-6xl font-bold text-slate-900 mb-6">
                Get Instant Loans in{" "}
                <span className="bg-gradient-to-r from-blue-700 to-indigo-800 bg-clip-text text-transparent">
                  South Africa
                </span>
              </h1>
              <p className="text-lg text-slate-600 mb-8 max-w-2xl lg:max-w-xl mx-auto lg:mx-0">
                Quick, secure, and hassle-free loans tailored for South
                Africans. Use the calculator to estimate your monthly payment
                before you apply.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                <button
                  className={`${PRIMARY_BUTTON} flex items-center justify-center gap-2`}
                  onClick={() => setShowModal(true)}
                >
                  Apply Now
                  <HiOutlineArrowRight className="w-5 h-5" />
                </button>
                <a href="#how-it-works" className={SECONDARY_BUTTON}>
                  How It Works
                </a>
              </div>

              {/* Hero Image — real photo of person using phone/laptop for finances */}
              <div className="mt-12 rounded-2xl overflow-hidden shadow-2xl">
                <img
                  src="/1.jpeg"
                  alt="Person managing finances online"
                  className="w-full h-72 md:h-80 object-cover object-center"
                />
              </div>
            </div>

            <div className="bg-white/95 backdrop-blur-sm rounded-2xl border border-blue-200 shadow-2xl shadow-blue-900/10 p-6 md:p-8 lg:sticky lg:top-24">
              <h3 className="text-2xl font-bold text-slate-900 mb-2">
                Loan Repayment Calculator
              </h3>
              <p className="text-sm text-slate-600 mb-6">
                Estimate your payment with a one-time 20% processing fee and
                interest based on repayment term.
              </p>

              <div className="space-y-6">
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <label
                      htmlFor="calc-amount"
                      className="text-sm font-medium text-slate-700"
                    >
                      Loan Amount
                    </label>
                    <span className="text-sm font-semibold text-blue-800">
                      {formatCurrency(calcAmount)}
                    </span>
                  </div>
                  <input
                    id="calc-amount"
                    type="range"
                    min={LOAN_MIN}
                    max={LOAN_MAX}
                    step={10000}
                    value={calcAmount}
                    onChange={(e) => setCalcAmount(Number(e.target.value))}
                    className="w-full accent-blue-700"
                    aria-label="Loan amount slider"
                  />
                  <div className="mt-1 flex justify-between text-xs text-slate-500">
                    <span>{formatCurrency(LOAN_MIN)}</span>
                    <span>{formatCurrency(LOAN_MAX)}</span>
                  </div>
                </div>

                <div>
                  <div className="flex items-center justify-between mb-2">
                    <label
                      htmlFor="calc-months"
                      className="text-sm font-medium text-slate-700"
                    >
                      Repayment Period
                    </label>
                    <span className="text-sm font-semibold text-blue-800">
                      {calcMonths} month{calcMonths > 1 ? "s" : ""}
                    </span>
                  </div>
                  <input
                    id="calc-months"
                    type="range"
                    min={MONTH_MIN}
                    max={MONTH_MAX}
                    step={1}
                    value={calcMonths}
                    onChange={(e) => setCalcMonths(Number(e.target.value))}
                    className="w-full accent-blue-700"
                    aria-label="Repayment months slider"
                  />
                  <p className="text-xs text-slate-500 mt-1">
                    Interest rate applied:{" "}
                    <strong>{calcInterestRate * 100}%</strong> (15% for 1-3
                    months, 25% for 4-6 months)
                  </p>
                </div>

                <div className="rounded-xl bg-slate-50 border border-slate-200 p-4 space-y-2">
                  <div className="flex justify-between text-sm text-slate-700">
                    <span>Principal</span>
                    <span>{formatCurrency(calcAmount)}</span>
                  </div>
                  <div className="flex justify-between text-sm text-slate-700">
                    <span>Processing fee (20%)</span>
                    <span>{formatCurrency(processingFee)}</span>
                  </div>
                  <div className="flex justify-between text-sm text-slate-700">
                    <span>Interest ({calcInterestRate * 100}%)</span>
                    <span>{formatCurrency(interestAmount)}</span>
                  </div>
                  <div className="border-t border-slate-200 pt-2 mt-2 flex justify-between text-base font-semibold text-slate-900">
                    <span>Total repayment</span>
                    <span>{formatCurrency(totalRepayment)}</span>
                  </div>
                  <div className="flex justify-between text-lg font-bold text-blue-800">
                    <span>Estimated per month</span>
                    <span>{formatCurrency(monthlyRepayment)}</span>
                  </div>
                </div>

                <p className="text-xs text-slate-500 leading-relaxed">
                  Repayment values shown include principal, one-time processing
                  fee, and interest for the selected term.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-12 bg-white border-y border-slate-100">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, idx) => (
              <div
                key={idx}
                className="text-center bg-white border border-blue-100 rounded-2xl py-5 px-3 shadow-md shadow-blue-900/5"
              >
                <stat.icon className="w-8 h-8 text-blue-700 mx-auto mb-3" />
                <div className="text-2xl md:text-3xl font-bold text-slate-900">
                  {stat.value}
                </div>
                <div className="text-sm text-slate-500">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Customer Satisfaction Showcase */}
      <section className="py-20 bg-gradient-to-br from-blue-50 to-indigo-100">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          {/* Real photo of happy customer / family */}
          <div className="max-w-3xl mx-auto rounded-2xl overflow-hidden shadow-xl">
            <img
              src="/2.jpeg"
              alt="Happy South African family"
              className="w-full h-72 object-cover object-top"
            />
          </div>
          <div className="text-center mt-12">
            <p className="text-xl text-slate-700 mb-4">
              Thousands of South Africans trust ZaLoan with their financial
              needs
            </p>
            <div className="flex justify-center gap-2 mb-4">
              {[1, 2, 3, 4, 5].map((star) => (
                <span key={star} className="text-3xl text-yellow-400">
                  ★
                </span>
              ))}
            </div>
            <p className="text-slate-600">
              Average rating: 4.9/5 stars from 50,000+ reviews
            </p>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
              Why Choose <span className="text-blue-700">ZaLoan</span>
            </h2>
            <p className="text-lg text-slate-600 max-w-2xl mx-auto">
              We make borrowing simple, fast, and transparent for South Africans
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, idx) => (
              <div
                key={idx}
                className="group bg-white rounded-2xl p-6 shadow-md shadow-blue-900/5 hover:shadow-xl hover:shadow-blue-900/15 transition-all border border-blue-100 hover:border-blue-300"
              >
                <div
                  className={`w-12 h-12 bg-gradient-to-r ${feature.color} rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}
                >
                  <feature.icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-xl font-semibold text-slate-900 mb-2">
                  {feature.title}
                </h3>
                <p className="text-slate-600">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Showcase Section — real photos */}
      <section className="py-20 bg-gradient-to-b from-white to-blue-50/60">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
              Why South Africans Choose{" "}
              <span className="text-blue-700">ZaLoan</span>
            </h2>
            <p className="text-lg text-slate-600 max-w-2xl mx-auto">
              Trusted by thousands of borrowers across South Africa
            </p>
          </div>

          {/* 2×2 image grid with real Unsplash photos */}
          <div className="grid md:grid-cols-2 gap-8 mb-12">
            {/* Professional service */}
            <div className="relative rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-all transform hover:-translate-y-2 group">
              <img
                src="/3.jpeg"
                alt="Professional loan advisor"
                className="w-full h-80 object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent flex items-end p-6">
                <div>
                  <h3 className="text-white font-bold text-xl">
                    Professional Service
                  </h3>
                  <p className="text-white/80 text-sm">
                    Expert advisors at every step
                  </p>
                </div>
              </div>
            </div>

            {/* Secure & reliable */}
            <div className="relative rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-all transform hover:-translate-y-2 group">
              <img
                src="/4.jpeg"
                alt="Secure digital banking"
                className="w-full h-80 object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent flex items-end p-6">
                <div>
                  <h3 className="text-white font-bold text-xl">
                    Secure & Reliable
                  </h3>
                  <p className="text-white/80 text-sm">
                    256-bit encrypted transactions
                  </p>
                </div>
              </div>
            </div>

            {/* Lightning fast */}
            <div className="relative rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-all transform hover:-translate-y-2 group">
              <img
                src="/5.jpeg"
                alt="Fast mobile banking"
                className="w-full h-80 object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent flex items-end p-6">
                <div>
                  <h3 className="text-white font-bold text-xl">
                    Lightning Fast
                  </h3>
                  <p className="text-white/80 text-sm">
                    Funds in your account within 24hrs
                  </p>
                </div>
              </div>
            </div>

            {/* Transparent rates */}
            <div className="relative rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-all transform hover:-translate-y-2 group">
              <img
                src="/6.jpeg"
                alt="Transparent financial planning"
                className="w-full h-80 object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent flex items-end p-6">
                <div>
                  <h3 className="text-white font-bold text-xl">
                    Transparent Rates
                  </h3>
                  <p className="text-white/80 text-sm">No hidden fees, ever</p>
                </div>
              </div>
            </div>
          </div>

          {/* Trust Badges — kept as-is per your request */}
          <div className="bg-gradient-to-r from-blue-50 to-indigo-100 rounded-2xl p-8 md:p-12">
            <div className="grid md:grid-cols-4 gap-8">
              <div className="text-center">
                <div className="text-4xl font-bold text-blue-700 mb-2">✓</div>
                <h4 className="font-semibold text-slate-900 mb-1">
                  Licensed & Regulated
                </h4>
                <p className="text-sm text-slate-600">
                  Operating under SARB oversight
                </p>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold text-indigo-700 mb-2">
                  🔒
                </div>
                <h4 className="font-semibold text-slate-900 mb-1">
                  Data Protection
                </h4>
                <p className="text-sm text-slate-600">
                  POPIA compliant & encrypted
                </p>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold text-blue-600 mb-2">📱</div>
                <h4 className="font-semibold text-slate-900 mb-1">
                  Mobile Friendly
                </h4>
                <p className="text-sm text-slate-600">
                  Apply anytime, anywhere
                </p>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold text-purple-600 mb-2">
                  👥
                </div>
                <h4 className="font-semibold text-slate-900 mb-1">
                  24/7 Support
                </h4>
                <p className="text-sm text-slate-600">
                  Always here to help you
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Requirements Section */}
      <section
        id="requirements"
        className="py-20 bg-gradient-to-br from-blue-50 to-indigo-100"
      >
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
              Requirements
            </h2>
            <p className="text-lg text-slate-600 max-w-2xl mx-auto">
              Simple documentation needed to get started
            </p>
          </div>

          {/* Real photo — documents / ID verification */}
          <div className="mb-16 max-w-2xl mx-auto rounded-2xl overflow-hidden shadow-lg">
            <img
              src="/7.jpeg"
              alt="Document verification process"
              className="w-full h-64 object-cover"
            />
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {requirements.map((req, idx) => (
              <div
                key={idx}
                className="bg-white rounded-2xl p-6 shadow-md shadow-blue-900/5 hover:shadow-lg hover:shadow-blue-900/10 transition-all border border-blue-100"
              >
                <req.icon className="w-10 h-10 text-blue-700 mb-4" />
                <h3 className="font-semibold text-slate-900 mb-2">
                  {req.title}
                </h3>
                <p className="text-sm text-slate-500">{req.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
              How It Works
            </h2>
            <p className="text-lg text-slate-600 max-w-2xl mx-auto">
              Get your loan in 4 simple steps
            </p>
          </div>

          {/* Real photo — person on laptop/phone applying */}
          <div className="mb-16 rounded-2xl overflow-hidden shadow-lg">
            <img
              src="/8.jpeg"
              alt="Person applying for a loan online"
              className="w-full h-72 object-cover object-center"
            />
          </div>

          <div className="grid md:grid-cols-4 gap-8">
            {[
              {
                step: "01",
                title: "Fill Application",
                desc: "Complete our simple online form",
                icon: HiOutlineDocumentText,
              },
              {
                step: "02",
                title: "Upload Documents",
                desc: "Submit required documents",
                icon: HiOutlineCheckCircle,
              },
              {
                step: "03",
                title: "Get Approved",
                desc: "Receive approval within 24-48hrs",
                icon: HiOutlineClock,
              },
              {
                step: "04",
                title: "Receive Funds",
                desc: "Money sent to your account",
                icon: HiOutlineCash,
              },
            ].map((step, idx) => (
              <div key={idx} className="relative">
                <div className="bg-white rounded-2xl p-6 text-center shadow-md shadow-blue-900/5 border border-blue-100">
                  <div className="w-12 h-12 bg-gradient-to-r from-blue-700 to-indigo-800 rounded-xl flex items-center justify-center mx-auto mb-4">
                    <step.icon className="w-6 h-6 text-white" />
                  </div>
                  <div className="text-2xl font-bold text-blue-700 mb-2">
                    {step.step}
                  </div>
                  <h3 className="font-semibold text-slate-900 mb-2">
                    {step.title}
                  </h3>
                  <p className="text-sm text-slate-500">{step.desc}</p>
                </div>
                {idx < 3 && (
                  <div className="hidden md:block absolute top-1/2 -right-4 transform -translate-y-1/2">
                    <HiOutlineArrowRight className="w-6 h-6 text-slate-300" />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-blue-800 to-indigo-950">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Ready to Get Started?
          </h2>
          <p className="text-lg text-white/90 mb-8 max-w-2xl mx-auto">
            Join thousands of South Africans who have successfully gotten their
            loans with ZaLoan
          </p>
          <button
            className="bg-white text-blue-900 px-8 py-3 rounded-xl font-semibold shadow-lg shadow-black/20 hover:shadow-xl transition-all transform hover:scale-[1.02]"
            onClick={() => setShowModal(true)}
          >
            Apply Now - It's Free →
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer id="contact" className="bg-slate-900 text-white py-12">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 bg-gradient-to-r from-blue-700 to-indigo-800 rounded-lg flex items-center justify-center">
                  <span className="text-white font-bold text-sm">Z</span>
                </div>
                <h4 className="text-xl font-bold">ZaLoan</h4>
              </div>
              <p className="text-slate-400 text-sm">
                Quick loans for South Africans, by South Africans. Fast, secure,
                and reliable.
              </p>
            </div>
            <div>
              <h5 className="font-bold mb-4">Quick Links</h5>
              <ul className="space-y-2 text-slate-400">
                <li>
                  <a
                    href="#features"
                    className="hover:text-white transition-colors"
                  >
                    Features
                  </a>
                </li>
                <li>
                  <a
                    href="#requirements"
                    className="hover:text-white transition-colors"
                  >
                    Requirements
                  </a>
                </li>
                <li>
                  <a
                    href="#how-it-works"
                    className="hover:text-white transition-colors"
                  >
                    How It Works
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h5 className="font-bold mb-4">Legal</h5>
              <ul className="space-y-2 text-slate-400">
                <li>
                  <button
                    onClick={() => setLegalModal("privacy")}
                    className="hover:text-white transition-colors text-left"
                  >
                    Privacy Policy
                  </button>
                </li>
                <li>
                  <button
                    onClick={() => setLegalModal("terms")}
                    className="hover:text-white transition-colors text-left"
                  >
                    Terms & Conditions
                  </button>
                </li>
                <li>
                  <button
                    onClick={() => setLegalModal("cookies")}
                    className="hover:text-white transition-colors text-left"
                  >
                    Cookie Policy
                  </button>
                </li>
              </ul>
            </div>
            <div>
              <h5 className="font-bold mb-4">Contact</h5>
              <ul className="space-y-2 text-slate-400">
                <li className="flex items-center gap-2">
                  <HiOutlineMail className="w-4 h-4" /> support@zaloan.com
                </li>
                <li className="flex items-center gap-2">
                  <HiOutlineMapPin className="w-4 h-4" /> Bloemfontein, Free
                  State, South Africa
                </li>
              </ul>
            </div>
          </div>
          <div className="border-t border-slate-800 pt-8 text-center text-slate-400 text-sm">
            <p>
              &copy; 2026 ZaLoan. All rights reserved. | South Africa
              &nbsp;·&nbsp;
              <button
                onClick={() => setLegalModal("privacy")}
                className="hover:text-white transition-colors underline underline-offset-2"
              >
                Privacy
              </button>{" "}
              ·{" "}
              <button
                onClick={() => setLegalModal("terms")}
                className="hover:text-white transition-colors underline underline-offset-2"
              >
                Terms
              </button>{" "}
              ·{" "}
              <button
                onClick={() => setLegalModal("cookies")}
                className="hover:text-white transition-colors underline underline-offset-2"
              >
                Cookies
              </button>
            </p>
          </div>
        </div>
      </footer>

      {/* Legal Modals */}
      {legalModal && (
        <LegalModal type={legalModal} onClose={() => setLegalModal(null)} />
      )}

      {/* Application Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4 overflow-y-auto">
          <div
            ref={modalRef}
            className="bg-white rounded-2xl max-w-3xl w-full max-h-[90vh] overflow-y-auto shadow-2xl"
          >
            <div className="sticky top-0 bg-white border-b border-slate-200 px-6 py-4 flex items-center justify-between">
              <div>
                <h2 className="text-xl font-bold text-slate-900">
                  Apply for a Loan
                </h2>
                <p className="text-sm text-slate-500">
                  Step {currentStep} of 4
                </p>
              </div>
              <button
                onClick={() => {
                  setShowModal(false);
                  setCurrentStep(1);
                }}
                className="p-2 hover:bg-slate-100 rounded-lg transition-colors"
              >
                <HiOutlineX className="w-5 h-5 text-slate-500" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="p-6">
              <div className="mb-8">
                <div className="flex gap-2">
                  {[1, 2, 3, 4].map((step) => (
                    <div
                      key={step}
                      className={`flex-1 h-2 rounded-full transition-all ${step <= currentStep ? "bg-blue-700" : "bg-slate-200"}`}
                    />
                  ))}
                </div>
              </div>

              {currentStep === 1 && (
                <div className="space-y-4">
                  <h3 className="text-lg font-semibold text-slate-900 mb-4">
                    Personal Information
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <InputField
                      label="First Name"
                      name="firstName"
                      value={form.firstName}
                      onChange={handleChange}
                      required
                    />
                    <InputField
                      label="Last Name"
                      name="lastName"
                      value={form.lastName}
                      onChange={handleChange}
                      required
                    />
                    <InputField
                      label="Email"
                      name="email"
                      type="email"
                      value={form.email}
                      onChange={handleChange}
                      required
                    />
                    <InputField
                      label="Phone Number"
                      name="phoneNumber"
                      type="tel"
                      value={form.phoneNumber}
                      onChange={handleChange}
                      required
                    />
                    <InputField
                      label="Street"
                      name="street"
                      group="address"
                      value={form.address.street}
                      onChange={handleChange}
                      required
                    />
                    <InputField
                      label="City"
                      name="city"
                      group="address"
                      value={form.address.city}
                      onChange={handleChange}
                      required
                    />
                    <InputField
                      label="State"
                      name="state"
                      group="address"
                      value={form.address.state}
                      onChange={handleChange}
                      required
                    />
                    <InputField
                      label="Postal Code"
                      name="postalCode"
                      group="address"
                      value={form.address.postalCode}
                      onChange={handleChange}
                      required
                    />
                    <InputField
                      label="ID Number (Driver's License)"
                      name="bvn"
                      value={form.bvn}
                      onChange={handleChange}
                      required
                    />
                  </div>
                </div>
              )}

              {currentStep === 2 && (
                <div className="space-y-4">
                  <h3 className="text-lg font-semibold text-slate-900 mb-4">
                    Employment Details
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <select
                      name="status"
                      data-group="employment"
                      value={form.employment.status}
                      onChange={handleChange}
                      className="input-field"
                      required
                    >
                      <option value="">Employment Status</option>
                      <option value="employed">Employed</option>
                      <option value="self-employed">Self-Employed</option>
                      <option value="retired">Retired</option>
                      <option value="student">Student</option>
                    </select>
                    <InputField
                      label="Company Name"
                      name="companyName"
                      group="employment"
                      value={form.employment.companyName}
                      onChange={handleChange}
                    />
                    <InputField
                      label="Job Title"
                      name="jobTitle"
                      group="employment"
                      value={form.employment.jobTitle}
                      onChange={handleChange}
                    />
                    <InputField
                      label="Monthly Income (R)"
                      name="monthlyIncome"
                      type="number"
                      group="employment"
                      value={form.employment.monthlyIncome}
                      onChange={handleChange}
                      required
                    />
                    <InputField
                      label="Employment Duration"
                      name="employmentDuration"
                      group="employment"
                      value={form.employment.employmentDuration}
                      onChange={handleChange}
                    />
                  </div>
                </div>
              )}

              {currentStep === 3 && (
                <div className="space-y-4">
                  <h3 className="text-lg font-semibold text-slate-900 mb-4">
                    Loan Details
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <InputField
                      label="Loan Amount (R)"
                      name="loanAmount"
                      type="number"
                      value={form.loanAmount}
                      onChange={handleChange}
                      required
                      min="50000"
                      max="5000000"
                    />
                    <select
                      name="loanPurpose"
                      value={form.loanPurpose}
                      onChange={handleChange}
                      className="input-field"
                      required
                    >
                      <option value="">Loan Purpose</option>
                      <option value="business">Business</option>
                      <option value="education">Education</option>
                      <option value="personal">Personal</option>
                      <option value="home">Home Improvement</option>
                      <option value="vehicle">Vehicle Purchase</option>
                      <option value="medical">Medical Emergency</option>
                    </select>
                    <InputField
                      label="Loan Duration (months)"
                      name="loanDuration"
                      type="number"
                      value={form.loanDuration}
                      onChange={handleChange}
                      required
                      min="3"
                      max="60"
                    />
                  </div>
                </div>
              )}

              {currentStep === 4 && (
                <div className="space-y-4">
                  <h3 className="text-lg font-semibold text-slate-900 mb-4">
                    Upload Documents
                  </h3>
                  <div className="space-y-4">
                    <FileInput
                      label="ID Document"
                      name="idDoc"
                      onChange={handleChange}
                      required
                      accept="image/*,.pdf"
                    />
                    <FileInput
                      label="Proof of Address"
                      name="proofOfAddress"
                      onChange={handleChange}
                      required
                      accept="image/*,.pdf"
                    />
                    <FileInput
                      label="Bank Statement"
                      name="bankStatement"
                      onChange={handleChange}
                      required
                      accept="image/*,.pdf"
                    />
                  </div>
                  <div className="space-y-2 mt-6">
                    <label className="flex items-center gap-2">
                      <input
                        type="checkbox"
                        name="termsAccepted"
                        checked={form.termsAccepted}
                        onChange={handleChange}
                        required
                      />
                      <span className="text-sm text-slate-600">
                        I accept the{" "}
                        <button
                          type="button"
                          onClick={() => setLegalModal("terms")}
                          className="text-blue-700 hover:underline"
                        >
                          terms and conditions
                        </button>
                      </span>
                    </label>
                    <label className="flex items-center gap-2">
                      <input
                        type="checkbox"
                        name="privacyAccepted"
                        checked={form.privacyAccepted}
                        onChange={handleChange}
                        required
                      />
                      <span className="text-sm text-slate-600">
                        I accept the{" "}
                        <button
                          type="button"
                          onClick={() => setLegalModal("privacy")}
                          className="text-blue-700 hover:underline"
                        >
                          privacy policy
                        </button>
                      </span>
                    </label>
                  </div>
                </div>
              )}

              <div className="flex gap-3 mt-8 pt-6 border-t border-slate-200">
                {currentStep > 1 && (
                  <button
                    type="button"
                    onClick={prevStep}
                    className="px-6 py-2 border border-slate-300 rounded-xl hover:bg-slate-50 transition-colors"
                  >
                    Back
                  </button>
                )}
                {currentStep < 4 ? (
                  <button
                    type="button"
                    onClick={nextStep}
                    className="flex-1 bg-blue-700 text-white py-2 rounded-xl hover:bg-blue-800 transition-colors"
                  >
                    Continue
                  </button>
                ) : (
                  <button
                    type="submit"
                    disabled={submitting}
                    className="flex-1 bg-blue-700 text-white py-2 rounded-xl hover:bg-blue-800 transition-colors disabled:opacity-50"
                  >
                    {submitting ? "Submitting..." : "Submit Application"}
                  </button>
                )}
              </div>
            </form>
          </div>
        </div>
      )}
    </main>
  );
}

// ─── Helper Components ─────────────────────────────────────────────────────────

interface InputFieldProps {
  label: string;
  name: string;
  type?: string;
  value: string | number;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  required?: boolean;
  group?: string;
  min?: string | number;
  max?: string | number;
}

function InputField({
  label,
  name,
  type = "text",
  value,
  onChange,
  required,
  group,
  min,
  max,
}: InputFieldProps) {
  return (
    <div>
      <label className="block text-sm font-medium text-slate-700 mb-1">
        {label}
      </label>
      <input
        type={type}
        name={name}
        data-group={group}
        value={value}
        onChange={onChange}
        required={required}
        min={min}
        max={max}
        className="w-full px-4 py-2 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-transparent"
      />
    </div>
  );
}

function FileInput({ label, name, onChange, required, accept }) {
  return (
    <div>
      <label className="block text-sm font-medium text-slate-700 mb-1">
        {label}
      </label>
      <input
        type="file"
        name={name}
        onChange={onChange}
        required={required}
        accept={accept}
        className="w-full px-4 py-2 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-600 file:mr-4 file:py-2 file:px-4 file:rounded-xl file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-800 hover:file:bg-blue-100"
      />
    </div>
  );
}
