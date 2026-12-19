/* All site content, taken from southernstar.co.ke. Edit here and the page updates. */
const SITE={
 origin:'https://southernstar.co.ke/',phone:'0705 825 601',tel:'+254705825601',paybill:'512700',
 info:'info@southernstar.co.ke',complaints:'complaints@southernstar.co.ke',
 head:'MT Building, Chuka Town, next to Tharaka Nithi County Offices',
 logo:'https://southernstar.co.ke/wp-content/uploads/2023/10/Southern-Star-Sacco-Society-Logo.svg',
 portal:'https://memberportal.southernstar.co.ke/Account/Login',register:'https://register.southernstar.co.ke/',
 mission:'To provide affordable, convenient and efficient financial services that exceed our members and stakeholders expectations.',
 vision:'To be an exceptional financial services provider.',
 values:['Integrity & Accountability','Reliability','Relevance','Innovation','Teamwork','Confidentiality'],
 legal:[['Legal','legal'],['Complaints Desk','complaints'],['Privacy Policy','privacy-policy'],['Cookie Policy','cookie-policy'],['Terms & Conditions','terms-conditions']]
};
const SAVINGS=[
 {id:'supersave',g:'save',name:'Supersave Deposits',tag:'Catch your dreams',url:'supersave-deposits',
  f:['Earns interest annually','Get loans up to 4 times your deposits','Free internal standing order','Self-guaranteed borrowing of up to 80% of your savings at 12% p.a. only','Use Paybill number 512700 to boost deposits'],
  r:['An account with the Sacco','Be a full member with KES 10,000 in share capital','Minimum monthly contributions of KES 200']},
 {id:'fixed',g:'save',name:'Fixed Deposit Account',tag:'Let your golden eggs hatch the golden chicks',url:'fixed-deposit-account',
  f:['Flexible terms of 3, 6, 9 or 12 months','Negotiable interest rates','Can be used to secure loans'],r:['An account with the Sacco','Be a full member with KES 10,000 in share capital']},
 {id:'juniors',g:'save',name:'Smart Juniors Account',tag:'The account that grows with your junior',url:'smart-juniors-account',
  f:['Free to open','Minimum operating balance KES 1,000','Home bank availed on attaining the minimum balance','Annual fun day that helps your junior build valuable future networks','Free internal standing order','Attractive interest rate of 3% per annum','Easy to save through home bank, Paybill 512700, standing order and mobile sales agents'],
  r:['Original ID card or passport of parent','Copy of birth certificate of the child','Copy of KRA PIN of parent']},
 {id:'school',g:'save',name:'School Fees Account',tag:'Tailor made for your scholars’ needs',url:'school-fees-account',
  f:['Tailor made for your scholars’ needs','Free school fees cheque quarterly','Free internal standing order','Easy to save through home bank, Paybill 512700, standing order and mobile sales agents'],r:['Original ID card or passport','Copy of KRA PIN']},
 {id:'christmas',g:'save',name:'Christmas Account',tag:'Plan, save & live it',url:'christmas-savings-account',
  f:['Withdraw between 1 and 31 December every year','Minimum operating balance KES 200','Groups and individuals can open the account','Free internal standing order','No monthly maintenance fee'],r:['Original ID card or passport','Copy of KRA PIN']},
 {id:'matigari',g:'trans',name:'Matigari Account',tag:'Save time, create wealth (also listed as Ordinary Savings)',url:'matigari-account',
  f:['No minimum balance','Access through M-Sacco, ATM, Southern Star App, Paybill 512700 and website','Deposits collected from your workplace by mobile sales agents'],r:['Original ID card or passport','Copy of KRA PIN','Business or company registration certificate']},
 {id:'bizacc',g:'trans',name:'Business Account',tag:'An account suited for a growing business',url:'sacco-business-account',
  f:['No limitations on withdrawal','Easy to maintain','Sacco personal cheque book available'],
  r:['Original ID cards of the directors (owners)','Copy of KRA PIN of the business and owner','Registered businesses: registration certificate','Companies: Memorandum and Articles of Association, CR 12, registration certificate and directors’ resolutions']}];
const LOANS=[
 {id:'agri',g:'loan',name:'Agricultural Loans',tag:'“Boresha Kilimo”',url:'agricultural-loans',desc:'Are you into farming tea, coffee, dairy and more? Our agricultural loans support farmers who make farming their business, to grow and improve their operations.',amt:1,
  f:['Loan term based on type and purpose, up to a maximum of 3 years','Proof of produce: your agricultural income flows through your savings account','A duly completed loan application form','Maximum loan is 4 times a member’s deposits','Signed recovery-at-source standing instructions, verified and countersigned by the produce handler (factory, society, self-help group, marketer etc.)','Security: member deposits, guarantors, other collateral such as chattels, logbooks, title deeds, insured livestock']},
 {id:'biz',g:'loan',name:'Business Loans',tag:'“Thinking Growth”',url:'business-loans',desc:'Easy, convenient and affordable financing to propel your business forward.',amt:1,
  f:['Loan size: up to 4 times your Super Save deposits','A duly completed loan form','Proof of business cash flows through your transactional account','Term: 3 years','Security: member deposits, guarantors, other collateral such as chattels, logbooks, title deeds']},
 {id:'dev',g:'loan',name:'Development Loans',tag:'“True to your dreams”',url:'development-loans',desc:'For purchase and/or development of assets: a home, car, truck, bus, commercial property and more.',amt:1,
  f:['Loan size: up to 4 times your deposits','A duly completed loan form','Proof of cash flows through your transactional account','Term: up to 5 years','Security: member deposits, guarantors, other collateral such as chattels, logbooks, title deeds']},
 {id:'group',g:'loan',name:'Group Loans',tag:'“Umoja Ni Nguvu”',url:'group-loans',desc:'Empower your community or organization with collective financing that builds shared success and financial resilience.',amt:1,
  f:['Group members must have saved for 6 weeks','Repayment term up to 24 months','Up to 5 times your savings','Security: chattels and group guarantee against savings']},
 {id:'adv',g:'loan',name:'Advances',tag:'When you can’t avoid it!',url:'advances',desc:'Address your emergencies quick and fast.',amt:1,
  f:['Salary advance','Milk advance','Tea advance','Coffee picking advance for members and societies','Pensions','Dividends advance']}];
const INS={covers:['Personal accident insurance','Motor vehicle insurance','Livestock insurance','Premises insurance'],
 sha:['Loan purpose: premium payment to insurance companies','Eligibility: individuals, companies and institutions','Loan amount: maximum KES 1,000,000','Term: 10 months only','Security: policy document, tripartite agreement signed by the insured, the insurer and the Sacco, and Super Save deposits'],
 partners:['CIC Insurance','Old Mutual Insurance','Britam Insurance','Directline Assurance','Jubilee Insurance','Madison Insurance','Kenya Orient Insurance','Heritage Insurance','Pacis Insurance','ICEA Lion'],
 plans:['Motor Insurance','Property Cover','Livestock Insurance','Travel Insurance','Fire Insurance','Crop Insurance','Marine Insurance','Theft Insurance','Aviation Insurance','Money Insurance','Education Insurance Plan','Investment Insurance Plan','Medical Insurance','Pension Cover','Personal Accident Insurance']};
const PAY=['Go to the M-Pesa menu','Choose Lipa na M-Pesa','Choose Pay Bill','Enter Southern Star Sacco business number 512700','Enter your Southern Star Sacco account number','Enter the amount you want to deposit','Input your M-Pesa PIN','Confirm and wait for the SMS confirmation'];
const BRANCHES=[
 ['Head Office Branch','MT Building, Chuka Town, next to Tharaka Nithi County Offices','0705 825 601','https://maps.app.goo.gl/KtxoYTQ2PUcEfxvW9'],
 ['Chuka Town Branch','Opposite Farmline Stores','020 231 39 92','https://maps.app.goo.gl/oSmayU1UUcW5MtPD9'],
 ['Meru Branch','Meru Town','0119 037 233','https://maps.app.goo.gl/VPiJBTauJRg2g2Cs9'],
 ['Marimanti Branch','Opposite Marimanti Stage, off Gatunga Road','0768 614 569','https://maps.app.goo.gl/NuXHqqGteekXRZDB8'],
 ['Kitengela Branch','Milele Centre, behind Nomads Hotel','0774 933 123','https://maps.app.goo.gl/VAswvKLKTAN9DxnT7'],
 ['Githurai Branch','Next to Riflo Stage, along Thika Superhighway Exit 9','020 264 13 40','https://maps.app.goo.gl/Mqx3Q6QYiEv6Xiuo6'],
 ['Chogoria Branch','Opposite Chogoria Hospital','0772 723 005','https://maps.app.goo.gl/KrZyKCvbPmcwaKTi8'],
 ['Mwangarimwe Branch','Next to Muthambi Sub County Headquarters','020 231 39 91','https://maps.app.goo.gl/EP1FjHHgis4pbW4D9'],
 ['Kianjagi Branch','Next to the County Offices','0772 631 308','https://maps.app.goo.gl/NziE1gvJC34WjDCA8'],
 ['Kibugua Branch','Kibugua Shopping Centre','010 231 39 90','https://maps.app.goo.gl/EixBvFY3NZ62ksfS8'],
 ['Kiangua Branch','Kiangua Shopping Centre','0778 606 120','https://maps.app.goo.gl/YwL3rZPDLyL4BjJJA'],
 ['Kamakis Branch','Capital One Plaza, 1st floor, Eastern Bypass','0770 416 660','https://maps.app.goo.gl/FoHdFxk8HE14c4M57']];
const D='https://southernstar.co.ke/?jet_download=';
const DOWNLOADS=[['Account opening',[['Corporate Account Form','0893f9db638b766457797b77b5e405abfb52c84f'],['Account Opening Form (Individual)','1baee7b31f00c8ccebcca79a608d5bd2c2d0ee80']]],
 ['Loan forms',[['FOSA Loan Application Form','98c305b724e768f2e259c09ceb2e2b8f3e0e3c38'],['Business Loan Application and Agreement Form','bcc681ba611f0708ea1e66c54e98d144f5c1b013'],['Personal Loan Application Form','b419069e8696900ecca2c3bfa2ae1d14b4b1658a']]],
 ['ATM request / M-Sacco application',[['M-Sacco Form','7d2c0bf5b01149959f6b549d7ec0bb1685584b98']]]];
const COMPLAINT_PDF='https://southernstar.co.ke/wp-content/uploads/2024/11/CUSTOMER-COMPLAINT-FORM.pdf';
