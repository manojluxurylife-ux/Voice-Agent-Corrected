export interface CasePreset {
  id: string;
  name: string;
  category: string;
  badge: string;
  facts: string;
  model: string;
  description: string;
}

export const CASE_PRESETS: CasePreset[] = [
  {
    id: "mact",
    name: "MACT Claim Petition",
    category: "Accident / Insurance",
    badge: "Motor Accident",
    facts: `Claimant: Rajesh N., age 34, software engineer residing at Ernakulam.
Accident Details: On April 12, 2026, at 08:30 AM near Bypass Junction, Ernakulam, a speeding container truck (KL-04-XY-9876) driven in a rash and negligent manner by Respondent 1 hit the claimant's motorcycle (KL-07-CD-1234) from behind.
Injuries: Severe compound fracture of right tibia-fibula, extensive lacerations, and 25% permanent physical disability as certified by the Government Medical Board.
Income: Rs. 75,000/- per month as software team lead (IT returns attached).
Respondents: 1. Mohan (Driver), 2. Safe Logistics Ltd. (Owner), 3. National Insurance Co. Ltd. (Insurer, Policy Ref: 98172635/A).
Jurisdiction: Motor Accidents Claims Tribunal, Ernakulam.
Compensation Claimed: Rs. 35,00,000/- under heads of loss of earning capacity, pain and suffering, medical expenses, loss of amenities, and bystander expense.`,
    model: `BEFORE THE MOTOR ACCIDENTS CLAIMS TRIBUNAL, ERNAKULAM
O.P. (M.V.) No. ___________ of 2026

Rajesh N., S/o Narayanan, aged 34 years, Software Engineer, Residing at Block-C, Skyline Apartments, Ernakulam.
... [Claimant]
Vs.
1. Mohan, S/o Vasu (Driver)
2. Safe Logistics Ltd., Rep. by Managing Director (Owner)
3. National Insurance Co. Ltd. (Insurer)
... [Respondents]

CLAIM PETITION FILED UNDER SECTION 166 OF THE MOTOR VEHICLES ACT, 1988

The claimant begs to submit as follows:
1. Particulars of the accident, vehicles, and parties...
2. The accident occurred purely due to the rash and negligent driving of the first respondent's vehicle...
3. Details of injuries, hospitalization, medical bills, permanent disability calculation...
4. Calculation of loss of future income using multipliers (Sarla Verma / Pranay Sethi guidelines)...
5. Prayer for an award of Rs. 35,00,000/- with reasonable interest.`,
    description: "Multi-head calculation under MV Act Sec 166 for collision injuries & permanent disability."
  },
  {
    id: "criminal-bail",
    name: "Anticipatory Bail Application",
    category: "Criminal Law",
    badge: "Bail / CrPC Sec 438",
    facts: `Petitioner: Sharon Thomas, Aluva, Ernakulam.
Crime Details: Crime No. 432 of 2026 of Aluva Police Station, registered under Sections 406 (Criminal breach of trust) and 420 (Cheating/Dishonest inducement) read with Section 34 of IPC (or equivalent Sections under BNS).
Allegation: Complainant (a trade vendor) alleges petitioner received Rs. 5,00,000/- advance for electrical materials supply but failed to deliver goods or refund money, committing breach of trust.
Defense arguments: The issue is purely commercial and civil in nature, stemming from export-import logistics delays. Absolutely no dishonest intent or mens rea existed at the inception. The billing accounts verify payments to suppliers. Petitioner has no criminal antecedents, is fully willing to participate in the investigation, and is not a flight risk.
Relief Sought: Anticipatory bail in the event of arrest.`,
    model: `IN THE SESSIONS COURT OF ERNAKULAM
Crl. M.C. No. ___________ of 2026

Sharon Thomas, S/o Thomas, aged 41 years, Residing at Aluva, Ernakulam.
... [Petitioner / Accused No. 1]
Vs.
State of Kerala, represented by the Public Prosecutor, Sessions Court, Ernakulam.
... [Respondent / Complainant]

APPLICATION FOR ANTICIPATORY BAIL UNDER SECTION 438 OF THE CODE OF CRIMINAL PROCEDURE, 1973 (OR SEC 482 OF BNSS, 2023)

May it please your Honor:
1. The Petitioner has been falsely implicated in Crime No. 432/2026 of Aluva Police Station...
2. The transaction is fundamentally contractual and commercial. No criminal color should be given to what is a civil breach...
3. There is no element of cheating at inception, which is essential to sustain Sec 420. Adverting to Supreme Court ruling in 'Sushila Aggarwal v. State (NCT of Delhi)'...
4. The petitioner has deep roots in community, ready to cooperate with investigate officers, and will not tamper with any witness...
5. Prayer to direct the Station House Officer to release the petitioner on bail in the event of arrest.`,
    description: "Defense for commercial dispute falsely colored as cheating; absolute lack of initial mens rea."
  },
  {
    id: "criminal-quash",
    name: "Criminal Quashing Petition",
    category: "Criminal / High Court",
    badge: "Quash Sec 482 / BNSS 528",
    facts: `Petitioners: Anand Kumar & Saritha K.
Case Reference: C.C. No. 1024 of 2026 pending before JFCM-I, Aluva, arising out of Crime No. 112/2026 of Aluva Police Station under Section 498A (Matrimonial cruelty) read with Section 34 IPC.
Joint Settlement: The petitioners (husband & mother-in-law) and the 2nd Respondent (wife / de-facto complainant) have fully settled all disputes and differences through a registered FAMILY MEDIATION AGREEMENT.
Agreement Terms: Mutual permanent divorce has been filed, maintenance claims have been settled, and the wife has signed a joint affidavit stating she has no further grievances and possesses no objection to quashing the criminal proceedings.
Relief claimed: Quashing of FIR, Chargesheet, and all subsequent criminal trial proceedings in CC No. 1024/2026 under Sec 482 CrPC.`,
    model: `BEFORE THE HON'BLE HIGH COURT OF KERALA AT ERNAKULAM
Crl. M.C. No. ___________ of 2026

1. Anand Kumar, S/o Ramachandran, aged 32 years, Aluva.
2. Saritha K., W/o Ramachandran, aged 58 years, Aluva.
... [Petitioners]
Vs.
1. State of Kerala, represented by the Public Prosecutor.
2. Saritha S., D/o Sadasivan, aged 29 years, Ernakulam.
... [Respondents]

PETITION FILED UNDER SECTION 482 OF THE CODE OF CRIMINAL PROCEDURE, 1973

The Petitioners respectfully state as follows:
1. The petitioners are accused in C.C. No. 1024/2026 of JFCM-I, Aluva...
2. The dispute arose purely from matrimonial discard. With the intervention of family elders, the parties have resolved all issues...
3. A joint affidavit sworn by Respondent 2 is annexed, confirming settlement. Continuing prosecution is an exercise in futility...
4. Adverting to the Supreme Court rulings 'Gian Singh v. State of Punjab' and 'Narinder Singh v. State of Punjab' permitting quashing of settled matrimonial offences...
5. Prayer to quash all proceedings.`,
    description: "Quashing of CC 498A proceedings supported by joint affidavit of out-of-court amicable settlement."
  },
  {
    id: "civil-injunction",
    name: "Permanent Injunction Plaint",
    category: "Civil Litigation",
    badge: "CPC Order 39 Rules 1-2",
    facts: `Plaintiff: Sreedharan K., age 62, Aluva.
Defendant: Gopalakrishnan, southern boundary neighbor.
Property Status: 10 Cents of registered residential garden land in Survey No. 412/3 of Aluva Village, belonging absolutely to Plaintiff via Registered Sale Deed No. 1045/2012. Plaint schedule land has clear boundaries demarcated by surveyed boundary stones since 2012.
Violation: Defendant is attempting to construct a concrete compound wall encroaching two feet beyond the registered boundary line into the southern side of the Plaintiff's property. Defendant has ignored oral protests and registered surveyor records.
Relief: Permanent prohibitory injunction restraining trespass and fence construction, and ad-interim temporary injunction under CPC Order 39 Rules 1 & 2.`,
    model: `IN THE COURT OF THE MUNSIFF OF ALUVA
O.S. No. ___________ of 2026

Sreedharan K., S/o Krishnan, aged 62 years, Aluva Village, Ernakulam.
... [Plaintiff]
Vs.
Gopalakrishnan, S/o Sivaraman, aged 55 years, Aluva Village, Ernakulam.
... [Defendant]

PLAINT FILED UNDER ORDER VII RULE 1 & 2 OF THE CODE OF CIVIL PROCEDURE, 1908

The Plaintiff respectfully submits:
1. The Plaintiff is the absolute owner and in continuous possession of Plaint Schedule property...
2. The southern boundary of Plaintiff's property is well demarcated. Defendant owns the adjacent plot...
3. On June 1, 2026, Defendant illegally started laying concrete footings encroaching 2 feet into the Plaintiff's layout...
4. Balance of convenience lies in Plaintiff's favor; irreparable injury would occur if unauthorized permanent masonry work is finished...
5. Prayer for permanent and temporary injunctions.`,
    description: "For boundary encroachment and trespass; establishes prima facie case, balance of convenience, and irreparable loss."
  },
  {
    id: "writ-mandamus",
    name: "Writ of Mandamus (Public Nuisance)",
    category: "Constitutional Law",
    badge: "Article 226",
    facts: `Petitioner: Resident Welfare Association, Aluva, represented by its General Secretary, Joy Mathew.
Respondents: 1. Municipal Corporation of Aluva, 2. The District Collector, Ernakulam, 3. State of Kerala, represented by Chief Secretary.
Public Interest Grievance: Rapid, unauthorized dumping of highly toxic municipal solid plastic waste and industrial chemical refuse directly along the Aluva river banks water-basin.
Failure of Duty: Municipal Corporation has failed in its statutory duty under Solid Waste Management Rules 2016 and the Municipalities Act to treat or segregate trash safely.
Written Representations: Written complaints submitted by the Association on February 10, 2026, and April 5, 2026, details severe health risks but received no response or action from authorities.
Relief Claimed: Writ of Mandamus or other appropriate direction to direct respondents to immediately clear dumping sites and stop all municipal waste unloading.`,
    model: `BEFORE THE HON'BLE HIGH COURT OF KERALA AT ERNAKULAM
W.P. (C) No. ___________ of 2026

Residents Welfare Association (RWA), Aluva, Ernakulam, Rep. by Secretary Joy Mathew, aged 52.
... [Petitioner]
Vs.
1. Municipal Corporation of Aluva, Rep. by Secretary.
2. The District Collector, Collectorate, Ernakulam.
3. State of Kerala, Rep. by Chief Secretary, Trivandrum.
... [Respondents]

MEMORANDUM OF WRIT PETITION FILED UNDER ARTICLE 226 OF THE CONSTITUTION OF INDIA

The Petitioner humbly begs to state:
1. The Petitioner is a registered association advocating public interest in hygiene and life standards...
2. Respondents have completely abdicated their statutory municipal obligations...
3. Inaction of respondents violates the fundamental 'Right to Clean Environment' enshrined under Article 21...
4. Multiple statutory representations were submitted but yielded total administrative silence...
5. Prayer to issue a Writ of Mandamus or any other mandate directing immediate cessation of dumping and remediation of environment.`,
    description: "Civic-constitutional petition for municipal failure; Article 21 Right to Life and Clean Environment."
  }
];
