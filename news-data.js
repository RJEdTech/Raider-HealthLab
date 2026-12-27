/* Raider Labs: In the News (data for news.html).
   Newest week first. To add a week: put its stories at the TOP of the array.
   Each story: id, week (YYYY-MM-DD, the Sunday it was added), date (event date),
   title, summary, numbers[] (each with its source link and date), concept{title,html},
   hook{prompt, parts[{label, answer, tol, unit, signHint?}], worked}, hides, evidence,
   investigate, related[{href, label}].
   Rules: every number has a source and date; label company-reported figures;
   name agencies and programs, never parties; no em dashes. */
window.RAIDER_NEWS = [
 {
  "id": "us-life-expectancy-record-2025",
  "week": "2026-12-27",
  "date": "2026-12-17",
  "title": "US life expectancy reaches a record 79.3 years, as overdose deaths drop about 13%",
  "summary": "The CDC's final 2025 numbers show Americans' life expectancy at an all-time high. Death rates fell for nearly every age group, and drug overdose deaths fell by about 10,000.",
  "numbers": [
   "Life expectancy at birth in the US was 79.3 years in 2025, up 0.3 year from 79.0 in 2024, a record: 81.8 for females and 76.8 for males (<a href=\"https://www.cdc.gov/nchs/products/databriefs/db581.htm\" target=\"_blank\" rel=\"noopener\">CDC NCHS Data Brief 581, Dec 17, 2026</a>).",
   "The age-adjusted death rate fell 4.5%, from 722.1 to 689.7 deaths per 100,000 people (<a href=\"https://www.cdc.gov/nchs/products/databriefs/db581.htm\" target=\"_blank\" rel=\"noopener\">CDC NCHS Data Brief 581, Dec 17, 2026</a>).",
   "Total deaths still rose slightly: 3,096,843 in 2025, 24,177 more than the 3,072,666 in 2024 (<a href=\"https://www.cdc.gov/nchs/products/databriefs/db581.htm\" target=\"_blank\" rel=\"noopener\">CDC NCHS Data Brief 581, Dec 17, 2026</a>).",
   "Death rates fell for every age group 1 year and older except ages 5 to 14 (no significant change). The unintentional injury death rate fell 8.4% (53.3 to 48.8); influenza and pneumonia rose 10.7% (11.2 to 12.4) and returned to the top 10 causes (<a href=\"https://www.cdc.gov/nchs/products/databriefs/db581.htm\" target=\"_blank\" rel=\"noopener\">CDC NCHS Data Brief 581, Dec 17, 2026</a>).",
   "Infant mortality fell 2.6%, from 552.5 to 538.0 infant deaths per 100,000 live births; 19,431 infants died, 619 fewer than in 2024 (<a href=\"https://www.cdc.gov/nchs/products/databriefs/db581.htm\" target=\"_blank\" rel=\"noopener\">CDC NCHS Data Brief 581, Dec 17, 2026</a>).",
   "Drug overdose deaths fell from 79,384 (2024) to 69,391 (2025); the age-adjusted rate fell from 23.1 to 20.1 per 100,000. Deaths involving synthetic opioids such as fentanyl fell from 47,735 to 37,713 (<a href=\"https://www.psychiatrictimes.com/view/us-drug-overdose-death-rate-fell-13-in-2025-according-to-cdc-data\" target=\"_blank\" rel=\"noopener\">Psychiatric Times, reporting CDC NCHS Data Brief 580, Dec 21, 2026</a>).",
   "Not every group improved: the death rate for American Indian and Alaska Native females rose 4.5% (<a href=\"https://www.cdc.gov/nchs/products/databriefs/db581.htm\" target=\"_blank\" rel=\"noopener\">CDC NCHS Data Brief 581, Dec 17, 2026</a>)."
  ],
  "concept": {
   "title": "Why saving young lives moves life expectancy the most",
   "html": "Life expectancy at birth is built from a <b>life table</b>: take this year's death rate at every age and follow an imaginary group of babies through them. Every death prevented adds the years that person would have gone on to live. That is why fewer deaths from <b>overdoses and injuries</b>, which mostly strike people in their 20s to 40s, lift life expectancy more per life saved than the same number of deaths prevented at age 90. It is also why health officials pay close attention to <b>infant mortality</b>: a death in the first year removes almost a whole lifetime from the average."
  },
  "hook": {
   "prompt": "Use the CDC numbers above.",
   "parts": [
    {
     "label": "(a) Infant mortality was 538.0 per 100,000 live births. What is that per 1,000 live births? Two decimals.",
     "answer": 5.38,
     "tol": 0.01,
     "unit": "per 1,000"
    },
    {
     "label": "(b) How many fewer overdose deaths were there in 2025 than in 2024?",
     "answer": 9993,
     "tol": 1,
     "unit": "deaths"
    },
    {
     "label": "(c) By what percent did the synthetic-opioid overdose death rate fall (14.3 to 11.3 per 100,000)? One decimal.",
     "answer": 21.0,
     "tol": 0.1,
     "unit": "%"
    }
   ],
   "worked": "(a) 538.0 &divide; 100 = <b>5.38 per 1,000</b>: about 1 baby in 186. (b) 79,384 &minus; 69,391 = <b>9,993</b> fewer deaths. (c) (14.3 &minus; 11.3) &divide; 14.3 = 0.2098 = <b>21.0%</b>. Most of the overdose drop came from fewer deaths involving fentanyl-type drugs."
  },
  "hides": "Life expectancy here is a <b>period</b> measure: it applies 2025's death rates to an imaginary baby for its whole life. It is not a prediction for anyone born in 2025. The national average hides big gaps by group and place (one group's death rate rose). Total deaths went <i>up</i> even as the rate fell, because the population is larger and older. Overdose deaths are still about 69,000 a year, and categories overlap because one death can involve several drugs.",
  "evidence": "Strong: final death-certificate data from the CDC's National Center for Health Statistics. The mortality data brief was read directly on the CDC site. The overdose figures come from NCHS Data Brief 580 as reported by a medical news site; that CDC page itself would not open in this run.",
  "investigate": "Open the CDC's <a href=\"https://www.cdc.gov/nchs/products/databriefs/db581.htm\" target=\"_blank\" rel=\"noopener\">Mortality in the United States, 2025</a> brief. Find one age group whose death rate barely changed and one that fell a lot. Which causes of death could explain the difference?",
  "related": [
   {
    "href": "index.html#checkclaim",
    "label": "Check the claim: how good is the evidence?"
   }
  ]
 },
 {
  "id": "risto-cel-sickle-cell-beacon-2026",
  "week": "2026-12-20",
  "date": "2026-12-12",
  "title": "Base-edited stem cells: no severe sickle cell pain crises reported after treatment in 49 young patients",
  "summary": "At the American Society of Hematology meeting, researchers reported that risto-cel, an experimental therapy that edits one letter of DNA in a patient's own blood stem cells, switched fetal hemoglobin back on. No severe pain crises were reported after the edited cells took hold, though follow-up is short and one patient died from the chemotherapy used before treatment.",
  "numbers": [
   "49 patients at 18 US centers in the phase 1/2 BEACON trial: 10 adolescents (ages 12 to 17) and 39 young adults (18 to 35); open-label, single group, no comparison group (<a href=\"https://www.hcplive.com/view/no-severe-vocs-after-risto-cel-base-editing-in-sickle-cell-disease-beacon\" target=\"_blank\" rel=\"noopener\">HCPLive, Dec 12, 2026</a>; <a href=\"https://www.news-medical.net/news/20261212/Experimental-gene-therapy-prevents-severe-pain-episodes-in-sickle-cell-disease.aspx\" target=\"_blank\" rel=\"noopener\">ASH release via News-Medical, Dec 12, 2026</a>).",
   "To enroll, each patient had at least 4 severe pain crises (vaso-occlusive crises) in the 2 years before (<a href=\"https://www.hcplive.com/view/no-severe-vocs-after-risto-cel-base-editing-in-sickle-cell-disease-beacon\" target=\"_blank\" rel=\"noopener\">HCPLive, Dec 12, 2026</a>).",
   "No severe pain crises were reported after the new cells took hold, as of the data cutoff; follow-up was up to 25.5 months, with medians of 8.8 months for adolescents and 15.7 months for adults (<a href=\"https://www.hcplive.com/view/no-severe-vocs-after-risto-cel-base-editing-in-sickle-cell-disease-beacon\" target=\"_blank\" rel=\"noopener\">HCPLive, Dec 12, 2026</a>; <a href=\"https://www.news-medical.net/news/20261212/Experimental-gene-therapy-prevents-severe-pain-episodes-in-sickle-cell-disease.aspx\" target=\"_blank\" rel=\"noopener\">ASH release via News-Medical, Dec 12, 2026</a>).",
   "Fetal hemoglobin made up an average of 63.5% of the patients' hemoglobin (HbF out of HbF plus HbS) at month 6, and 99.2% of red cells carried it (<a href=\"https://www.hcplive.com/view/no-severe-vocs-after-risto-cel-base-editing-in-sickle-cell-disease-beacon\" target=\"_blank\" rel=\"noopener\">HCPLive, Dec 12, 2026</a>, citing the ASH abstract).",
   "One patient died of complications from busulfan, the chemotherapy used to clear room in the bone marrow before the edited cells are given (<a href=\"https://www.hcplive.com/view/no-severe-vocs-after-risto-cel-base-editing-in-sickle-cell-disease-beacon\" target=\"_blank\" rel=\"noopener\">HCPLive, Dec 12, 2026</a>; <a href=\"https://www.news-medical.net/news/20261212/Experimental-gene-therapy-prevents-severe-pain-episodes-in-sickle-cell-disease.aspx\" target=\"_blank\" rel=\"noopener\">ASH release via News-Medical, Dec 12, 2026</a>).",
   "An earlier analysis of 31 patients was published in the <i>New England Journal of Medicine</i> in April 2026; the 49-patient results are a conference presentation, not yet a journal paper (<a href=\"https://www.hcplive.com/view/no-severe-vocs-after-risto-cel-base-editing-in-sickle-cell-disease-beacon\" target=\"_blank\" rel=\"noopener\">HCPLive, Dec 12, 2026</a>).",
   "Beam funded the study and planned to ask the FDA for approval by the end of 2026 (company plan, <a href=\"https://medcitynews.com/2026/12/beam-therapeutics-sickle-cell-disease-risto-cel-base-editing-stem-cell-scd-ash/\" target=\"_blank\" rel=\"noopener\">MedCity News, Dec 13, 2026</a>). The therapy is not approved anywhere."
  ],
  "concept": {
   "title": "Switching a baby's hemoglobin back on",
   "html": "Hemoglobin carries oxygen in red blood cells. In sickle cell disease, a one-letter change in the adult hemoglobin gene makes <b>HbS</b>, which sticks together into stiff rods when it gives up oxygen. Cells bend into sickles, block small blood vessels and cause sudden, severe pain (a <b>vaso-occlusive crisis</b>). Before birth, everyone makes <b>fetal hemoglobin (HbF)</b>, which does not form rods, and the body switches it off after birth. This therapy edits a patient's own blood stem cells so the off switch no longer works. The more of a cell's hemoglobin is HbF, the less HbS there is to form rods."
  },
  "hook": {
   "prompt": "Use the trial figures from the coverage.",
   "parts": [
    {
     "label": "(a) What percent of the 49 patients were young adults?",
     "answer": 79.6,
     "tol": 0.2,
     "unit": "%"
    },
    {
     "label": "(b) Each patient had at least 4 severe pain crises in the 2 years before enrolling. At least how many crises did the 49 patients have in total in those 2 years?",
     "answer": 196,
     "tol": 0,
     "unit": "crises"
    },
    {
     "label": "(c) If HbF is 63.5% of HbF plus HbS, what percent is HbS?",
     "answer": 36.5,
     "tol": 0.1,
     "unit": "%"
    }
   ],
   "worked": "(a) 39 &divide; 49 = 0.796, so <b>79.6%</b>. (b) 49 &times; 4 = <b>196</b> crises at minimum (most had more). (c) 100 &minus; 63.5 = <b>36.5%</b> HbS. That is lower than in many people with sickle cell <i>trait</i>, who carry one normal gene and rarely have crises, which is why researchers compare the result to trait."
  },
  "hides": "\"No severe crises\" is reported for the group as of a data cutoff, with median follow-up under 16 months; sickle cell is lifelong, so durability is not known. There is no comparison group. Patients who had already had a stroke were excluded. The treatment needs strong chemotherapy, which can cause infections and infertility and, in this trial, one death. Cost and access, especially in sub-Saharan Africa and India where most patients live, are open questions.",
  "evidence": "Early to moderate: interim results from a company-funded, single-group phase 1/2 trial, presented at the American Society of Hematology meeting (Dec 12, 2026) and read through medical news and the ASH release; the abstract and an earlier NEJM paper (31 patients) were not opened. Sources differ on the data cutoff (May 20 vs Aug 4, 2026) and the median follow-up.",
  "investigate": "Search <a href=\"https://clinicaltrials.gov/study/NCT05456880\" target=\"_blank\" rel=\"noopener\">ClinicalTrials.gov for NCT05456880</a>. What is the primary outcome, how long are patients followed, and is there a comparison group?",
  "related": [
   {
    "href": "index.html#checkclaim",
    "label": "Check the claim: how good is the evidence?"
   }
  ]
 },
 {
  "id": "who-year-end-big-catch-up-2026",
  "week": "2026-12-20",
  "date": "2026-12-16",
  "title": "WHO year-end: 21 million children caught up on missed vaccines, and the malaria vaccine prevented about 1 in 8 child deaths",
  "summary": "At his year-end briefing, WHO's Director-General reported that a three-year catch-up campaign reached an estimated 21 million children who had missed vaccines, and that the first malaria vaccine prevented an estimated one in eight deaths among eligible children in three African countries. He also reported attacks on health care and an Ebola outbreak.",
  "numbers": [
   "WHO's Big Catch-Up campaign delivered nearly 160 million vaccine doses to an estimated 21 million children in 36 countries, from 2023 to March 2026 (WHO Director-General's year-end briefing, Dec 16, 2026, <a href=\"https://www.thestar.com.my/news/world/2026/12/17/who-reports-strong-2026-health-gains-despite-persistent-crises\" target=\"_blank\" rel=\"noopener\">Xinhua via The Star, Dec 17, 2026</a>).",
   "The RTS,S malaria vaccine prevented an estimated one in eight deaths among eligible children in Ghana, Kenya and Malawi over four years (<a href=\"https://www.thestar.com.my/news/world/2026/12/17/who-reports-strong-2026-health-gains-despite-persistent-crises\" target=\"_blank\" rel=\"noopener\">Xinhua via The Star, Dec 17, 2026</a>).",
   "190,000 people in nine African countries have begun receiving lenacapavir, a twice-yearly HIV prevention injection (<a href=\"https://www.thestar.com.my/news/world/2026/12/17/who-reports-strong-2026-health-gains-despite-persistent-crises\" target=\"_blank\" rel=\"noopener\">Xinhua via The Star, Dec 17, 2026</a>).",
   "Global life expectancy reached 73.3 years in 2023 and has almost fully recovered to its pre-pandemic level (<a href=\"https://www.thestar.com.my/news/world/2026/12/17/who-reports-strong-2026-health-gains-despite-persistent-crises\" target=\"_blank\" rel=\"noopener\">Xinhua via The Star, Dec 17, 2026</a>).",
   "Eight more countries eliminated trachoma, and Chile became the first country in the Americas verified as having eliminated leprosy (<a href=\"https://www.thestar.com.my/news/world/2026/12/17/who-reports-strong-2026-health-gains-despite-persistent-crises\" target=\"_blank\" rel=\"noopener\">Xinhua via The Star, Dec 17, 2026</a>; <a href=\"https://www.paho.org/en/news/4-3-2026-chile-becomes-first-country-americas-be-verified-who-elimination-leprosy\" target=\"_blank\" rel=\"noopener\">PAHO, Mar 4, 2026</a>).",
   "The same briefing reported 1,630 verified attacks on health care in 22 countries and territories so far in 2026 (<a href=\"https://www.thestar.com.my/news/world/2026/12/17/who-reports-strong-2026-health-gains-despite-persistent-crises\" target=\"_blank\" rel=\"noopener\">Xinhua via The Star, Dec 17, 2026</a>)."
  ],
  "concept": {
   "title": "Closing immunity gaps one child at a time",
   "html": "When routine shots are missed (as millions were during the pandemic), children build up in a community with <b>no protection</b>. Diseases like measles find those pockets even when the national average looks high. A <b>catch-up campaign</b> goes back for the children who were missed. The malaria vaccine works differently: malaria is spread by mosquitoes, not person to person, so the vaccine mostly protects the child who gets it, cutting severe illness and death in the youngest children, who are most at risk."
  },
  "hook": {
   "prompt": "Use the WHO figures from the briefing.",
   "parts": [
    {
     "label": "(a) About how many doses per child is 160 million doses for 21 million children? Two decimals.",
     "answer": 7.62,
     "tol": 0.01,
     "unit": "doses"
    },
    {
     "label": "(b) \"One in eight deaths prevented\" is what percent?",
     "answer": 12.5,
     "tol": 0.05,
     "unit": "%"
    },
    {
     "label": "(c) On average, about how many people per country have begun lenacapavir (190,000 people in 9 countries)? Nearest whole number.",
     "answer": 21111,
     "tol": 2,
     "unit": "people"
    }
   ],
   "worked": "(a) 160 &divide; 21 = <b>7.62</b> doses per child. (b) 1 &divide; 8 = <b>12.5%</b> fewer deaths than expected. (c) 190,000 &divide; 9 = <b>21,111</b>, but an average hides that some countries started far more people than others."
  },
  "hides": "\"Prevented one in eight deaths\" is a modeled estimate comparing areas and times with and without the vaccine, not a count of named children. Catch-up doses show children were reached, not that every child finished every series. The briefing mixes years (life expectancy is for 2023). WHO's April 24, 2026 release was headlined \"over 100 million childhood vaccinations\" for the same campaign; the larger year-end figure may reflect final counts or counting doses, and the two were not reconciled here.",
  "evidence": "Moderate to strong: official WHO estimates, but read through one wire-service report (Xinhua) of the Director-General's briefing; WHO's own transcript and the RTS,S evaluation were not opened. Treat each figure as WHO's estimate.",
  "investigate": "Open the <a href=\"https://www.who.int/news/item/24-04-2026-largest-catch-up-initiative-delivers-over-100-million-childhood-vaccinations\" target=\"_blank\" rel=\"noopener\">WHO Big Catch-Up release (Apr 24, 2026)</a>. Which vaccines were included, and which countries reached the most children?",
  "related": [
   {
    "href": "index.html#herd",
    "label": "Herd immunity"
   },
   {
    "href": "index.html#checkclaim",
    "label": "Check the claim: how good is the evidence?"
   }
  ]
 },
 {
  "id": "who-wash-lives-saved-2026",
  "week": "2026-12-13",
  "date": "2026-12-09",
  "title": "WHO: safer water, toilets and handwashing have saved 3.8 million lives since 2000",
  "summary": "A new WHO report estimates that better drinking water, sanitation and hygiene saved 3.8 million lives from 2000 to 2023 and nearly halved deaths linked to unsafe water. About 1.2 million people still died from these causes in 2023.",
  "numbers": [
   "Safer drinking water, sanitation and hygiene have saved an estimated 3.8 million lives since 2000, including 285,000 in 2023 alone (<a href=\"https://www.kenyanews.go.ke/improved-water-and-sanitation-services-save-3-8-million-lives-globally/\" target=\"_blank\" rel=\"noopener\">Kenya News Agency, reporting the WHO report, Dec 9, 2026</a>; <a href=\"https://www.downtoearth.org.in/health/india-has-saved-25-million-lives-through-better-sanitation-but-remains-the-country-with-the-most-wash-related-deaths-who-report\" target=\"_blank\" rel=\"noopener\">Down To Earth, reporting the WHO report, Dec 9, 2026</a>).",
   "Deaths linked to unsafe water, sanitation and hygiene nearly halved between 2000 and 2023; an estimated 1.2 million people still died from them in 2023 (<a href=\"https://www.kenyanews.go.ke/improved-water-and-sanitation-services-save-3-8-million-lives-globally/\" target=\"_blank\" rel=\"noopener\">Kenya News Agency, reporting the WHO report, Dec 9, 2026</a>).",
   "Children under five account for one in three of these deaths, and about half of the deaths happen in fragile settings (<a href=\"https://www.kenyanews.go.ke/improved-water-and-sanitation-services-save-3-8-million-lives-globally/\" target=\"_blank\" rel=\"noopener\">Kenya News Agency, reporting the WHO report, Dec 9, 2026</a>).",
   "Healthy years lost (DALYs) fell from 164.6 million in 2000 to 64.9 million in 2023 (<a href=\"https://www.downtoearth.org.in/health/india-has-saved-25-million-lives-through-better-sanitation-but-remains-the-country-with-the-most-wash-related-deaths-who-report\" target=\"_blank\" rel=\"noopener\">Down To Earth, reporting the WHO report, Dec 9, 2026</a>).",
   "Diarrhoea caused 69 percent of the 2023 toll; acute respiratory infections 29.4 percent (<a href=\"https://www.downtoearth.org.in/health/india-has-saved-25-million-lives-through-better-sanitation-but-remains-the-country-with-the-most-wash-related-deaths-who-report\" target=\"_blank\" rel=\"noopener\">Down To Earth, reporting the WHO report, Dec 9, 2026</a>).",
   "India's deaths fell from 894,054 in 2000 to 372,327 in 2023, and India accounts for 2.5 million of the lives saved (<a href=\"https://www.downtoearth.org.in/health/india-has-saved-25-million-lives-through-better-sanitation-but-remains-the-country-with-the-most-wash-related-deaths-who-report\" target=\"_blank\" rel=\"noopener\">Down To Earth, reporting the WHO report, Dec 9, 2026</a>).",
   "The WHO report, <i>Burden of disease from unsafe drinking-water, sanitation and hygiene: levels and trends 2000 to 2023</i>, covers 183 countries; coverage dates its release to Dec 8 to 9, 2026 (<a href=\"https://www.kenyanews.go.ke/improved-water-and-sanitation-services-save-3-8-million-lives-globally/\" target=\"_blank\" rel=\"noopener\">Kenya News Agency, reporting the WHO report, Dec 9, 2026</a>)."
  ],
  "concept": {
   "title": "Breaking the fecal-oral route",
   "html": "Many diarrhoeal diseases spread by the <b>fecal-oral route</b>: germs from human waste reach someone's mouth through water, food or hands. Each barrier breaks a link in the chain. <b>Safe water</b> (piped, protected or treated) keeps germs out of drinking water. <b>Sanitation</b> (toilets that keep waste away from people) stops germs reaching water and soil. <b>Handwashing with soap</b> stops germs on hands. Young children are hit hardest because diarrhoea dehydrates a small body fast, which is why one in three of these deaths is a child under five. \"Lives saved\" is estimated by comparing real deaths with deaths if conditions had stayed at 2000 levels."
  },
  "hook": {
   "prompt": "Use the WHO figures as reported by Kenya News Agency and Down To Earth.",
   "parts": [
    {
     "label": "(a) Healthy years lost (DALYs) fell from 164.6 million to 64.9 million. Percent drop? One decimal.",
     "answer": 60.6,
     "tol": 0.2,
     "unit": "%"
    },
    {
     "label": "(b) Children under five were one in three of the 1.2 million deaths in 2023. About how many child deaths is that?",
     "answer": 400000,
     "tol": 2000,
     "unit": "deaths"
    },
    {
     "label": "(c) India's deaths fell from 894,054 to 372,327. Check the reported 58.4% drop. One decimal.",
     "answer": 58.4,
     "tol": 0.1,
     "unit": "%"
    }
   ],
   "worked": "(a) (164.6 &minus; 64.9) &divide; 164.6 = 99.7 &divide; 164.6 = <b>60.6%</b> (reported as 61%). (b) 1,200,000 &divide; 3 = <b>400,000</b> children under five. (c) (894,054 &minus; 372,327) &divide; 894,054 = 521,727 &divide; 894,054 = <b>58.4%</b>, which matches. Big drops, but 400,000 young children a year is still a huge number."
  },
  "hides": "\"Lives saved\" is a <b>modelled estimate</b>: it compares what happened with what would have happened if water and sanitation had stayed at 2000 levels. It cannot be counted directly. The estimate also leaves things out: diseases spread by mosquitoes breeding in stored water, infections in clinics without clean water, and chemical contamination such as arsenic, lead or PFAS are not included. WHO also says progress has slowed since 2015.",
  "evidence": "Strong source (an official WHO global estimate), but read through two news reports; the WHO report and its release page were not opened, and the exact release date (Dec 8 or 9) could not be confirmed.",
  "investigate": "Explore the <a href=\"https://washdata.org\" target=\"_blank\" rel=\"noopener\">WHO/UNICEF JMP data (washdata.org)</a>. Pick a country and find the share of people with safely managed drinking water in 2000 and in the latest year.",
  "related": [
   {
    "href": "index.html#checkclaim",
    "label": "Check the claim: how good is the evidence?"
   }
  ]
 },
 {
  "id": "who-measles-deaths-historic-low-2026",
  "week": "2026-12-06",
  "date": "2026-11-27",
  "title": "WHO: measles deaths have fallen 91% since 2000, to a historic low, but vaccine gaps are growing",
  "summary": "The World Health Organization's yearly measles report says about 72,000 people died of measles in 2025, the lowest on record, and that vaccines have saved more than 60 million lives since 2000. The same report warns that coverage has stalled and outbreaks are returning in places that had stopped them.",
  "numbers": [
   "An estimated 72,000 people died from measles worldwide in 2025, a 91% reduction since 2000 (<a href=\"https://paho.org/en/news/30-11-2026-historic-low-measles-deaths-immunization-gaps-threaten-progress\" target=\"_blank\" rel=\"noopener\">WHO news release, Nov 27, 2026, via PAHO</a>).",
   "Deaths fell from about 770,000 in 2000 to 72,000 in 2025 (<a href=\"https://healthpolicy-watch.news/measles-vaccine-coverage-is-fragile-even-as-global-deaths-hit-historic-low/\" target=\"_blank\" rel=\"noopener\">Health Policy Watch, reporting the WHO report, Nov 27, 2026</a>).",
   "Measles vaccination has saved more than 60 million lives since 2000 (<a href=\"https://paho.org/en/news/30-11-2026-historic-low-measles-deaths-immunization-gaps-threaten-progress\" target=\"_blank\" rel=\"noopener\">WHO news release, Nov 27, 2026, via PAHO</a>).",
   "Nearly 10 million people were infected in 2025, among the lowest levels reported (<a href=\"https://paho.org/en/news/30-11-2026-historic-low-measles-deaths-immunization-gaps-threaten-progress\" target=\"_blank\" rel=\"noopener\">WHO news release, Nov 27, 2026, via PAHO</a>); estimated cases were 38 million in 2000, a 74% reduction (<a href=\"https://healthpolicy-watch.news/measles-vaccine-coverage-is-fragile-even-as-global-deaths-hit-historic-low/\" target=\"_blank\" rel=\"noopener\">Health Policy Watch, reporting the WHO report, Nov 27, 2026</a>).",
   "In 2025, 84% of children worldwide got a first dose and 77% a second dose, largely unchanged from 2024 (<a href=\"https://paho.org/en/news/30-11-2026-historic-low-measles-deaths-immunization-gaps-threaten-progress\" target=\"_blank\" rel=\"noopener\">WHO news release, Nov 27, 2026, via PAHO</a>).",
   "Low-income countries: 69% first dose and 57% second dose. High-income countries: 93% and 91%. More than 29 million children were unvaccinated or under-immunized in 2025 (<a href=\"https://paho.org/en/news/30-11-2026-historic-low-measles-deaths-immunization-gaps-threaten-progress\" target=\"_blank\" rel=\"noopener\">WHO news release, Nov 27, 2026, via PAHO</a>).",
   "59 countries had large or disruptive outbreaks in 2025, and 11 outbreaks were in countries previously declared measles-free; 95 countries had achieved or kept elimination by the end of 2025 (<a href=\"https://paho.org/en/news/30-11-2026-historic-low-measles-deaths-immunization-gaps-threaten-progress\" target=\"_blank\" rel=\"noopener\">WHO news release, Nov 27, 2026, via PAHO</a>).",
   "In the Americas, cases rose 8-fold since 2000, to 73,000 infections in 2025 (<a href=\"https://paho.org/en/news/30-11-2026-historic-low-measles-deaths-immunization-gaps-threaten-progress\" target=\"_blank\" rel=\"noopener\">WHO news release, Nov 27, 2026, via PAHO</a>); the US, Bolivia and Mexico lost their measles elimination status (<a href=\"https://healthpolicy-watch.news/measles-vaccine-coverage-is-fragile-even-as-global-deaths-hit-historic-low/\" target=\"_blank\" rel=\"noopener\">Health Policy Watch, reporting the WHO report, Nov 27, 2026</a>).",
   "Two doses of measles vaccine are 97% effective at preventing the disease, according to WHO officials (<a href=\"https://healthpolicy-watch.news/measles-vaccine-coverage-is-fragile-even-as-global-deaths-hit-historic-low/\" target=\"_blank\" rel=\"noopener\">Health Policy Watch, reporting the WHO report, Nov 27, 2026</a>)."
  ],
  "concept": {
   "title": "Herd immunity: why 84% is not enough for measles",
   "html": "Measles spreads through the air and is one of the most contagious diseases known. Epidemiologists describe contagiousness with <b>R<sub>0</sub></b>, the number of people one case would infect in a group where nobody is immune. An outbreak shrinks when each case infects <b>fewer than one</b> new person, which happens once the immune share of the group passes the <b>herd immunity threshold</b>, 1 &minus; 1/R<sub>0</sub>. The bigger R<sub>0</sub> is, the closer that threshold gets to 100%. Real immunity also depends on two numbers multiplied together: the share of people vaccinated and how well the vaccine works. Averages can hide pockets: a country at 90% overall can still have schools or neighborhoods far below the threshold, and that is where outbreaks start."
  },
  "hook": {
   "prompt": "Use the WHO figures above. Parts (b) and (c) use a teaching assumption: R<sub>0</sub> = 15 for measles.",
   "parts": [
    {
     "label": "(a) Deaths fell from 770,000 (2000) to 72,000 (2025). What is the percent drop? Round to one decimal.",
     "answer": 90.6,
     "tol": 0.2,
     "unit": "%"
    },
    {
     "label": "(b) With R<sub>0</sub> = 15, what share of people must be immune for herd immunity (1 &minus; 1/R<sub>0</sub>)? Round to one decimal.",
     "answer": 93.3,
     "tol": 0.2,
     "unit": "%"
    },
    {
     "label": "(c) If 77% of children get two doses that are 97% effective (ignore one-dose children), what percent are protected? Round to one decimal.",
     "answer": 74.7,
     "tol": 0.2,
     "unit": "%"
    }
   ],
   "worked": "(a) (770,000 &minus; 72,000) &divide; 770,000 = 698,000 &divide; 770,000 = <b>90.6%</b>, which WHO rounds to 91%. (b) 1 &minus; 1/15 = 1 &minus; 0.0667 = <b>93.3%</b>. (c) 0.77 &times; 0.97 = 0.747, so <b>74.7%</b>. That is about 19 points short of the threshold in (b). One-dose children add some protection, but the gap shows why WHO calls coverage the weak link even while deaths fall."
  },
  "hides": "Deaths and case counts are <b>model estimates</b>; many countries cannot count every case. The global fall in deaths reflects better nutrition, care and vitamin A as well as vaccines. Averages hide inequality: coverage is 93% in high-income countries but 69% in low-income ones. The R<sub>0</sub> of 15 is a teaching assumption, not a number from the report. A record low in deaths can sit beside a rise in cases in some regions, as in the Americas.",
  "evidence": "Strong: WHO's annual global measles estimates, read through WHO's release as reposted by PAHO and a health-policy news site that covered the press conference. The full report was not opened. The news site's outbreak breakdown was worded differently from WHO's, so WHO's wording is used.",
  "investigate": "Open the <a href=\"https://immunizationdata.who.int/\" target=\"_blank\" rel=\"noopener\">WHO immunization data portal</a> and look up measles first- and second-dose coverage for any two countries since 2000. Which one is above 93%? Has either slipped?",
  "related": [
   {
    "href": "index.html#herd",
    "label": "Herd immunity"
   }
  ]
 },
 {
  "id": "fda-giredestrant-early-breast-cancer-2026",
  "week": "2026-11-29",
  "date": "2026-11-23",
  "title": "FDA approves the first new hormone therapy for early-stage breast cancer in more than 20 years",
  "summary": "On November 23, the FDA approved giredestrant (Wilserdly), a daily pill taken after surgery for the most common type of early breast cancer. In a trial of 4,170 adults it lowered the chance of the cancer coming back by 30% compared with standard hormone therapy.",
  "numbers": [
   "The FDA approved Wilserdly (giredestrant, from Genentech), a once-daily pill, on November 23, 2026, for adults with ER-positive, HER2-negative, stage I to III breast cancer at intermediate to high risk of coming back, taken after surgery. The FDA calls it the first new hormone therapy for early-stage breast cancer in more than 20 years (<a href=\"https://www.fda.gov/news-events/press-announcements/fda-approves-first-new-hormone-therapy-early-stage-breast-cancer-more-20-years\" target=\"_blank\" rel=\"noopener\">FDA, Nov 23, 2026</a>).",
   "The phase 3 lidERA trial randomly assigned 4,170 adults to giredestrant or to standard hormone therapy (tamoxifen or an aromatase inhibitor) for up to 5 years (<a href=\"https://www.fda.gov/news-events/press-announcements/fda-approves-first-new-hormone-therapy-early-stage-breast-cancer-more-20-years\" target=\"_blank\" rel=\"noopener\">FDA, Nov 23, 2026</a>).",
   "Invasive breast cancer coming back, or death, was 30% less likely with giredestrant: 140 patients had such an event, compared with 196 on standard therapy (<a href=\"https://www.fda.gov/news-events/press-announcements/fda-approves-first-new-hormone-therapy-early-stage-breast-cancer-more-20-years\" target=\"_blank\" rel=\"noopener\">FDA, Nov 23, 2026</a>).",
   "At 3 years, 92.4% of patients on giredestrant were alive and free of invasive breast cancer, compared with 89.6% on standard therapy, about 28 more people per 1,000 (<a href=\"https://www.fda.gov/news-events/press-announcements/fda-approves-first-new-hormone-therapy-early-stage-breast-cancer-more-20-years\" target=\"_blank\" rel=\"noopener\">FDA, Nov 23, 2026</a>).",
   "Overall survival is still being followed; the company agreed to submit those results later (<a href=\"https://www.fda.gov/news-events/press-announcements/fda-approves-first-new-hormone-therapy-early-stage-breast-cancer-more-20-years\" target=\"_blank\" rel=\"noopener\">FDA, Nov 23, 2026</a>).",
   "A week earlier, on November 16, 2026, the FDA approved giredestrant with everolimus for advanced breast cancer with an ESR1 mutation; in the evERA trial, median time without the cancer growing was 10.0 months vs 5.5 months (<a href=\"https://www.ajmc.com/view/fda-approves-oral-giredestrant-regimen-for-esr1-mutated-breast-cancer\" target=\"_blank\" rel=\"noopener\">AJMC, Nov 18, 2026</a>)."
  ],
  "concept": {
   "title": "Relative risk vs absolute risk, and how a hormone therapy works",
   "html": "Most breast cancers are <b>ER-positive</b>: their cells carry estrogen receptors and use estrogen as a \"grow\" signal. Older hormone therapies block the receptor (tamoxifen) or cut how much estrogen the body makes (aromatase inhibitors). Giredestrant is a newer kind, a <b>selective estrogen receptor degrader</b>, which binds the receptor and marks it to be broken down, so the cancer cell loses the signal. When you read a trial, ask for two numbers. The <b>relative</b> change compares the groups to each other (\"30% lower risk\"). The <b>absolute</b> change is the difference in actual rates (\"2.8 percentage points\"). The <b>number needed to treat</b> is 1 &divide; the absolute change: how many people take the drug for one extra person to benefit."
  },
  "hook": {
   "prompt": "Use the trial's numbers. Part (d) assumes the 4,170 patients were split equally, 2,085 per group (the FDA release did not say).",
   "parts": [
    {
     "label": "(a) At 3 years, how many percentage points higher was the share alive and cancer-free on giredestrant (92.4%) than on standard therapy (89.6%)?",
     "answer": 2.8,
     "tol": 0.05,
     "unit": "percentage points"
    },
    {
     "label": "(b) That gain, written per 1,000 patients: how many more people alive and free of invasive cancer?",
     "answer": 28,
     "tol": 0.5,
     "unit": "people"
    },
    {
     "label": "(c) Number needed to treat: about how many patients must take giredestrant instead of standard therapy for one more to be alive and cancer-free at 3 years? Give 1 &divide; (the gain as a decimal), to one decimal place.",
     "answer": 35.7,
     "tol": 0.3,
     "unit": "patients"
    },
    {
     "label": "(d) Compare event counts: by what percent were events lower in the giredestrant group (140) than the standard group (196)?",
     "answer": 28.6,
     "tol": 0.2,
     "unit": "%"
    }
   ],
   "worked": "(a) 92.4 &minus; 89.6 = <b>2.8 percentage points</b>. (b) 2.8% of 1,000 = <b>28 people</b>, matching the FDA's figure. (c) 1 &divide; 0.028 = <b>35.7</b>, so about 36 patients treated for one extra person to be alive and cancer-free at 3 years. (d) (196 &minus; 140) &divide; 196 = 56 &divide; 196 = <b>28.6%</b> fewer events. That is close to the reported 30%, which comes from a hazard ratio that also counts how early events happened. The same result sounds very different as \"30% lower risk\" (relative) and \"2.8 points\" or \"1 in 36\" (absolute). Honest reporting gives both."
  },
  "hides": "A 30% lower risk sounds large, but the absolute gain at 3 years is 2.8 percentage points, because most patients on standard therapy also did well. The 30% comes from a hazard ratio, which accounts for when events happen, so it is not exactly the same as comparing event counts (that gives about 28.6% if the groups were equal in size; the FDA release did not give the group sizes). Overall survival results are not in yet. Common side effects include muscle and joint pain, hot flashes, tiredness and a slower heart rate, and the drug may harm a developing baby.",
  "evidence": "Strong: a federal approval based on a large randomized phase 3 trial, read on the FDA's own release. The full trial paper was not read, and the size of each trial group was not stated, so part (d) assumes equal groups.",
  "investigate": "Look up breast cancer survival by stage in the National Cancer Institute's SEER Cancer Stat Facts (seer.cancer.gov). How does the 3-year number in this trial compare with 5-year survival for early-stage disease?",
  "related": [
   {
    "href": "index.html#checkclaim",
    "label": "Check the claim: how good is the evidence?"
   }
  ]
 }
];
