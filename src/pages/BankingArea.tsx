import AddressMap from "../components/AddressMap";

const BankingArea = () => {
  return (
    <div>
      {/* banner area  */}
      <section className="practice-categories-banner container-fluid">
        <h2>Banking and Finance Law</h2>
      </section>

      {/* content area  */}
      <section className="practice-categories-area container-fluid pb-lg-3">
        <div className="container my-5">
          <div className="row">
            {/* LEFT : PRACTICE AREAS */}
            <div className="col-md-3 d-none d-md-block">
              <h5 className="mb-4 fw-bold">Sub-category Areas</h5>

              <div className="nav flex-column practice-nav" role="tablist">
                <button
                  className="nav-link active"
                  data-bs-toggle="tab"
                  data-bs-target="#p1"
                >
                  Loan Default & Repayment Issues
                </button>
                <button
                  className="nav-link"
                  data-bs-toggle="tab"
                  data-bs-target="#p2"
                >
                  Bank Recovery Notices
                </button>
                <button
                  className="nav-link"
                  data-bs-toggle="tab"
                  data-bs-target="#p3"
                >
                  SARFAESI Property Attachment
                </button>
                <button
                  className="nav-link"
                  data-bs-toggle="tab"
                  data-bs-target="#p4"
                >
                  Cheque Bounce Cases
                </button>
                <button
                  className="nav-link"
                  data-bs-toggle="tab"
                  data-bs-target="#p5"
                >
                  DRT (Debt Recovery Tribunal) Cases
                </button>
                <button
                  className="nav-link"
                  data-bs-toggle="tab"
                  data-bs-target="#p6"
                >
                  Loan Settlement & One-Time Settlement (OTS)
                </button>
                <button
                  className="nav-link"
                  data-bs-toggle="tab"
                  data-bs-target="#p7"
                >
                  Guarantor Liability Issues
                </button>
                <button
                  className="nav-link"
                  data-bs-toggle="tab"
                  data-bs-target="#p8"
                >
                  Mortgage & Property Security Disputes
                </button>
                <button
                  className="nav-link"
                  data-bs-toggle="tab"
                  data-bs-target="#p9"
                >
                  Bank Account Freeze Issues
                </button>
                <button
                  className="nav-link"
                  data-bs-toggle="tab"
                  data-bs-target="#p10"
                >
                  Banking Fraud Allegations
                </button>
              </div>
            </div>

            {/* Mobile Custom Dropdown for practice area */}
            <div
              className="d-block d-md-none mb-2"
              id="practice-area-section"
              data-page="practice-area-tabs"
            >
              <label className="fw-bold mb-2 fs-5 ms-2">Practice Areas</label>

              <div className="practice-area-dropdown">
                <button className="practice-area-btn" type="button">
                  All Practice Areas
                  <span className="practice-area-arrow">▾</span>
                </button>

                <ul className="practice-area-menu">
                  <li data-target="#all">
                    <a href="practice-area"> All Practice Areas </a>
                  </li>
                  <hr />

                  <li data-target="#civil">
                    <a href="civil-litigation"> Civil Litigation </a>
                  </li>
                  <hr />

                  <li data-target="#criminal">
                    <a href="criminal-defence"> Criminal Defense </a>
                  </li>
                  <hr />

                  <li data-target="#corporate">
                    <a href="corporate-business-law">
                      Corporate & Business Law
                    </a>
                  </li>
                  <hr />

                  <li data-target="#banking">
                    <a href="banking-finance-law"> Banking & Finance Law </a>
                  </li>
                  <hr />

                  <li data-target="#cyber">
                    <a href="cyber-technology-law"> Cyber & Technology Law </a>
                  </li>
                  <hr />

                  <li data-target="#taxation">
                    <a href="taxation-law"> Taxation Law </a>
                  </li>
                  <hr />

                  <li data-target="#medical">
                    <a href="healthcare-medical-law">
                      Medical & Healthcare Law
                    </a>
                  </li>
                  <hr />

                  <li data-target="#education">
                    <a href="education-law"> Education Law </a>
                  </li>
                  <hr />

                  <li data-target="#humanrights">
                    <a href="human-rights-law"> Human Rights Law </a>
                  </li>
                </ul>
              </div>
            </div>

            {/* Mobile Custom Dropdown  */}
            <div
              className="d-block d-md-none mb-5"
              id="service-practice-section"
              data-page="service-practice-tabs"
            >
              <label className="fw-bold mb-2 fs-5 ms-2">
                Sub-category Areas
              </label>

              <div className="service-practice-dropdown">
                <button className="service-practice-btn" type="button">
                  Loan Default & Repayment Issues
                  <span className="service-practice-arrow">▾</span>
                </button>

                <ul className="service-practice-menu">
                  <li data-target="#p1">Loan Default & Repayment Issues</li>
                  <hr />
                  <li data-target="#p2">Bank Recovery Notices</li>
                  <hr />
                  <li data-target="#p3">SARFAESI Property Attachment</li>
                  <hr />
                  <li data-target="#p4">Cheque Bounce Cases</li>
                  <hr />
                  <li data-target="#p5">DRT (Debt Recovery Tribunal) Cases</li>
                  <hr />
                  <li data-target="#p6">
                    Loan Settlement & One-Time Settlement (OTS)
                  </li>
                  <hr />
                  <li data-target="#p7">Guarantor Liability Issues</li>
                  <hr />
                  <li data-target="#p8">
                    Mortgage & Property Security Disputes
                  </li>
                  <hr />
                  <li data-target="#p9">Bank Account Freeze Issues</li>
                  <hr />
                  <li data-target="#p10">Banking Fraud Allegations</li>
                </ul>
              </div>
            </div>

            {/* RIGHT : CONTENT  */}
            <div className="col-md-9">
              <div className="tab-content ps-md-4">
                <div className="tab-pane fade show active" id="p1">
                  <section className="law loan-default-repayment">
                    <h4>Loan Default &amp; Repayment Issues</h4>

                    <p>
                      Loan default and repayment issues arise when borrowers are
                      unable to repay loans on time due to financial
                      difficulties, disputes, or unforeseen circumstances.
                      <b>
                        Such situations often lead to bank notices, recovery
                        actions, or legal proceedings{" "}
                      </b>
                      , requiring timely legal guidance.
                    </p>

                    <img
                      src="../icons/service_banner/loan_default_repayment_banner.jpg"
                      alt="Loan Default & Repayment Issues banner"
                    />

                    <h4 className="mt-lg-5">Common Issues Faced</h4>
                    <ul>
                      <li>Difficulty in paying loan EMIs</li>
                      <li>Receipt of recovery or demand notices from banks</li>
                      <li>Harassment by recovery agents</li>
                      <li>
                        Threat of legal action or account classNameification as
                        NPA
                      </li>
                      <li>
                        Disputes over outstanding loan amounts or interest
                      </li>
                    </ul>

                    <h4 className="mt-lg-5">How an Advocate Helps</h4>
                    <ul className="adv">
                      <li>Reviews loan agreements and repayment terms</li>
                      <li>Advises on legal rights and available remedies</li>
                      <li>
                        Represents clients in recovery-related proceedings
                      </li>
                      <li>Assists in negotiation and settlement with banks</li>
                      <li>
                        Ensures lawful conduct by banks and recovery agents
                      </li>
                    </ul>

                    <h4 className="mt-lg-5">Legal Process Involved</h4>
                    <ul>
                      <li>Issuance of demand or recovery notice</li>
                      <li>Follow-up communication or legal reply</li>
                      <li>Initiation of recovery proceedings, if any</li>
                      <li>Settlement, repayment plan, or court resolution</li>
                    </ul>

                    <h4 className="mt-lg-5">Documents Required</h4>
                    <ul className="docu">
                      <li>Loan agreement and sanction letter</li>
                      <li>Repayment schedule and account statements</li>
                      <li>Recovery or demand notices received</li>
                      <li>Relevant correspondence with the bank</li>
                    </ul>
                  </section>
                </div>

                <div className="tab-pane fade" id="p2">
                  <section className="law bank-recovery-notices">
                    <h4>Bank Recovery Notices</h4>

                    <p>
                      Bank recovery notices are issued when a borrower fails to
                      repay loan dues within the stipulated time.
                      <b>
                        These notices may be the first step toward legal
                        recovery, property attachment, or further action by the
                        bank{" "}
                      </b>
                      , making timely legal response important.
                    </p>

                    <img
                      src="../icons/service_banner/bank_recovery_notices_banner.jpg"
                      alt="Bank Recovery Notices banner"
                    />

                    <h4 className="mt-lg-5">Common Issues Faced</h4>
                    <ul>
                      <li>Receiving demand or recovery notices from banks</li>
                      <li>Unclear or disputed outstanding loan amounts</li>
                      <li>Threat of legal proceedings or asset attachment</li>
                      <li>
                        Repeated follow-ups or pressure from recovery agents
                      </li>
                      <li>Confusion about rights and next legal steps</li>
                    </ul>

                    <h4 className="mt-lg-5">How an Advocate Helps</h4>
                    <ul className="adv">
                      <li>
                        Examines the validity and legality of recovery notices
                      </li>
                      <li>
                        Drafts and sends appropriate legal replies to banks
                      </li>
                      <li>Advises on available legal remedies and timelines</li>
                      <li>
                        Represents clients in recovery-related proceedings
                      </li>
                      <li>Assists in negotiation and settlement discussions</li>
                    </ul>

                    <h4 className="mt-lg-5">Legal Process Involved</h4>
                    <ul>
                      <li>Issuance of recovery or demand notice by the bank</li>
                      <li>Submission of legal reply or representation</li>
                      <li>Initiation of recovery proceedings, if unresolved</li>
                      <li>Settlement, repayment plan, or court action</li>
                    </ul>

                    <h4 className="mt-lg-5">Documents Required</h4>
                    <ul className="docu">
                      <li>Copy of recovery or demand notice</li>
                      <li>Loan agreement and sanction letter</li>
                      <li>Account statements and repayment details</li>
                      <li>Correspondence exchanged with the bank</li>
                    </ul>
                  </section>
                </div>

                <div className="tab-pane fade" id="p3">
                  <section className="law sarfaesi-property-attachment">
                    <h4>SARFAESI Property Attachment</h4>

                    <p>
                      SARFAESI property attachment arises when banks or
                      financial institutions take action against secured
                      property due to loan default.
                      <b>
                        This may include taking possession of the property or
                        initiating auction proceedings without approaching a
                        civil court{" "}
                      </b>
                      , making timely legal intervention crucial.
                    </p>

                    <img
                      src="../icons/service_banner/sarfaesi_property_attachment_banner.jpg"
                      alt="SARFAESI Property Attachment banner"
                    />

                    <h4 className="mt-lg-5">Common Issues Faced</h4>
                    <ul>
                      <li>
                        Receiving possession or auction notices under SARFAESI
                        Act
                      </li>
                      <li>Attachment of residential or commercial property</li>
                      <li>Disputes over loan dues or interest calculation</li>
                      <li>
                        Short timelines to respond or challenge bank action
                      </li>
                      <li>Risk of property auction or transfer</li>
                    </ul>

                    <h4 className="mt-lg-5">How an Advocate Helps</h4>
                    <ul className="adv">
                      <li>Reviews SARFAESI notices for legal compliance</li>
                      <li>
                        Advises on remedies before Debt Recovery Tribunal (DRT)
                      </li>
                      <li>Represents clients in SARFAESI proceedings</li>
                      <li>
                        Assists in obtaining interim relief or stay orders
                      </li>
                      <li>Supports negotiation and settlement with banks</li>
                    </ul>

                    <h4 className="mt-lg-5">Legal Process Involved</h4>
                    <ul>
                      <li>Issuance of demand notice by the bank</li>
                      <li>Possession notice for secured property</li>
                      <li>Approach to Debt Recovery Tribunal (DRT)</li>
                      <li>Auction proceedings or settlement resolution</li>
                    </ul>

                    <h4 className="mt-lg-5">Documents Required</h4>

                    <ul className="docu">
                      <li>Any bank notice or communication received</li>
                      <li>Loan or account details</li>
                      <li>Identity proof of borrower / guarantor</li>
                      <li>Property details (*if secured property involved)</li>
                      <li>Previous legal or court papers (*if any)</li>
                      <li>
                        Additional documents (*if required after case
                        discussion)
                      </li>
                    </ul>
                  </section>
                </div>

                <div className="tab-pane fade" id="p4">
                  <section className="law cheque-bounce-cases">
                    <h4>Cheque Bounce Cases</h4>

                    <p>
                      Cheque bounce cases arise when a cheque is returned unpaid
                      by the bank due to insufficient funds or other reasons.
                      <b>
                        Such matters may lead to legal proceedings under
                        applicable banking and criminal laws{" "}
                      </b>
                      , making timely legal action important.
                    </p>

                    <img
                      src="../icons/service_banner/cheque_bounce_cases_banner.jpg"
                      alt="Cheque Bounce Cases banner"
                    />

                    <h4 className="mt-lg-5">Common Issues Faced</h4>
                    <ul>
                      <li>Dishonour of cheque due to insufficient funds</li>
                      <li>Receipt of legal notice for cheque bounce</li>
                      <li>Disputes regarding payment liability</li>
                      <li>
                        Multiple cheques involved in business transactions
                      </li>
                      <li>Threat of criminal complaint or court case</li>
                    </ul>

                    <h4 className="mt-lg-5">How an Advocate Helps</h4>
                    <ul className="adv">
                      <li>Examines the cheque bounce notice and documents</li>
                      <li>Drafts or replies to legal notices</li>
                      <li>Initiates or defends cheque bounce proceedings</li>
                      <li>Represents clients before Magistrate Courts</li>
                      <li>Assists in settlement or compounding of cases</li>
                    </ul>

                    <h4 className="mt-lg-5">Legal Process Involved</h4>
                    <ul>
                      <li>Cheque dishonour and bank memo</li>
                      <li>Issuance of legal demand notice</li>
                      <li>Filing of complaint before court</li>
                      <li>Court proceedings and resolution</li>
                    </ul>

                    <h4 className="mt-lg-5">Documents Required</h4>
                    <ul className="docu">
                      <li>Dishonoured cheque and bank return memo</li>
                      <li>Copy of legal notice and postal proof</li>
                      <li>Proof of underlying transaction or liability</li>
                      <li>Identity proof of parties</li>
                      <li>Previous court papers (*if any)</li>
                      <li>
                        Additional documents (*if required after case
                        discussion)
                      </li>
                    </ul>
                  </section>
                </div>

                <div className="tab-pane fade" id="p5">
                  <section className="law drt-cases">
                    <h4>DRT (Debt Recovery Tribunal) Cases</h4>

                    <p>
                      DRT cases involve recovery proceedings initiated by banks
                      or financial institutions before the Debt Recovery
                      Tribunal.
                      <b>
                        These cases usually arise from loan defaults and
                        recovery actions against borrowers or guarantors{" "}
                      </b>
                      , requiring legal representation before the tribunal.
                    </p>

                    <img
                      src="../icons/service_banner/drt_cases_banner.jpg"
                      alt="DRT (Debt Recovery Tribunal) Cases banner"
                    />

                    <h4 className="mt-lg-5">Common Issues Faced</h4>
                    <ul>
                      <li>Recovery applications filed by banks</li>
                      <li>Summons or notices received from DRT</li>
                      <li>Disputes over loan dues or interest calculation</li>
                      <li>Proceedings against guarantors</li>
                      <li>
                        Attachment or recovery actions ordered by tribunal
                      </li>
                    </ul>

                    <h4 className="mt-lg-5">How an Advocate Helps</h4>
                    <ul className="adv">
                      <li>
                        Represents clients before the Debt Recovery Tribunal
                      </li>
                      <li>Prepares replies and legal submissions</li>
                      <li>Challenges unlawful or excessive recovery claims</li>
                      <li>Seeks interim relief or stay where applicable</li>
                      <li>Assists in settlement or resolution of disputes</li>
                    </ul>

                    <h4 className="mt-lg-5">Legal Process Involved</h4>
                    <ul>
                      <li>Filing of recovery application by bank</li>
                      <li>Issuance of notice or summons by DRT</li>
                      <li>Submission of reply and hearing</li>
                      <li>Orders passed by the tribunal</li>
                    </ul>

                    <h4 className="mt-lg-5">Documents Required</h4>
                    <ul className="docu">
                      <li>DRT notice or summons received</li>
                      <li>Loan or account details</li>
                      <li>Identity proof of borrower / guarantor</li>
                      <li>Property or security details (*if applicable)</li>
                      <li>Previous court or tribunal papers (*if any)</li>
                      <li>
                        Additional documents (*if required after case
                        discussion)
                      </li>
                    </ul>
                  </section>
                </div>

                <div className="tab-pane fade" id="p6">
                  <section className="law loan-settlement-ots">
                    <h4>Loan Settlement &amp; One-Time Settlement (OTS)</h4>

                    <p>
                      Loan settlement and One-Time Settlement (OTS) matters
                      arise when borrowers seek to close loan accounts by paying
                      a negotiated amount.
                      <b>
                        These options are commonly considered in cases of
                        financial difficulty or long-pending loan defaults{" "}
                      </b>
                      , requiring proper legal guidance and negotiation.
                    </p>

                    <img
                      src="../icons/service_banner/loan_settlement_ots_banner.jpg"
                      alt="Loan Settlement & One-Time Settlement banner"
                    />

                    <h4 className="mt-lg-5">Common Issues Faced</h4>
                    <ul>
                      <li>Difficulty in clearing outstanding loan amounts</li>
                      <li>Bank refusal or delay in granting settlement</li>
                      <li>Disputes over settlement amount or terms</li>
                      <li>Recovery proceedings pending during negotiation</li>
                      <li>
                        Confusion regarding closure and no-dues confirmation
                      </li>
                    </ul>

                    <h4 className="mt-lg-5">How an Advocate Helps</h4>
                    <ul className="adv">
                      <li>
                        Reviews loan account status and settlement eligibility
                      </li>
                      <li>
                        Negotiates settlement terms with banks or institutions
                      </li>
                      <li>Ensures proper documentation of settlement terms</li>
                      <li>
                        Assists in closure of loan and recovery proceedings
                      </li>
                      <li>Advises on post-settlement compliance</li>
                    </ul>

                    <h4 className="mt-lg-5">Legal Process Involved</h4>
                    <ul>
                      <li>Assessment of loan account and dues</li>
                      <li>Submission of settlement or OTS request</li>
                      <li>Negotiation and approval by the bank</li>
                      <li>Payment and closure of loan account</li>
                    </ul>

                    <h4 className="mt-lg-5">Documents Required</h4>
                    <ul className="docu">
                      <li>Loan or account details</li>
                      <li>Any recovery or demand notice received</li>
                      <li>Identity proof of borrower / guarantor</li>
                      <li>
                        Bank correspondence related to settlement (*if any)
                      </li>
                      <li>Property or security details (*if applicable)</li>
                      <li>
                        Additional documents (*if required after case
                        discussion)
                      </li>
                    </ul>
                  </section>
                </div>

                <div className="tab-pane fade" id="p7">
                  <section className="law guarantor-liability-issues">
                    <h4>Guarantor Liability Issues</h4>

                    <p>
                      Guarantor liability issues arise when a guarantor is held
                      responsible for repayment of a loan due to default by the
                      borrower.
                      <b>
                        Banks may initiate recovery action against guarantors
                        even if the borrower has not paid{" "}
                      </b>
                      , making legal guidance important.
                    </p>

                    <img
                      src="../icons/service_banner/guarantor_liability_banner.jpg"
                      alt="Guarantor Liability Issues banner"
                    />

                    <h4 className="mt-lg-5">Common Issues Faced</h4>
                    <ul>
                      <li>Recovery notices issued to guarantors</li>
                      <li>Liability despite borrower default</li>
                      <li>
                        Confusion about extent of guarantor responsibility
                      </li>
                      <li>Property attachment or legal proceedings</li>
                      <li>Lack of information about loan transactions</li>
                    </ul>

                    <h4 className="mt-lg-5">How an Advocate Helps</h4>
                    <ul className="adv">
                      <li>Examines guarantee deeds and loan documents</li>
                      <li>
                        Advises on scope and limits of guarantor liability
                      </li>
                      <li>Represents guarantors in recovery proceedings</li>
                      <li>Challenges unlawful or excessive recovery actions</li>
                      <li>Assists in settlement or resolution of disputes</li>
                    </ul>

                    <h4 className="mt-lg-5">Legal Process Involved</h4>
                    <ul>
                      <li>Issuance of recovery notice to guarantor</li>
                      <li>Follow-up communication or legal reply</li>
                      <li>Initiation of recovery or tribunal proceedings</li>
                      <li>Settlement or final legal resolution</li>
                    </ul>

                    <h4 className="mt-lg-5">Documents Required</h4>
                    <ul className="docu">
                      <li>Any recovery notice received</li>
                      <li>Loan or account details</li>
                      <li>Identity proof of guarantor</li>
                      <li>Guarantee deed or related papers (*if available)</li>
                      <li>Property details (*if applicable)</li>
                      <li>
                        Additional documents (*if required after case
                        discussion)
                      </li>
                    </ul>
                  </section>
                </div>

                <div className="tab-pane fade" id="p8">
                  <section className="law mortgage-property-security">
                    <h4>Mortgage &amp; Property Security Disputes</h4>

                    <p>
                      Mortgage and property security disputes arise when
                      property offered as security for a loan becomes subject to
                      legal or recovery action.
                      <b>
                        Such disputes may involve ownership issues, loan
                        defaults, or enforcement of security by banks or
                        financial institutions{" "}
                      </b>
                      , requiring proper legal assistance.
                    </p>

                    <img
                      src="../icons/service_banner/property_rlestat_banner.jpg"
                      alt="Mortgage & Property Security Disputes banner"
                    />

                    <h4 className="mt-lg-5">Common Issues Faced</h4>
                    <ul>
                      <li>Property mortgaged against loan repayment</li>
                      <li>
                        Disputes over ownership or title of secured property
                      </li>
                      <li>Enforcement of security by banks</li>
                      <li>Attachment or auction of mortgaged property</li>
                      <li>Conflicts between borrower, guarantor, and bank</li>
                    </ul>

                    <h4 className="mt-lg-5">How an Advocate Helps</h4>
                    <ul className="adv">
                      <li>Reviews mortgage and loan documents</li>
                      <li>Advises on rights relating to secured property</li>
                      <li>
                        Represents clients in recovery or tribunal proceedings
                      </li>
                      <li>Challenges unlawful enforcement actions</li>
                      <li>Assists in settlement or dispute resolution</li>
                    </ul>

                    <h4 className="mt-lg-5">Legal Process Involved</h4>
                    <ul>
                      <li>Issuance of recovery or enforcement notice</li>
                      <li>Initiation of proceedings under applicable laws</li>
                      <li>Hearing before competent authority or tribunal</li>
                      <li>Final orders or settlement</li>
                    </ul>

                    <h4 className="mt-lg-5">Documents Required</h4>
                    <ul className="docu">
                      <li>Any bank or recovery notice received</li>
                      <li>Loan or account details</li>
                      <li>Identity proof of borrower / guarantor</li>
                      <li>
                        Property ownership or title documents (*if available)
                      </li>
                      <li>Mortgage or security documents (*if applicable)</li>
                      <li>
                        Additional documents (*if required after case
                        discussion)
                      </li>
                    </ul>
                  </section>
                </div>

                <div className="tab-pane fade" id="p9">
                  <section className="law bank-account-freeze">
                    <h4>Bank Account Freeze Issues</h4>

                    <p>
                      Bank account freeze issues arise when a bank restricts
                      withdrawals or transactions from an account due to legal,
                      regulatory, or investigation reasons.
                      <b>
                        Such action can affect daily expenses and business
                        operations{" "}
                      </b>
                      , making timely legal assistance important.
                    </p>

                    <img
                      src="../icons/service_banner/bank_account_freeze_banner.jpg"
                      alt="Bank Account Freeze Issues banner"
                    />

                    <h4 className="mt-lg-5">Common Issues Faced</h4>
                    <ul>
                      <li>Sudden freezing of savings or current accounts</li>
                      <li>Restriction on withdrawals or transfers</li>
                      <li>Lack of clear information about reason for freeze</li>
                      <li>Impact on salary, business, or essential payments</li>
                      <li>Delay in unfreezing despite compliance</li>
                    </ul>

                    <h4 className="mt-lg-5">How an Advocate Helps</h4>
                    <ul className="adv">
                      <li>Identifies the legal basis for account freezing</li>
                      <li>Advises on remedies and required compliance</li>
                      <li>Communicates with banks or authorities</li>
                      <li>Represents clients before courts or authorities</li>
                      <li>
                        Assists in seeking unfreezing or partial operation
                      </li>
                    </ul>

                    <h4 className="mt-lg-5">Legal Process Involved</h4>
                    <ul>
                      <li>Issuance of freeze instruction or notice</li>
                      <li>Verification or inquiry by bank or authority</li>
                      <li>Submission of explanation or documents</li>
                      <li>Order for continuation or lifting of freeze</li>
                    </ul>

                    <h4 className="mt-lg-5">Documents Required</h4>
                    <ul className="docu">
                      <li>
                        Any communication or notice regarding account freeze
                      </li>
                      <li>Bank account details</li>
                      <li>Identity proof of account holder</li>
                      <li>Transaction details (*if required)</li>
                      <li>Previous legal or court papers (*if any)</li>
                      <li>
                        Additional documents (*if required after case
                        discussion)
                      </li>
                    </ul>
                  </section>
                </div>

                <div className="tab-pane fade" id="p10">
                  <section className="law banking-fraud-allegations">
                    <h4>Banking Fraud Allegations</h4>

                    <p>
                      Banking fraud allegations arise when a borrower, account
                      holder, or business is accused of fraudulent activity in
                      relation to banking transactions.
                      <b>
                        Such allegations may lead to investigation, account
                        restrictions, or criminal proceedings{" "}
                      </b>
                      , requiring timely legal assistance.
                    </p>

                    <img
                      src="../icons/service_banner/banking_fraud_allegations_banner.jpg"
                      alt="Banking Fraud Allegations banner"
                    />

                    <h4 className="mt-lg-5">Common Issues Faced</h4>
                    <ul>
                      <li>Allegations of misuse of loan funds</li>
                      <li>Accusations of forged or false documents</li>
                      <li>Freezing of bank accounts during investigation</li>
                      <li>Notices from banks or investigating authorities</li>
                      <li>
                        Reputational and business impact due to allegations
                      </li>
                    </ul>

                    <h4 className="mt-lg-5">How an Advocate Helps</h4>
                    <ul className="adv">
                      <li>
                        Examines the nature and basis of fraud allegations
                      </li>
                      <li>
                        Advises clients during bank or authority investigation
                      </li>
                      <li>
                        Represents clients before courts or regulatory bodies
                      </li>
                      <li>Assists in replying to notices and allegations</li>
                      <li>Works to protect client rights and reputation</li>
                    </ul>

                    <h4 className="mt-lg-5">Legal Process Involved</h4>
                    <ul>
                      <li>Issuance of notice or initiation of inquiry</li>
                      <li>Investigation by bank or competent authority</li>
                      <li>Submission of explanation or documents</li>
                      <li>Court proceedings, if initiated</li>
                    </ul>

                    <h4 className="mt-lg-5">Documents Required</h4>
                    <ul className="docu">
                      <li>Any notice or communication alleging fraud</li>
                      <li>Bank account or loan details</li>
                      <li>Identity proof of concerned person</li>
                      <li>Transaction records (*if applicable)</li>
                      <li>Previous legal or court papers (*if any)</li>
                      <li>
                        Additional documents (*if required after case
                        discussion)
                      </li>
                    </ul>
                  </section>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* cta area  */}
      <section className="cta-section">
        <div className="cta-overlay" data-aos="fade-up" data-aos-delay="350">
          <h2>Need Legal Guidance?</h2>
          <p>
            Our experienced attorneys are here to help you with all your legal
            needs.
          </p>
          <a href="index#contact" className="cta-btn">
            Request a Consultation
          </a>
        </div>
      </section>

      {/* accordion area  */}
      <section className="accordion-area my-5 pb-50" id="faq">
        <div className="container-fluid">
          <div className="container">
            <h6 className="heading text-center">Need Help?</h6>
            <h2 className="headline text-center">What Most Clients Ask</h2>
            <div className="row py-4">
              <div className="col-md-8">
                <div
                  className="accordion accordion-flush"
                  id="accordionFlushExample"
                >
                  <div className="accordion-item">
                    <h2 className="accordion-header" id="flush-headingOne">
                      <button
                        className="accordion-button collapsed"
                        type="button"
                        data-bs-toggle="collapse"
                        data-bs-target="#flush-collapseOne"
                        aria-expanded="false"
                        aria-controls="flush-collapseOne"
                      >
                        What is Banking and Finance Law?
                      </button>
                    </h2>
                    <div
                      id="flush-collapseOne"
                      className="accordion-collapse collapse"
                      aria-labelledby="flush-headingOne"
                      data-bs-parent="#accordionFlushExample"
                    >
                      <div className="accordion-body">
                        Banking and Finance Law governs the legal framework
                        related to banking operations, financial transactions,
                        loans, credit facilities, and the rights and obligations
                        of banks, financial institutions, and customers.
                      </div>
                    </div>
                  </div>

                  <div className="accordion-item">
                    <h2 className="accordion-header" id="flush-headingTwo">
                      <button
                        className="accordion-button collapsed"
                        type="button"
                        data-bs-toggle="collapse"
                        data-bs-target="#flush-collapseTwo"
                        aria-expanded="false"
                        aria-controls="flush-collapseTwo"
                      >
                        What types of issues are covered under Banking and
                        Finance Law?
                      </button>
                    </h2>
                    <div
                      id="flush-collapseTwo"
                      className="accordion-collapse collapse"
                      aria-labelledby="flush-headingTwo"
                      data-bs-parent="#accordionFlushExample"
                    >
                      <div className="accordion-body">
                        This area of law deals with matters such as:
                        <ul className="list-disc">
                          <li>Loan agreements and repayment disputes</li>
                          <li>
                            Banking frauds and financial misrepresentation
                          </li>
                          <li>Recovery proceedings and notices</li>
                          <li>Non-performing assets (NPA) issues</li>
                          <li>Credit card and digital payment disputes</li>
                          <li>Compliance with banking regulations</li>
                        </ul>
                      </div>
                    </div>
                  </div>

                  <div className="accordion-item">
                    <h2 className="accordion-header" id="flush-headingThree">
                      <button
                        className="accordion-button collapsed"
                        type="button"
                        data-bs-toggle="collapse"
                        data-bs-target="#flush-collapseThree"
                        aria-expanded="false"
                        aria-controls="flush-collapseThree"
                      >
                        What should I do if I receive a loan recovery notice?
                      </button>
                    </h2>
                    <div
                      id="flush-collapseThree"
                      className="accordion-collapse collapse"
                      aria-labelledby="flush-headingThree"
                      data-bs-parent="#accordionFlushExample"
                    >
                      <div className="accordion-body">
                        If you receive a recovery notice, it is advisable to
                        carefully review the notice and seek legal guidance
                        promptly. A lawyer can help assess its validity and
                        advise on available remedies or responses.
                      </div>
                    </div>
                  </div>

                  <div className="accordion-item">
                    <h2 className="accordion-header" id="flush-headingFour">
                      <button
                        className="accordion-button collapsed"
                        type="button"
                        data-bs-toggle="collapse"
                        data-bs-target="#flush-collapseFour"
                        aria-expanded="false"
                        aria-controls="flush-collapseFour"
                      >
                        Can banks take action without informing the borrower?
                      </button>
                    </h2>
                    <div
                      id="flush-collapseFour"
                      className="accordion-collapse collapse"
                      aria-labelledby="flush-headingFour"
                      data-bs-parent="#accordionFlushExample"
                    >
                      <div className="accordion-body">
                        Banks are required to follow due legal procedures before
                        taking enforcement actions. In most cases, borrowers
                        must be notified and given an opportunity to respond or
                        rectify the default.
                      </div>
                    </div>
                  </div>

                  <div className="accordion-item">
                    <h2 className="accordion-header" id="flush-headingFive">
                      <button
                        className="accordion-button collapsed"
                        type="button"
                        data-bs-toggle="collapse"
                        data-bs-target="#flush-collapseFive"
                        aria-expanded="false"
                        aria-controls="flush-collapseFive"
                      >
                        What are my rights as a bank customer?
                      </button>
                    </h2>
                    <div
                      id="flush-collapseFive"
                      className="accordion-collapse collapse"
                      aria-labelledby="flush-headingFive"
                      data-bs-parent="#accordionFlushExample"
                    >
                      <div className="accordion-body">
                        Bank customers have the right to: <br />
                        <ul className="list-disc">
                          <li>
                            Transparent information about banking products
                          </li>
                          <li>Fair treatment and non-discrimination</li>
                          <li>Protection against unfair practices</li>
                          <li>Proper grievance redressal mechanisms</li>
                        </ul>
                      </div>
                    </div>
                  </div>

                  <div className="accordion-item">
                    <h2 className="accordion-header" id="flush-headingSix">
                      <button
                        className="accordion-button collapsed"
                        type="button"
                        data-bs-toggle="collapse"
                        data-bs-target="#flush-collapseSix"
                        aria-expanded="false"
                        aria-controls="flush-collapseSix"
                      >
                        Can banking disputes be resolved without going to court?
                      </button>
                    </h2>
                    <div
                      id="flush-collapseSix"
                      className="accordion-collapse collapse"
                      aria-labelledby="flush-headingSix"
                      data-bs-parent="#accordionFlushExample"
                    >
                      <div className="accordion-body">
                        Yes, many banking and finance disputes can be resolved
                        through negotiation, mediation, or settlement, which can
                        save time and reduce legal costs.
                      </div>
                    </div>
                  </div>

                  <div className="accordion-item">
                    <h2 className="accordion-header" id="flush-headingSeven">
                      <button
                        className="accordion-button collapsed"
                        type="button"
                        data-bs-toggle="collapse"
                        data-bs-target="#flush-collapseSeven"
                        aria-expanded="false"
                        aria-controls="flush-collapseSeven"
                      >
                        What constitutes banking or financial fraud?
                      </button>
                    </h2>
                    <div
                      id="flush-collapseSeven"
                      className="accordion-collapse collapse"
                      aria-labelledby="flush-headingSeven"
                      data-bs-parent="#accordionFlushExample"
                    >
                      <div className="accordion-body">
                        Banking fraud may involve misrepresentation,
                        unauthorized transactions, forged documents, identity
                        misuse, or deceptive financial practices that cause
                        financial loss to individuals or institutions.
                      </div>
                    </div>
                  </div>

                  <div className="accordion-item">
                    <h2 className="accordion-header" id="flush-headingEight">
                      <button
                        className="accordion-button collapsed"
                        type="button"
                        data-bs-toggle="collapse"
                        data-bs-target="#flush-collapseEight"
                        aria-expanded="false"
                        aria-controls="flush-collapseEight"
                      >
                        Are digital banking and online transaction disputes
                        covered under this law?
                      </button>
                    </h2>
                    <div
                      id="flush-collapseEight"
                      className="accordion-collapse collapse"
                      aria-labelledby="flush-headingEight"
                      data-bs-parent="#accordionFlushExample"
                    >
                      <div className="accordion-body">
                        Yes. Issues related to online banking, unauthorized
                        digital transactions, payment failures, and data misuse
                        are also governed by banking and finance laws.
                      </div>
                    </div>
                  </div>

                  <div className="accordion-item">
                    <h2 className="accordion-header" id="flush-headingNine">
                      <button
                        className="accordion-button collapsed"
                        type="button"
                        data-bs-toggle="collapse"
                        data-bs-target="#flush-collapseNine"
                        aria-expanded="false"
                        aria-controls="flush-collapseNine"
                      >
                        Is legal assistance necessary for banking and finance
                        matters?
                      </button>
                    </h2>
                    <div
                      id="flush-collapseNine"
                      className="accordion-collapse collapse"
                      aria-labelledby="flush-headingNine"
                      data-bs-parent="#accordionFlushExample"
                    >
                      <div className="accordion-body">
                        While minor issues may be resolved through internal
                        grievance systems, legal assistance is beneficial for
                        complex disputes, large financial exposure, or
                        enforcement actions.
                      </div>
                    </div>
                  </div>

                  <div className="accordion-item">
                    <h2 className="accordion-header" id="flush-headingTen">
                      <button
                        className="accordion-button collapsed"
                        type="button"
                        data-bs-toggle="collapse"
                        data-bs-target="#flush-collapseTen"
                        aria-expanded="false"
                        aria-controls="flush-collapseTen"
                      >
                        How can a lawyer help in banking and finance cases?
                      </button>
                    </h2>
                    <div
                      id="flush-collapseTen"
                      className="accordion-collapse collapse"
                      aria-labelledby="flush-headingTen"
                      data-bs-parent="#accordionFlushExample"
                    >
                      <div className="accordion-body">
                        A lawyer can assist by:
                        <br />
                        <ul className="list-disc">
                          <li>Reviewing loan and finance documents</li>
                          <li>Advising on rights and liabilities</li>
                          <li>
                            Representing clients before authorities or courts
                          </li>
                          <li>Negotiating settlements and resolutions</li>
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="col-md-4">
                <div className="contact-info p-4">
                  <div className="information ps-4 mt-3">
                    <h4>Contact Information</h4>
                    <p>
                      <i className="fa-solid fa-phone"></i> Phone: +91
                      7899469002
                    </p>
                    <p>
                      <i className="fa-solid fa-envelope"></i> Email:
                      sarada.law.chamber@gmail.com
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* geo location section */}
      <section className="geo-location m-0">
        <div className="container-fluid p-0">
          <AddressMap />
        </div>
      </section>
    </div>
  );
};

export default BankingArea;
