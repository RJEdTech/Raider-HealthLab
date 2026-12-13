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
