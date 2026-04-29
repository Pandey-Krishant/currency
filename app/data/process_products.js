const fs = require('fs');

const rawData = [
  {
    "name": "Rs 1 RBI 1st Strike Coin Seal 75 Year Of Independence Republic India Issue 2023 Mumbai Mint",
    "price": "₹2,398.50 \nOriginal price was: ₹2,398.50.\n₹863.46\nCurrent price is: ₹863.46.\n only.",
    "link": "https://coinbazzar.com/shop/akam/rs-1-rbi-1st-strike-coin-seal-75-year-of-independence-republic-india/",
    "image": "https://coinbazzar.com/wp-content/uploads/2023/12/2651-250x250.jpg?crop=1"
  },
  {
    "name": "10 RUPEES ERROR NOTE MISPRINTED OBV & REV PCGS GRADED AU 58",
    "price": "₹29,250.00 \nOriginal price was: ₹29,250.00.\n₹21,060.00\nCurrent price is: ₹21,060.00.\n only.",
    "link": "https://coinbazzar.com/shop/error-or-misprints-notes/10-rupees-error-note-misprinted-obv-rev-pcgs-graded-au-58/",
    "image": "https://coinbazzar.com/wp-content/uploads/2026/04/IMG_20260401_221242-250x250.jpg?crop=1"
  },
  {
    "name": "8 Gram 999 Pure Gold Maa Durga series Issue India Gov Mint Mumbai Discontinued Edition Unique",
    "price": "₹903,240.00 \nOriginal price was: ₹903,240.00.\n₹903,240.00\nCurrent price is: ₹903,240.00.\n only.",
    "link": "https://coinbazzar.com/shop/coins/8-gram-999-pure-gold-maa-durga-series-issue-india-gov-mint-mumbai-discontinued-edition-unique/",
    "image": "https://coinbazzar.com/wp-content/uploads/2023/12/2573-250x250.jpg?crop=1"
  },
  {
    "name": "20 Rupee New Coin RBI 100 Coin 75 Year Of Independence Packet India Issue 2023 Noida Mint",
    "price": "₹6,552.00 \nOriginal price was: ₹6,552.00.\n₹6,552.00\nCurrent price is: ₹6,552.00.\n only.",
    "link": "https://coinbazzar.com/shop/akam/20-rupee-new-coin-rbi-100-coin-75-year-of-independence-packet-india-issue-2023-noida-mint/",
    "image": "https://coinbazzar.com/wp-content/uploads/2023/12/6-14-1-250x250.jpg?crop=1"
  },
  {
    "name": "1996 Uncirculated Set, 2nd International Crop Science Congress, Calcutta Mint, 5 Rupees (2) Uncirculated Coins Set",
    "price": "₹702,000.00 \nOriginal price was: ₹702,000.00.\n₹140,400.00\nCurrent price is: ₹140,400.00.\n only.",
    "link": "https://coinbazzar.com/shop/commemorative-coins/1996-uncirculated-set-2nd-international-crop-science-congress-calcutta-mint-5-rupees-2-uncirculated-coins-set/",
    "image": "https://coinbazzar.com/wp-content/uploads/2026/04/5A-250x250.jpg?crop=1"
  },
  {
    "name": "The United States of America One Dollars Coronet Head With Morgan Eagle 1881 Unique and Rare UNC",
    "price": "₹16,789.50 \nOriginal price was: ₹16,789.50.\n₹14,391.00\nCurrent price is: ₹14,391.00.\n only.",
    "link": "https://coinbazzar.com/shop/world-coins/north-america/the-united-states-of-america-one-dollars-coronet-head-with-morgan-eagle-1881-unique-and-rare-unc/",
    "image": "https://coinbazzar.com/wp-content/uploads/2025/04/4425-250x250.jpg?crop=1"
  },
  {
    "name": "Foreign 50 Different World Note Collection All Note Gem Unc Note",
    "price": "₹2,808.00 \nOriginal price was: ₹2,808.00.\n₹2,808.00\nCurrent price is: ₹2,808.00.\n only.",
    "link": "https://coinbazzar.com/shop/world-note/foreign-50-different-world-note-collection-all-note-gem-unc-note/",
    "image": "https://coinbazzar.com/wp-content/uploads/2023/12/IMG_5474-1-250x250.jpeg?crop=1"
  },
  {
    "name": "THE PANDYAS – GOLD GADYANA Reproduction Coin With Beautiful folder",
    "price": "₹479.70 \nOriginal price was: ₹479.70.\n₹233.88\nCurrent price is: ₹233.88.\n only.",
    "link": "https://coinbazzar.com/shop/ancient-coins/the-pandyas-gold-gadyana-reproduction-coin-with-beautiful-folder-2/",
    "image": "https://coinbazzar.com/wp-content/uploads/2025/07/WhatsApp-Image-2025-07-17-at-02.12.34-250x250.jpeg?crop=1"
  },
  {
    "name": "Pure Silver Heart Bracelet Very Unique and Rare Anti Tarnish",
    "price": "₹4,797.00 \nOriginal price was: ₹4,797.00.\n₹2,398.50\nCurrent price is: ₹2,398.50.\n only.",
    "link": "https://coinbazzar.com/shop/925-silver-jewellery/pure-silver-heart-bracelet-very-unique-and-rare-anti-tarnish-2/",
    "image": "https://coinbazzar.com/wp-content/uploads/2025/03/BR-20483-250x250.avif"
  },
  {
    "name": "GEORGE V KING 1921 One Rupee NGC GRADED UNC DETAILS",
    "price": "₹24,570.00 \nOriginal price was: ₹24,570.00.\n₹17,199.00\nCurrent price is: ₹17,199.00.\n only.",
    "link": "https://coinbazzar.com/shop/coins/george-v-king-1921-one-rupee-ngc-graded-unc-details/",
    "image": "https://coinbazzar.com/wp-content/uploads/2023/12/IMG_20230614_225921-250x250.jpg?crop=1"
  },
  {
    "name": "2019 one rupees serial packet 100 note buyer will recieve 1 packet different serial number packet",
    "price": "₹3,070.08 \nOriginal price was: ₹3,070.08.\n₹2,110.68\nCurrent price is: ₹2,110.68.\n only.",
    "link": "https://coinbazzar.com/shop/note-bundles/2019-one-rupees-serial-packet-100-note-buyer-will-recieve-1-packet-different-serial-number-packet/",
    "image": "https://coinbazzar.com/wp-content/uploads/2024/11/IMG_5401-250x250.jpeg?crop=1"
  },
  {
    "name": "Rare 5 Rupee Tractor Issue Bundle Serial Wise 100 Notes Lowest Price Deal Signature D Subbarao",
    "price": "₹2,983.50 \nOriginal price was: ₹2,983.50.\n₹2,340.00\nCurrent price is: ₹2,340.00.\n only.",
    "link": "https://coinbazzar.com/shop/fancy-number-notes/5-rupees-serial-packet-gov-subbarao-100-note-serial-packet-buyer-will-receive-1-packet/",
    "image": "https://coinbazzar.com/wp-content/uploads/2026/03/5-RS-DSubbarao-250x250.webp?crop=1"
  },
  {
    "name": "DAM CHEAP SALE❤️🤑 Most Valuable and Demanding 10 Rupees Fresh Bundle Serial Wise 100 Notes Sealed UNC Bundle 1 Packet Given",
    "price": "₹2,398.50 \nOriginal price was: ₹2,398.50.\n₹1,872.00\nCurrent price is: ₹1,872.00.\n only.",
    "link": "https://coinbazzar.com/shop/note-bundles/most-valuable-and-demanding-10-rupees-fresh-bundle-serial-wise-100-notes-sealed-unc-bundle-1-packet-given/",
    "image": "https://coinbazzar.com/wp-content/uploads/2025/04/1-1-250x250.webp?crop=1"
  },
  {
    "name": "Most Valuable and Demanding 10 Rupee RIM Total 10 Bundle New Fresh 1000 Notes RIB Sealed Packed RIM at Lowest Price Face Value 10,000",
    "price": "₹21,879.00 \nOriginal price was: ₹21,879.00.\n₹18,720.00\nCurrent price is: ₹18,720.00.\n only.",
    "link": "https://coinbazzar.com/shop/note-bundles/most-valuable-and-demanding-10-rupee-rim-total-10-bundle-new-fresh-1000-notes-rib-sealed-packed-rim-at-lowest-price-face-value-10000-2/",
    "image": "https://coinbazzar.com/wp-content/uploads/2025/07/photo-output-250x250.jpeg?crop=1"
  },
  {
    "name": "Nepal two rupees 2001 Birendra Bir Bikram Shah bundle serial wise rare bundle",
    "price": "₹5,756.40 \nOriginal price was: ₹5,756.40.\n₹3,837.60\nCurrent price is: ₹3,837.60.\n only.",
    "link": "https://coinbazzar.com/shop/note-bundles/nepal-two-rupees-2001-birendra-bir-bikram-shah-bundle-serial-wise-rare-bundle/",
    "image": "https://coinbazzar.com/wp-content/uploads/2026/01/IMG_0928-250x250.jpeg?crop=1"
  },
  {
    "name": "DAM CHEAP SALE❤️🤑 Rare 20 Rupee RIM Total 10 Bundle New Fresh 1000 Notes RIB Sealed Packed RIM at Lowest Price Face Value 20,000",
    "price": "₹33,579.00 \nOriginal price was: ₹33,579.00.\n₹29,952.00\nCurrent price is: ₹29,952.00.\n only.",
    "link": "https://coinbazzar.com/shop/note-bundles/20-rupee-rim-total-10-bundle-new-fresh-notes-sealed-packed/",
    "image": "https://coinbazzar.com/wp-content/uploads/2025/02/IMG_20250221_150435-250x250.jpg?crop=1"
  },
  {
    "name": "Five Rupees Nepal Full Bundle Gem Unc Condition Nepal Rastra Bank",
    "price": "₹1,918.80 \nOriginal price was: ₹1,918.80.\n₹1,146.60\nCurrent price is: ₹1,146.60.\n only.",
    "link": "https://coinbazzar.com/shop/note-bundles/five-rupees-nepal-full-bundle-gem-unc-condition-nepal-rastra-bank/",
    "image": "https://coinbazzar.com/wp-content/uploads/2026/03/IMG_20260320_101447-250x250.jpg?crop=1"
  },
  {
    "name": "Rare RIM 10 Rupee Sealed Packed 999001 to 1000000 Super Fancy Number’s RBI Sealed 10 Bundles 999999 & 1000000 Notes Included",
    "price": "₹58,500.00 \nOriginal price was: ₹58,500.00.\n₹42,120.00\nCurrent price is: ₹42,120.00.\n only.",
    "link": "https://coinbazzar.com/shop/rim/rare-rim-10-rupee-sealed-packed-999001-to-1000000-super-fancy-numbers-rbi-sealed-10-bundles-999999-1000000-notes-included/",
    "image": "https://coinbazzar.com/wp-content/uploads/2026/04/IMG_8497-250x250.jpeg?crop=1"
  },
  {
    "name": "Rare 1 Dollar GEM UNC Serial Packet 100 Notes Bundle",
    "price": "₹35,100.00 \nOriginal price was: ₹35,100.00.\n₹19,890.00\nCurrent price is: ₹19,890.00.\n only.",
    "link": "https://coinbazzar.com/shop/note-bundles/1-dollar-rare-gem-unc-serial-packet/",
    "image": "https://coinbazzar.com/wp-content/uploads/2026/04/1-250x250.png?crop=1"
  },
  {
    "name": "Bangladesh 2 taka (100 note) seriel packet portrait of Sheikh mujibur rahman UNC condition packet",
    "price": "₹1,918.80 \nOriginal price was: ₹1,918.80.\n₹772.20\nCurrent price is: ₹772.20.\n only.",
    "link": "https://coinbazzar.com/shop/note-bundles/bangladesh-2-taka-100-note-seriel-packet-portrait-of-sheikh-mujibur-rahman-unc-condition-packet/",
    "image": "https://coinbazzar.com/wp-content/uploads/2025/12/WhatsApp-Image-2025-12-22-at-16.37.34-250x250.jpeg?crop=1"
  },
  {
    "name": "10 RUPEES PEACOCK GOVERNOR R.N.MALHOTRA RARE 100 NOTES CHOCOLATE CONDITION SERIAL PACKET WITH FANCY NUMBER ENDING 077786 AND 077777",
    "price": "₹23,985.00 \nOriginal price was: ₹23,985.00.\n₹17,269.20\nCurrent price is: ₹17,269.20.\n only.",
    "link": "https://coinbazzar.com/shop/fancy-number-notes/10-rupees-peacock-governor-r-n-malhotra-rare-100-notes-chocolate-condition-serial-packet-with-fancy-number-ending-077786-and-077777/",
    "image": "https://coinbazzar.com/wp-content/uploads/2025/08/WhatsApp-Image-2025-08-11-at-17.43.15_850b5b62-250x250.jpg?crop=1"
  },
  {
    "name": "10 RUPEES RIM STARTING 541 SAI NO. FANCY RIM",
    "price": "₹33,579.00 \nOriginal price was: ₹33,579.00.\n₹24,944.40\nCurrent price is: ₹24,944.40.\n only.",
    "link": "https://coinbazzar.com/shop/rim/10-rupees-541-sai-no-fancy-rim/",
    "image": "https://coinbazzar.com/wp-content/uploads/2024/06/IMG20240625154754-250x250.jpg?crop=1"
  },
  {
    "name": "5 Rs (JAWAHARLAL NEHRU) COMMEMORATIVE ISSUE RARE COIN CARD SPECIAL EDITION",
    "price": "₹479.70 \nOriginal price was: ₹479.70.\n₹187.20\nCurrent price is: ₹187.20.\n only.",
    "link": "https://coinbazzar.com/shop/commemorative-coins/5-rs-jawaharlal-nehru-commemorative-issue-rare-coin-card-special-edition/",
    "image": "https://coinbazzar.com/wp-content/uploads/2026/01/WhatsApp-Image-2026-01-27-at-4.07.10-AM-250x250.jpeg?crop=1"
  },
  {
    "name": "Nickel-Brass 1 Paisa of Republic India (AD 1964) of Hyderabad Mint UNC Grade",
    "price": "₹191.88 \nOriginal price was: ₹191.88.\n₹95.94\nCurrent price is: ₹95.94.\n only.",
    "link": "https://coinbazzar.com/shop/republic-india-coins/nickel-brass-1-paisa-of-republic-india-ad-1964-of-hyderabad-mint-unc-grade-13/",
    "image": "https://coinbazzar.com/wp-content/uploads/2025/10/2761D-250x250.jpg?crop=1"
  },
  {
    "name": "Republic India Denominaton 1₹ Set of 9 pieces of 9 different variety Metal copper nickel Same and similar piece available",
    "price": "₹1,122.50 \nOriginal price was: ₹1,122.50.\n₹777.11\nCurrent price is: ₹777.11.\n only.",
    "link": "https://coinbazzar.com/shop/commemorative-coins/republic-india-denominaton-1%e2%82%b9-set-of-9-pieces-of-9-different-variety-metal-copper-nickel-same-and-similar-piece-available/",
    "image": "https://coinbazzar.com/wp-content/uploads/2025/10/Messenger_creation_69B40539-2947-4BEC-9FC6-77249AB9482F-250x250.jpeg?crop=1"
  },
  {
    "name": "SILVER 10RS 1972 25TH ANNIVERSARY OF INDEPENDENCE WEIGHT 22 GM & M.GANDHI 100TH BIRTHDAY EXCELLENT CONDITION. Same and similar piece available# 40",
    "price": "₹23,985.00 \nOriginal price was: ₹23,985.00.\n₹10,553.40\nCurrent price is: ₹10,553.40.\n only.",
    "link": "https://coinbazzar.com/shop/commemorative-coins/silver-10rs-1972-25th-anniversary-of-independence-weight-22-gm-m-gandhi-100th-birthday-excellent-condition-same-and-similar-piece-available-40/",
    "image": "https://coinbazzar.com/wp-content/uploads/2025/10/IMG_20251016_170457-250x250.jpg?crop=1"
  },
  {
    "name": "Five Rs Copper Nickel 2 ” o Clock Error Coin 2001 Year Calcutta Mint RBI Mistake Coin",
    "price": "₹670.62 \nOriginal price was: ₹670.62.\n₹334.83\nCurrent price is: ₹334.83.\n only.",
    "link": "https://coinbazzar.com/shop/coins/five-rs-copper-nickel-2-o-clock-error-coin-2001-year-calcutta-mint-rbi-mistake-coin/",
    "image": "https://coinbazzar.com/wp-content/uploads/2025/07/IMG_20250715_124115-250x250.jpg?crop=1"
  },
  {
    "name": "Ten Rs Rare Coin Error 9 “o Clock Rotation Error or Lion Ghost Error Grm Bunc Condition RBI Mistake Coin Noida Mint",
    "price": "₹1,439.10 \nOriginal price was: ₹1,439.10.\n₹772.20\nCurrent price is: ₹772.20.\n only.",
    "link": "https://coinbazzar.com/shop/coins/ten-rs-rare-coin-error-9-o-clock-rotation-error-or-lion-ghost-error-grm-bunc-condition-rbi-mistake-coin-noida-mint-3/",
    "image": "https://coinbazzar.com/wp-content/uploads/2025/05/IMG_20250505_072216-1-250x250.jpg?crop=1"
  },
  {
    "name": "ONE RUPEE SILVER COIN WILLIAM IV 1835 CALCUTTA MINT RS VARIETIE",
    "price": "₹11,512.80 \nOriginal price was: ₹11,512.80.\n₹8,634.60\nCurrent price is: ₹8,634.60.\n only.",
    "link": "https://coinbazzar.com/shop/british-india-coins/one-rupee-silver-coin-william-iv-1835-calcutta-mint-rs-varietie/",
    "image": "https://coinbazzar.com/wp-content/uploads/2025/12/IMG_20251207_135226-1-250x250.jpg?crop=1"
  },
  {
    "name": "Copper 1/12 Anna of William IIII – East India Company (AD1835)",
    "price": "₹585.00 \nOriginal price was: ₹585.00.\n₹432.90\nCurrent price is: ₹432.90.\n only.",
    "link": "https://coinbazzar.com/shop/british-india-coins/east-india-company/copper-1-12-anna-of-william-iiii-east-india-company-ad1835/",
    "image": "https://coinbazzar.com/wp-content/uploads/2025/04/3038C-250x250.jpg?crop=1"
  },
  {
    "name": "British India 1/12 ANNA Year 1835 “EAST INDIA COMPANY” RARE Issue in Collectable Grade.",
    "price": "₹877.50 \nOriginal price was: ₹877.50.\n₹877.50\nCurrent price is: ₹877.50.\n only.",
    "link": "https://coinbazzar.com/shop/british-india-coins/east-india-company/british-india-1-12-anna-year-1835-east-india-company-rare-issue-in-collectable-grade-2/",
    "image": "https://coinbazzar.com/wp-content/uploads/2023/12/IMG_20230717_020304-250x250.jpg?crop=1"
  },
  {
    "name": "Half Rupee 1893 Victoria Empress with B Mint Mark",
    "price": "₹23,283.00 \nOriginal price was: ₹23,283.00.\n₹16,321.50\nCurrent price is: ₹16,321.50.\n only.",
    "link": "https://coinbazzar.com/shop/british-india-coins/queen-victoria/half-rupee-1893-victoria-empress-with-b-mint-mark/",
    "image": "https://coinbazzar.com/wp-content/uploads/2023/12/IMG_20230612_222206-250x250.jpg?crop=1"
  },
  {
    "name": "Nickel-Brass 1 Anna of George VI (AD 1943) of Calcutta Mint Head Type II",
    "price": "₹386.10 \nOriginal price was: ₹386.10.\n₹269.10\nCurrent price is: ₹269.10.\n only.",
    "link": "https://coinbazzar.com/shop/british-india-coins/george-vi/nickel-brass-1-anna-of-george-vi-ad-1943-of-calcutta-mint-head-type-ii/",
    "image": "https://coinbazzar.com/wp-content/uploads/2024/09/3062C-250x250.jpg?crop=1"
  },
  {
    "name": "BRITISH INDIA Set of 3 pairs of different years with 2 different denominations of King 👑 George VI Denomination:₹1/2,₹1/4 Year:1942,1943,1944 Excellent condition same and similar piece is available",
    "price": "₹6,044.22 \nOriginal price was: ₹6,044.22.\n₹5,180.76\nCurrent price is: ₹5,180.76.\n only.",
    "link": "https://coinbazzar.com/shop/british-india-coins/george-vi/british-india-set-of-3-pairs-of-different-years-with-2-different-denominations-of-king-%f0%9f%91%91-george-vi-denomination%e2%82%b91-2%e2%82%b91-4-year194219431944-excellent-condition-same-and/",
    "image": "https://coinbazzar.com/wp-content/uploads/2024/08/FB_IMG_1724391700901-250x250.jpg?crop=1"
  },
  {
    "name": "ISLE Of Man DECIMAL COINS 1974 Year Dairy British Coin Set",
    "price": "₹3,836.64 \nOriginal price was: ₹3,836.64.\n₹1,917.84\nCurrent price is: ₹1,917.84.\n only.",
    "link": "https://coinbazzar.com/shop/world-coins/other-country/isle-of-man-decimal-coins-1974-year-dairy-coin-set/",
    "image": "https://coinbazzar.com/wp-content/uploads/2025/08/IMG_20250802_140509-250x250.jpg?crop=1"
  },
  {
    "name": "Gibraltar One Crown Copper Nickel Coin #6",
    "price": "₹766.56 \nOriginal price was: ₹766.56.\n₹574.68\nCurrent price is: ₹574.68.\n only.",
    "link": "https://coinbazzar.com/shop/world-coins/europe/gibraltar-one-crown-copper-nickel-coin-6/",
    "image": "https://coinbazzar.com/wp-content/uploads/2025/06/IMG_0019-250x250.jpg?crop=1"
  },
  {
    "name": "Brass 10 Pfennings of Germany (AD 1981) with Oak Sapling",
    "price": "₹119.93 \nOriginal price was: ₹119.93.\n₹86.35\nCurrent price is: ₹86.35.\n only.",
    "link": "https://coinbazzar.com/shop/world-coins/europe/brass-10-pfennings-of-germany-ad-1981-with-oak-sapling/",
    "image": "https://coinbazzar.com/wp-content/uploads/2024/02/2313C-250x250.jpg?crop=1"
  },
  {
    "name": "HUNGARY Silver 1 KORONA Year 1895 Saint Stephen’s Crown **RARE** Collectable Grade.",
    "price": "₹5,156.78 \nOriginal price was: ₹5,156.78.\n₹4,316.34\nCurrent price is: ₹4,316.34.\n only.",
    "link": "https://coinbazzar.com/shop/world-coins/hungary-silver-1-korona-year-1895-saint-stephens-crown-rare-collectable-grade/",
    "image": "https://coinbazzar.com/wp-content/uploads/2025/10/Picsart_25-10-24_21-54-26-999-250x250.png?crop=1"
  },
  {
    "name": "Malaysia (Malaya) 10 Cents 1948 George VI Rare Coin#D-134",
    "price": "₹386.10 \nOriginal price was: ₹386.10.\n₹187.20\nCurrent price is: ₹187.20.\n only.",
    "link": "https://coinbazzar.com/shop/world-coins/malaysia-malaya-10-cents-1948-george-vi-rare-coind-134/",
    "image": "https://coinbazzar.com/wp-content/uploads/2026/01/IMG_20260129_0015-250x250.jpg?crop=1"
  },
  {
    "name": "Rare 1/4 Anna Copper Coin of Country Muscat and Oman of Sultan Faisal Bin Turki Stuck In 1898 Islamic Year 1315",
    "price": "₹478.74 \nOriginal price was: ₹478.74.\n₹273.20\nCurrent price is: ₹273.20.\n only.",
    "link": "https://coinbazzar.com/shop/world-coins/asia/rare-1-4-anna-copper-coin-of-country-muscat-and-oman-of-sultan-faisal-bin-turki-stuck-in-1898-islamic-year-1315/",
    "image": "https://coinbazzar.com/wp-content/uploads/2024/01/7-29-250x250.jpg?crop=1"
  },
  {
    "name": "TEN Rs Commemorative Coin 475 th Birth Aniversary of Maharana Pratap 2015 Rare Set",
    "price": "₹3,357.90 \nOriginal price was: ₹3,357.90.\n₹1,917.84\nCurrent price is: ₹1,917.84.\n only.",
    "link": "https://coinbazzar.com/shop/coins/ten-rs-commemorative-coin-475-th-birth-aniversary-of-maharana-pratap-2015-rare-set-3/",
    "image": "https://coinbazzar.com/wp-content/uploads/2023/12/20221110_173835-1-250x250.jpg?crop=1"
  },
  {
    "name": "Five Paise Aluminium Scare Coin Save For Development 1977 Year Calcutta Mint Gem Bunc Condition",
    "price": "₹585.00 \nOriginal price was: ₹585.00.\n₹339.30\nCurrent price is: ₹339.30.\n only.",
    "link": "https://coinbazzar.com/shop/coins/five-paise-aluminium-scare-coin-save-for-development-1977-year-calcutta-mint-gem-bunc-condition/",
    "image": "https://coinbazzar.com/wp-content/uploads/2026/02/IMG_20260206_145614-250x250.jpg?crop=1"
  },
  {
    "name": "150th Year of Kuka Movement 100,5 Rupees Commemorative Coins (1857-2007) UNC Set",
    "price": "₹11,583.00 \nOriginal price was: ₹11,583.00.\n₹11,583.00\nCurrent price is: ₹11,583.00.\n only.",
    "link": "https://coinbazzar.com/shop/coin-notes-sets/150th-year-of-kuka-movement-1005-rupees-commemorative-coins-1857-2007-unc-set/",
    "image": "https://coinbazzar.com/wp-content/uploads/2023/12/IMG_20220518_181904149-2-250x250.jpg?crop=1"
  },
  {
    "name": "Rs 5 Kumarasami Kamraj RBI 1 coin Set Mumbai Mint Proof Rare Extremely Rare and Limited Issue",
    "price": "₹3,978.00 \nOriginal price was: ₹3,978.00.\n₹3,978.00\nCurrent price is: ₹3,978.00.\n only.",
    "link": "https://coinbazzar.com/shop/unc-proof-set/single-coin-set/rs-5-kumarasami-kamraj-rbi-1-coin-set-mumbai-mint-proof-rare-extremely-rare-and-limited-issue/",
    "image": "https://coinbazzar.com/wp-content/uploads/2023/12/1674-250x250.jpg?crop=1"
  },
  {
    "name": "50 paise Copper Nickel Scare Commarative Coins 100 Pcs Given Republic of India",
    "price": "₹2,878.20 \nOriginal price was: ₹2,878.20.\n₹1,731.60\nCurrent price is: ₹1,731.60.\n only.",
    "link": "https://coinbazzar.com/shop/coins/50-paise-copper-nickel-scare-commarative-coins-100-pcs-given-republic-of-india/",
    "image": "https://coinbazzar.com/wp-content/uploads/2025/12/IMG_20251219_204231-250x250.jpg?crop=1"
  },
  {
    "name": "Republic India Denominaton rupaye ka dasvan bhag 55 piece given Same and similar piece available",
    "price": "₹1,684.80 \nOriginal price was: ₹1,684.80.\n₹1,158.30\nCurrent price is: ₹1,158.30.\n only.",
    "link": "https://coinbazzar.com/shop/commemorative-coins/republic-india-denominaton-rupaye-ka-dasvan-bhag-55-piece-given-same-and-similar-piece-available-2/",
    "image": "https://coinbazzar.com/wp-content/uploads/2026/04/Messenger_creation_18B3D682-6BB4-4694-9A68-67735D0A62B1-250x250.jpeg?crop=1"
  },
  {
    "name": "Copper 1/2 Dam of Akbar (AD 1556-1605) ilahi Month ‘Aban’",
    "price": "₹383.76 \nOriginal price was: ₹383.76.\n₹287.82\nCurrent price is: ₹287.82.\n only.",
    "link": "https://coinbazzar.com/shop/mughal-coins/copper-paisa-of-rughuji-iii-ad-1818-1853-of-bhonsala-rajas-of-nagpur/",
    "image": "https://coinbazzar.com/wp-content/uploads/2024/10/2375C-250x250.jpg?crop=1"
  },
  {
    "name": "Copper Paisa of Shah Alam II (AD 1759-806) of Burhanpur Mint Rare Unlisted Type",
    "price": "₹1,726.92 \nOriginal price was: ₹1,726.92.\n₹1,391.13\nCurrent price is: ₹1,391.13.\n only.",
    "link": "https://coinbazzar.com/shop/mughal-coins/copper-paisa-of-shah-alam-ii-ad-1759-806-of-burhanpur-mint-rare-unlisted-type/",
    "image": "https://coinbazzar.com/wp-content/uploads/2024/11/1004C-250x250.jpg?crop=1"
  },
  {
    "name": "Copper Paisa of Durranis (17th Cen. AD) of Surat Mint",
    "price": "₹906.75 \nOriginal price was: ₹906.75.\n₹906.75\nCurrent price is: ₹906.75.\n only.",
    "link": "https://coinbazzar.com/shop/mughal-coins/copper-paisa-of-durranis-17th-cen-ad-of-surat-mint/",
    "image": "https://coinbazzar.com/wp-content/uploads/2023/12/1416C-250x250.jpg?crop=1"
  },
  {
    "name": "Copper Damri of Akbar (AD 1556-1605) of Shahre Dehli Mint KM11.1 Very Rare",
    "price": "₹3,510.00 \nOriginal price was: ₹3,510.00.\n₹2,350.53\nCurrent price is: ₹2,350.53.\n only.",
    "link": "https://coinbazzar.com/shop/mughal-coins/copper-damri-of-akbar-ad-1556-1605-of-shahre-dehli-mint-km11-1-very-rare-3/",
    "image": "https://coinbazzar.com/wp-content/uploads/2025/07/3425C-250x250.jpg?crop=1"
  },
  {
    "name": "Copper 1/4 Dam of Akbar(AD 1556-1605) Hastam Hissa Type ilahi Khurdad Rare",
    "price": "₹1,053.00 \nOriginal price was: ₹1,053.00.\n₹1,053.00\nCurrent price is: ₹1,053.00.\n only.",
    "link": "https://coinbazzar.com/shop/mughal-coins/copper-1-4-dam-of-akbarad-1556-1605-hastam-hissa-type-ilahi-khurdad-rare/",
    "image": "https://coinbazzar.com/wp-content/uploads/2023/12/1908C-250x250.jpg?crop=1"
  },
  {
    "name": "Copper 1/2 Dam(Nisfi) of Akbar(AD1556-1605) of Burhanpur Mint ILAHI ‘Amardad’?",
    "price": "₹906.75 \nOriginal price was: ₹906.75.\n₹906.75\nCurrent price is: ₹906.75.\n only.",
    "link": "https://coinbazzar.com/shop/mughal-coins/copper-1-2-damnisfi-of-akbarad1556-1605-of-burhanpur-mint-ilahi-amardad/",
    "image": "https://coinbazzar.com/wp-content/uploads/2023/12/1521C-250x250.jpg?crop=1"
  },
  {
    "name": "ONE QUARTER ANNA GEORGE V 1918 CALCUTTA MINT NGC GRADED MS 63",
    "price": "₹9,594.00 \nOriginal price was: ₹9,594.00.\n₹7,675.20\nCurrent price is: ₹7,675.20.\n only.",
    "link": "https://coinbazzar.com/shop/graded-coins/one-quarter-anna-george-v-1918-calcutta-mint-ngc-graded-ms-63/",
    "image": "https://coinbazzar.com/wp-content/uploads/2025/08/IMG_20250831_125323-250x250.jpg?crop=1"
  },
  {
    "name": "ONE ANNA GEORGE V BOMBAY MINT 1935 NGC GRADED MS 64",
    "price": "₹17,269.20 \nOriginal price was: ₹17,269.20.\n₹14,391.00\nCurrent price is: ₹14,391.00.\n only.",
    "link": "https://coinbazzar.com/shop/graded-coins/one-anna-george-v-bombay-mint-1935-ngc-graded-ms-64/",
    "image": "https://coinbazzar.com/wp-content/uploads/2025/04/IMG_20250420_073157-250x250.jpg?crop=1"
  },
  {
    "name": "Rs 5 New Coin 2023 of 75 Year Of Independence Azadi Ka Amrit Mahotsav of Mumbai Mint Rare AKAM Series 1St Strike Graded 66",
    "price": "₹11,512.80 \nOriginal price was: ₹11,512.80.\n₹6,715.80\nCurrent price is: ₹6,715.80.\n only.",
    "link": "https://coinbazzar.com/shop/akam/rs-5-new-coin-2023-of-75-year-of-independence-azadi-ka-amrit-mahotsav-of-mumbai-mint-rare-akam-series-1st-strike-graded-66/",
    "image": "https://coinbazzar.com/wp-content/uploads/2024/12/3746-250x250.jpg?crop=1"
  },
  {
    "name": "RARE 10 RUPEE GRADED COIN 1972 B INDEPENDENCE ANNIVERSARY COIN",
    "price": "₹25,903.80 \nOriginal price was: ₹25,903.80.\n₹19,188.00\nCurrent price is: ₹19,188.00.\n only.",
    "link": "https://coinbazzar.com/shop/coins/rare-10-rupee-graded-coin-1972-b-independence-anniversary-coin/",
    "image": "https://coinbazzar.com/wp-content/uploads/2024/08/20240823_152801-250x250.jpg?crop=1"
  },
  {
    "name": "Rs 5 Copper Nickel India Republic Dandi March UNC Strike GRADED 63 UNC By PCGS Unique and Rare",
    "price": "₹14,391.00 \nOriginal price was: ₹14,391.00.\n₹13,431.60\nCurrent price is: ₹13,431.60.\n only.",
    "link": "https://coinbazzar.com/shop/akam/rs-5-copper-nickel-india-republic-dandi-march-unc-strike-graded-63-unc-by-pcgs-unique-and-rare/",
    "image": "https://coinbazzar.com/wp-content/uploads/2025/04/4359-250x250.jpg?crop=1"
  },
  {
    "name": "INDIA RUPEE VICTORIA EMPRESS YEAR 1900 BOMBAY MINT NGC GRADED MS 62",
    "price": "₹28,782.00 \nOriginal price was: ₹28,782.00.\n₹21,106.80\nCurrent price is: ₹21,106.80.\n only.",
    "link": "https://coinbazzar.com/shop/graded-coins/india-rupee-victoria-empress-year-1900-bombay-mint-ngc-graded-ms-62/",
    "image": "https://coinbazzar.com/wp-content/uploads/2025/10/IMG_20251003_213817-250x250.jpg?crop=1"
  },
  {
    "name": "Akam series 2023 5 coins unc set issued by mumbai mint folder packing Collectors Item",
    "price": "₹1,105.65 only.",
    "link": "https://coinbazzar.com/shop/unc-proof-set/akam-series-2023-5-coins-unc-set-issued-by-mumbai-mint-folder-packing-collectors-item-2/",
    "image": "https://coinbazzar.com/wp-content/uploads/2026/04/WhatsApp-Image-2026-04-24-at-22.42.53-1-250x250.jpeg?crop=1"
  },
  {
    "name": "90TH INTERPOL GENERAL ASSEMBLY INDIA 2022 MUMBAI MINT RARE ( PROOF SET)",
    "price": "₹9,594.00 only.",
    "link": "https://coinbazzar.com/shop/unc-proof-set/90th-interpol-general-assembly-india-2022-mumbai-mint-rare-proof-set/",
    "image": "https://coinbazzar.com/wp-content/uploads/2025/09/WhatsApp-Image-2025-09-20-at-02.41.55_7248552d-250x250.jpg?crop=1"
  },
  {
    "name": "Azadi Ka Amrit Mahotsav Acrylic pack 2023 Rare Set Mumbai mint",
    "price": "₹2,340.00 \nOriginal price was: ₹2,340.00.\n₹2,340.00\nCurrent price is: ₹2,340.00.\n only.",
    "link": "https://coinbazzar.com/shop/akam/azadi-ka-amrit-mahotsav-acrylic-pack-2023-rare-set-mumbai-mint-2/",
    "image": "https://coinbazzar.com/wp-content/uploads/2024/01/3007-250x250.jpg?crop=1"
  },
  {
    "name": "Extremely Rare 1000 KWACH 2014 Year Asian Elephant Republic of Zambia",
    "price": "₹4,797.00 \nOriginal price was: ₹4,797.00.\n₹2,638.35\nCurrent price is: ₹2,638.35.\n only.",
    "link": "https://coinbazzar.com/shop/world-coins/other-country/extremely-rare-1000-kwach-2014-year-asian-elephant-republic-of-zambia/",
    "image": "https://coinbazzar.com/wp-content/uploads/2025/06/IMG_20250604_124113-250x250.jpg?crop=1"
  },
  {
    "name": "3RD INDIA – AFRICA FORUM SUMMIT ( UNC SET ) 2 COINS KOLKATA MINT",
    "price": "₹17,269.20 \nOriginal price was: ₹17,269.20.\n₹10,553.40\nCurrent price is: ₹10,553.40.\n only.",
    "link": "https://coinbazzar.com/shop/unc-proof-set/3rd-india-africa-forum-summit-unc-set-kolkata-mint/",
    "image": "https://coinbazzar.com/wp-content/uploads/2025/07/WhatsApp-Image-2025-07-31-at-18.18.38_25b458b9-250x250.jpg?crop=1"
  },
  {
    "name": "TURKEY 1 TURK LIRA COMMEMORATIVE RARE BIMETALLIC MINT PACK ATM CARD COIN",
    "price": "₹1,151.28 \nOriginal price was: ₹1,151.28.\n₹383.76\nCurrent price is: ₹383.76.\n only.",
    "link": "https://coinbazzar.com/shop/unc-proof-set/turkey-1-turk-lira-commemorative-rare-bimetallic-mint-pack-atm-card-coin-3/",
    "image": "https://coinbazzar.com/wp-content/uploads/2025/10/WhatsApp-Image-2025-10-09-at-18.25.35_36ba48e5-250x250.jpg?crop=1"
  },
  {
    "name": "Rs 20 India Banknote 9 note set same prefix fancy numbers starting 011110 till 099990 Unique and Rare",
    "price": "₹2,302.56 \nOriginal price was: ₹2,302.56.\n₹1,151.28\nCurrent price is: ₹1,151.28.\n only.",
    "link": "https://coinbazzar.com/shop/fancy-number-notes/rs-20-india-banknote-9-note-set-same-prefix-fancy-numbers-starting-011110-till-099990-unique-and-rare/",
    "image": "https://coinbazzar.com/wp-content/uploads/2025/03/485088443_1157311339205735_3720826221670342437_n-250x250.jpg?crop=1"
  },
  {
    "name": "Rs 500 Twin Pair Gem Unc Very Unique Banknote Set Solid Number 6RC 555555",
    "price": "₹6,236.10 \nOriginal price was: ₹6,236.10.\n₹3,357.90\nCurrent price is: ₹3,357.90.\n only.",
    "link": "https://coinbazzar.com/shop/fancy-number-notes/111111-1000000/rs-500-twin-pair-gem-unc-very-unique-banknote-set-solid-number-6rc-555555/",
    "image": "https://coinbazzar.com/wp-content/uploads/2023/12/122-4-250x250.jpg?crop=1"
  },
  {
    "name": "Rs 500 India Banknote Low Serial Twin Set 000001 To 000010 Unique and Rare Same Number Same Prefix",
    "price": "₹46,051.20 \nOriginal price was: ₹46,051.20.\n₹26,863.20\nCurrent price is: ₹26,863.20.\n only.",
    "link": "https://coinbazzar.com/shop/fancy-number-notes/rs-500-india-banknote-low-serial-twin-set-000001-to-000010-unique-and-rare-same-number-same-prefix/",
    "image": "https://coinbazzar.com/wp-content/uploads/2025/08/Photoroom_20250812_093922-250x250.jpeg?crop=1"
  },
  {
    "name": "RS 20/- India Banknote Latest Issue Number Repeater 847847 x 10 GEM UNC Unique and Rare",
    "price": "₹1,151.28 \nOriginal price was: ₹1,151.28.\n₹575.64\nCurrent price is: ₹575.64.\n only.",
    "link": "https://coinbazzar.com/shop/fancy-number-notes/111111-1000000/rs-20-india-banknote-latest-issue-number-repeater-847847-x-10-gem-unc-unique-and-rare/",
    "image": "https://coinbazzar.com/wp-content/uploads/2024/05/20-47-250x250.jpg?crop=1"
  },
  {
    "name": "RS 10/- INDIA BANK NOTE SEMI FANCY 10 NOTE SAME NUMBER SET 602602 UNIQUE AND RARE",
    "price": "₹1,151.28 \nOriginal price was: ₹1,151.28.\n₹575.64\nCurrent price is: ₹575.64.\n only.",
    "link": "https://coinbazzar.com/shop/fancy-number-notes/rs-10-india-bank-note-semi-fancy-10-note-same-number-set-602602-unique-and-rare/",
    "image": "https://coinbazzar.com/wp-content/uploads/2024/09/602-250x250.jpeg?crop=1"
  },
  {
    "name": "Rs 100 India Banknote TWIN SET Gem Unc Very Unique Solid Number 1HW 555555",
    "price": "₹8,058.96 \nOriginal price was: ₹8,058.96.\n₹4,029.48\nCurrent price is: ₹4,029.48.\n only.",
    "link": "https://coinbazzar.com/shop/fancy-number-notes/111111-1000000/rs-100-india-banknote-twin-set-gem-unc-very-unique-solid-number-1hw-555555/",
    "image": "https://coinbazzar.com/wp-content/uploads/2024/02/68-250x250.jpg?crop=1"
  },
  {
    "name": "000001 lower Number seeled pack 2024 mint pack Exetermaly Rare Rim",
    "price": "₹49,888.80 \nOriginal price was: ₹49,888.80.\n₹38,376.00\nCurrent price is: ₹38,376.00.\n only.",
    "link": "https://coinbazzar.com/shop/fancy-number-notes/000001-lower-number-seeled-pack-2024-mint-pack-exetermaly-rare-rim/",
    "image": "https://coinbazzar.com/wp-content/uploads/2024/12/IMG_5893-250x250.jpeg?crop=1"
  },
  {
    "name": "DAM CHEAP SALE❤️🤑 Rare 20 Rupee RIM Total 10 Bundle New Fresh 1000 Notes RIB Sealed Packed RIM at Lowest Price Face Value 20,000",
    "price": "₹33,579.00 \nOriginal price was: ₹33,579.00.\n₹29,952.00\nCurrent price is: ₹29,952.00.\n only.",
    "link": "https://coinbazzar.com/shop/note-bundles/20-rupee-rim-total-10-bundle-new-fresh-notes-sealed-packed/",
    "image": "https://coinbazzar.com/wp-content/uploads/2025/02/IMG_20250221_150435-250x250.jpg?crop=1"
  },
  {
    "name": "Rare RIM 10 Rupee Sealed Packed 999001 to 1000000 Super Fancy Number’s RBI Sealed 10 Bundles 999999 & 1000000 Notes Included",
    "price": "₹58,500.00 \nOriginal price was: ₹58,500.00.\n₹42,120.00\nCurrent price is: ₹42,120.00.\n only.",
    "link": "https://coinbazzar.com/shop/rim/rare-rim-10-rupee-sealed-packed-999001-to-1000000-super-fancy-numbers-rbi-sealed-10-bundles-999999-1000000-notes-included/",
    "image": "https://coinbazzar.com/wp-content/uploads/2026/04/IMG_8497-250x250.jpeg?crop=1"
  },
  {
    "name": "1 RUPEES 2016 RBI SEALED PACKED RIM GOVERNOR RATAN P. WATEL (1000 NOTES ) PACKED RIM",
    "price": "₹33,579.00 \nOriginal price was: ₹33,579.00.\n₹19,188.00\nCurrent price is: ₹19,188.00.\n only.",
    "link": "https://coinbazzar.com/shop/note-bundles/1-rupees-2016-rbi-sealed-packed-rim-governor-ratan-p-watel-1000-notes-packed-rim-2/",
    "image": "https://coinbazzar.com/wp-content/uploads/2025/12/WhatsApp-Image-2025-12-17-at-12.03.48-250x250.jpeg?crop=1"
  },
  {
    "name": "10rs serial rim with 00F prefix starting 786",
    "price": "₹95,940.00 \nOriginal price was: ₹95,940.00.\n₹68,117.40\nCurrent price is: ₹68,117.40.\n only.",
    "link": "https://coinbazzar.com/shop/fancy-number-notes/10rs-serial-rim-with-00f-prefix-starting-786/",
    "image": "https://coinbazzar.com/wp-content/uploads/2025/11/IMG_5386-250x250.jpeg?crop=1"
  },
  {
    "name": "2020 ONE RUPEES GOVERNOR Atanu Chakraborty RARE SEALED PACKED 1000 NOTE RIM",
    "price": "₹46,800.00 \nOriginal price was: ₹46,800.00.\n₹26,910.00\nCurrent price is: ₹26,910.00.\n only.",
    "link": "https://coinbazzar.com/shop/note-bundles/2020-one-rupees-governor-atanu-chakraborty-rare-sealed-packed-1000-note-rim/",
    "image": "https://coinbazzar.com/wp-content/uploads/2026/04/IMG_20260414_130855.jpg-250x250.jpeg?crop=1"
  },
  {
    "name": "5 RUPEE PACKET TRACTOR ISSUE SERIAL NO. 746101",
    "price": "₹3,357.90 \nOriginal price was: ₹3,357.90.\n₹2,590.38\nCurrent price is: ₹2,590.38.\n only.",
    "link": "https://coinbazzar.com/shop/note-bundles/5-rupee-packet-tractor-issue-serial-no-746101/",
    "image": "https://coinbazzar.com/wp-content/uploads/2025/06/20250601_105024-250x250.jpg?crop=1"
  },
  {
    "name": "20 RS TELESCOPIC OLD ISSUE PACKET GEM UNC CONDITION STARTING 786601 TO 786700",
    "price": "₹11,512.80 \nOriginal price was: ₹11,512.80.\n₹9,594.00\nCurrent price is: ₹9,594.00.\n only.",
    "link": "https://coinbazzar.com/shop/note-bundles/20-rs-telescopic-old-issue-packet-gem-unc-condition-starting-786601-to-786700/",
    "image": "https://coinbazzar.com/wp-content/uploads/2025/03/IMG_20250318_222811-250x250.jpg?crop=1"
  },
  {
    "name": "VIET NAM 500 DONG RARE ( 100 NOTE ) SERIAL PACKET WITH FANCY NUMBER 786",
    "price": "₹4,797.00 \nOriginal price was: ₹4,797.00.\n₹1,918.80\nCurrent price is: ₹1,918.80.\n only.",
    "link": "https://coinbazzar.com/shop/note-bundles/viet-nam-500-dong-rare-100-note-serial-packet-with-fancy-number-786/",
    "image": "https://coinbazzar.com/wp-content/uploads/2025/09/WhatsApp-Image-2025-09-12-at-8.01.52-AM-250x250.jpeg?crop=1"
  },
  {
    "name": "Nigeria 5 Naira UNC Polymer (100 Note) Serial Packet with Fancy Number Ending 786",
    "price": "₹5,848.83 \nOriginal price was: ₹5,848.83.\n₹2,574.00\nCurrent price is: ₹2,574.00.\n only.",
    "link": "https://coinbazzar.com/shop/fancy-number-notes/nigeria-5-naira-unc-polymer-100-note-serial-packet-with-fancy-number-ending-786/",
    "image": "https://coinbazzar.com/wp-content/uploads/2026/04/IMG_20260415_134138370_HDR.jpg-250x250.jpeg?crop=1"
  },
  {
    "name": "10 RUPEE PACKET SERIAL NO. 071601-071700",
    "price": "₹2,686.32 \nOriginal price was: ₹2,686.32.\n₹2,110.68\nCurrent price is: ₹2,110.68.\n only.",
    "link": "https://coinbazzar.com/shop/note-bundles/10-rupee-packet-serial-no-071601-071700/",
    "image": "https://coinbazzar.com/wp-content/uploads/2025/09/20250905_125408-250x250.jpg?crop=1"
  },
  {
    "name": "786 Fancy Number 2 Rupees R.N Malhotra 100 Note Serial Packet",
    "price": "₹5,756.40 \nOriginal price was: ₹5,756.40.\n₹3,451.50\nCurrent price is: ₹3,451.50.\n only.",
    "link": "https://coinbazzar.com/shop/note-bundles/786-fancy-number-2-rupees-r-n-malhotra-100-note-serial-packet-4/",
    "image": "https://coinbazzar.com/wp-content/uploads/2025/11/WhatsApp-Image-2025-11-25-at-4.32.27-AM-250x250.jpeg?crop=1"
  },
  {
    "name": "Ten Rs Rare Pkt Maharana Pratap Ji 475 th Birth Aniversary Bombay Mint RBI Sealed Packed",
    "price": "₹6,236.10 \nOriginal price was: ₹6,236.10.\n₹3,357.90\nCurrent price is: ₹3,357.90.\n only.",
    "link": "https://coinbazzar.com/shop/coins/ten-rs-rare-pkt-maharana-pratap-ji-475-th-birth-aniversary-bombay-mint-rbi-sealed-packed-copy/",
    "image": "https://coinbazzar.com/wp-content/uploads/2025/06/IMG_20250617_074826-250x250.jpg?crop=1"
  },
  {
    "name": "Rs 20 RBI 100 Coin Seal 75 Year Of Independence Pouch India Issue 2022 Hyderabad Mint X Rare",
    "price": "₹6,552.00 \nOriginal price was: ₹6,552.00.\n₹6,552.00\nCurrent price is: ₹6,552.00.\n only.",
    "link": "https://coinbazzar.com/shop/akam/rs-20-rbi-100-coin-seal-75-year-of-independence-pouch-india-issue-2022-hyderabad-mint-x-rare/",
    "image": "https://coinbazzar.com/wp-content/uploads/2023/12/1-54-3-250x250.jpg?crop=1"
  },
  {
    "name": "Re 2 RBI 100 Coin 2017 Rbi Seal Pack Lot Mumbai Mint Drop Issue Unique and Rare",
    "price": "₹906.75 \nOriginal price was: ₹906.75.\n₹906.75\nCurrent price is: ₹906.75.\n only.",
    "link": "https://coinbazzar.com/shop/coins/re-2-rbi-100-coin-2017-rbi-seal-pack-lot-mumbai-mint-drop-issue-unique-and-rare/",
    "image": "https://coinbazzar.com/wp-content/uploads/2023/12/34E7B077-98D5-44EC-B783-620F36310492-250x250.jpeg?crop=1"
  },
  {
    "name": "5 RUPEES GANDHI GOVERNOR BIMAL JALAN RARE (1000 NOTE) RIM SEALED PACKET WITH TRIPLING NUMBER 676767",
    "price": "₹40,774.50 \nOriginal price was: ₹40,774.50.\n₹21,106.80\nCurrent price is: ₹21,106.80.\n only.",
    "link": "https://coinbazzar.com/shop/fancy-number-notes/5-rupees-gandhi-governor-bimal-jalan-rare-1000-note-rim-sealed-packet-with-tripling-number-676767/",
    "image": "https://coinbazzar.com/wp-content/uploads/2026/03/IMG_20260323_162821122.jpg-250x250.jpeg?crop=1"
  },
  {
    "name": "Rs 10 Rupee Definitive Issue Mumbai 2020 Extremely Unique and Rare Limited Issue Seal Pouch RBI",
    "price": "₹5,755.44 \nOriginal price was: ₹5,755.44.\n₹2,878.20\nCurrent price is: ₹2,878.20.\n only.",
    "link": "https://coinbazzar.com/shop/lots/rs-10-rupee-definitive-issue-mumbai-2020-extremely-unique-and-rare-limited-issue-seal-pouch-rbi/",
    "image": "https://coinbazzar.com/wp-content/uploads/2024/05/2020-Mumbai-250x250.jpg?crop=1"
  },
  {
    "name": "Rs 5 Definitive Issue 100 Coin Pouch RBI Seal Pouch Hyderabad Mint 2020 Unique and Rare",
    "price": "₹2,302.56 \nOriginal price was: ₹2,302.56.\n₹1,151.28\nCurrent price is: ₹1,151.28.\n only.",
    "link": "https://coinbazzar.com/shop/coins/rs-5-definitive-issue-100-coin-pouch-rbi-seal-pouch-hyderabad-mint-2020-unique-and-rare/",
    "image": "https://coinbazzar.com/wp-content/uploads/2025/08/Photoroom_20250815_125045-1-250x250.jpeg?crop=1"
  },
  {
    "name": "Re 1 British India Banknote 1940 Black Series King George VI Collectible Quality 728602 Burma overprint Unique and Rare Issue",
    "price": "₹5,756.40 \nOriginal price was: ₹5,756.40.\n₹2,878.20\nCurrent price is: ₹2,878.20.\n only.",
    "link": "https://coinbazzar.com/shop/british-india-notes/re-1-british-india-banknote-1940-black-series-king-george-vi-collectible-quality-728602-burma-overprint-unique-and-rare-issue-2/",
    "image": "https://coinbazzar.com/wp-content/uploads/2024/09/cf36cae0-aba3-43f0-8f48-33d3b63a787c-1-250x250.jpeg?crop=1"
  },
  {
    "name": "British India 10 Rupees George V Third Issue Signed By J.W.Kelly Serial no Q/34 507918 GEM UNC",
    "price": "₹58,500.00 \nOriginal price was: ₹58,500.00.\n₹35,100.00\nCurrent price is: ₹35,100.00.\n only.",
    "link": "https://coinbazzar.com/shop/british-india-notes/british-india-10-rupees-george-v/",
    "image": "https://coinbazzar.com/wp-content/uploads/2023/12/IMG_20230726_083258-250x250.jpg?crop=1"
  },
  {
    "name": "British India 1 ₹ note George vi Condition as imege Same and similar piece available",
    "price": "₹3,463.20 \nOriginal price was: ₹3,463.20.\n₹2,784.60\nCurrent price is: ₹2,784.60.\n only.",
    "link": "https://coinbazzar.com/shop/british-india-notes/british-india-1-%e2%82%b9-note-george-vi-condition-as-imege-same-and-similar-piece-available/",
    "image": "https://coinbazzar.com/wp-content/uploads/2025/11/IMG_20251121_170130-250x250.jpg?crop=1"
  },
  {
    "name": "British India Burma Overprint 1 Rupee 1940 CE Jones Signature Very Fine Note #2",
    "price": "₹2,877.24 \nOriginal price was: ₹2,877.24.\n₹2,397.54\nCurrent price is: ₹2,397.54.\n only.",
    "link": "https://coinbazzar.com/shop/british-india-notes/british-india-burma-overprint-1-rupee-1940-ce-jones-signature-very-fine-note-2/",
    "image": "https://coinbazzar.com/wp-content/uploads/2024/03/IMG_0030-250x250.jpg?crop=1"
  },
  {
    "name": "Re 1 British India Banknote 1940 Black Series King George VI Collectible Quality 942402 Burma Issue Unique and Rare Issue",
    "price": "₹5,756.40 \nOriginal price was: ₹5,756.40.\n₹2,878.20\nCurrent price is: ₹2,878.20.\n only.",
    "link": "https://coinbazzar.com/shop/british-india-notes/re-1-british-india-banknote-1940-black-series-king-george-vi-collectible-quality-942402-burma-issue-unique-and-rare-issue/",
    "image": "https://coinbazzar.com/wp-content/uploads/2024/09/68ac18cd-6daa-418f-9e0e-b7544681753a-250x250.jpeg?crop=1"
  },
  {
    "name": "🇬🇧BRITISH 🇮🇳INDIA RARE NOTE 5₹ SIGNATURE C. D.DESHMUKH. Front face rare Condition as image Same and similar piece available",
    "price": "₹14,391.00 \nOriginal price was: ₹14,391.00.\n₹12,088.44\nCurrent price is: ₹12,088.44.\n only.",
    "link": "https://coinbazzar.com/shop/british-india-notes/%f0%9f%87%ac%f0%9f%87%a7british-%f0%9f%87%ae%f0%9f%87%b3india-rare-note-5%e2%82%b9-signature-c-d-deshmukh-front-face-rare-condition-as-image-same-and-similar-piece-available/",
    "image": "https://coinbazzar.com/wp-content/uploads/2025/01/IMG_20250101_180547-250x250.jpg?crop=1"
  },
  {
    "name": "Heart Shape Diamond 90 Cent E Color Top Quality Collectible Antique Item Eco Friendly Unique and Rare",
    "price": "₹48,929.40 \nOriginal price was: ₹48,929.40.\n₹18,228.60\nCurrent price is: ₹18,228.60.\n only.",
    "link": "https://coinbazzar.com/shop/diamond/heart-shape-diamond-valentine-special-indian-origin-diamond-90-cent-e-color-top-quality-collectible-antique-item-eco-friendly/",
    "image": "https://coinbazzar.com/wp-content/uploads/2025/01/474229753_969784808380750_2428949389093055818_n-250x250.jpg?crop=1"
  },
  {
    "name": "Rare and Desirable 1.00 carat Asscher Shape Lab Grown Diamond Top Color Top Quality Exceptional Collectible Unique and Rare",
    "price": "₹239,850.00 \nOriginal price was: ₹239,850.00.\n₹37,416.60\nCurrent price is: ₹37,416.60.\n only.",
    "link": "https://coinbazzar.com/shop/diamond/rare-and-desirable-1-00-carat-asscher-shape-lab-grown-diamond-top-color-top-quality-exceptional-collectible-unique-and-rare/",
    "image": "https://coinbazzar.com/wp-content/uploads/2024/12/3822-250x250.jpg?crop=1"
  },
  {
    "name": "Heart Shape Diamond 90 Cent E Color Top Quality Collectible Antique Item Eco Friendly Unique and Rare",
    "price": "₹48,929.40 \nOriginal price was: ₹48,929.40.\n₹18,228.60\nCurrent price is: ₹18,228.60.\n only.",
    "link": "https://coinbazzar.com/shop/diamond/heart-shape-diamond-90-cent-e-color-top-quality-collectible-antique-item-eco-friendly-unique-and-rare/",
    "image": "https://coinbazzar.com/wp-content/uploads/2025/01/474229753_969784808380750_2428949389093055818_n-250x250.jpg?crop=1"
  },
  {
    "name": "Marquise Shape Lab Grown Diamond 20 pointer Top Color Top Quality Very Unique and Rare Top Collectible Piece",
    "price": "₹95,940.00 \nOriginal price was: ₹95,940.00.\n₹5,756.40\nCurrent price is: ₹5,756.40.\n only.",
    "link": "https://coinbazzar.com/shop/antique-items/marquise-shape-lab-grown-diamond-20-pointer-top-color-top-quality-very-unique-and-rare-top-collectible-piece-copy/",
    "image": "https://coinbazzar.com/wp-content/uploads/2025/08/Photoroom_20250803_073341-1-250x250.jpeg?crop=1"
  },
  {
    "name": "Marquise Shape Lab Grown Diamond 30 Cent Top Color Top Quality Very Unique and Rare Top Collectible Piece",
    "price": "₹66,198.60 \nOriginal price was: ₹66,198.60.\n₹11,512.80\nCurrent price is: ₹11,512.80.\n only.",
    "link": "https://coinbazzar.com/shop/antique-items/marquise-shape-lab-grown-diamond-30-cent-top-color-top-quality-very-unique-and-rare-top-collectible-piece/",
    "image": "https://coinbazzar.com/wp-content/uploads/2025/01/473668570_1252460365861216_2624099346408850808_n-250x250.jpg?crop=1"
  },
  {
    "name": "Pear Shape Lab Grown Diamond 1 Carat Fancy Intense Yellow Top Quality Top Color Very Unique and Rare Top Collectible Piece",
    "price": "₹239,850.00 \nOriginal price was: ₹239,850.00.\n₹40,294.80\nCurrent price is: ₹40,294.80.\n only.",
    "link": "https://coinbazzar.com/shop/diamond/pear-shape-lab-grown-diamond-1-carat-fancy-intense-yellow-top-quality-top-color-very-unique-and-rare-top-collectible-piece-2/",
    "image": "https://coinbazzar.com/wp-content/uploads/2024/12/3780-250x250.jpg?crop=1"
  },
  {
    "name": "Coinage of India British India – Republic Coins 1835 – 2025",
    "price": "₹1,439.10 \nOriginal price was: ₹1,439.10.\n₹1,053.00\nCurrent price is: ₹1,053.00.\n only.",
    "link": "https://coinbazzar.com/shop/books/coinage-of-india-british-india-republic-coins-1835-2025/",
    "image": "https://coinbazzar.com/wp-content/uploads/2025/11/L0008-250x250.jpg?crop=1"
  },
  {
    "name": "South Asian Coins And Paper Money Indian Edition Including Undivided India Prior To 1947 Ad",
    "price": "₹6,552.00 only.",
    "link": "https://coinbazzar.com/shop/books/south-asian-coins-and-paper-money-indian-edition-including-undivided-india-prior-to-1947-ad/",
    "image": "https://coinbazzar.com/wp-content/uploads/2023/12/C0001-250x250.jpg?crop=1"
  },
  {
    "name": "Coins of Hyderabad Mint coins and notes of Hyderabad State & Circulation Coins of India",
    "price": "₹994.50 only.",
    "link": "https://coinbazzar.com/shop/books/coins-of-hyderabad-mint-coins-and-notes-of-hyderabad-state-circulation-coins-of-india/",
    "image": "https://coinbazzar.com/wp-content/uploads/2023/12/R0013-250x250.jpg?crop=1"
  },
  {
    "name": "Corpus of Mughal Coins of India Vol-2 Silver & Gold Coins in the names of Jahangir and Nur Jahan (1605-1628)",
    "price": "₹2,340.00 only.",
    "link": "https://coinbazzar.com/shop/books/corpus-of-mughal-coins-of-india-vol-2-silver-gold-coins-in-the-names-of-jahangir-and-nur-jahan-1605-1628/",
    "image": "https://coinbazzar.com/wp-content/uploads/2024/05/R0018-250x250.jpg?crop=1"
  },
  {
    "name": "Republic Coins of India Vol.1 Definitive & Commemorative Coins Catalogue & Valuation 1947-2022",
    "price": "₹2,878.20 only.",
    "link": "https://coinbazzar.com/shop/books/republic-coins-of-india-vol-1-definitive-commemorative-coins-catalogue-valuation-1947-2022/",
    "image": "https://coinbazzar.com/wp-content/uploads/2024/10/republiccoinsofindia-250x250.jpg?crop=1"
  },
  {
    "name": "TRIBAL COINS OF ANCIENT INDIA by Devendra Handa",
    "price": "₹3,510.00 only.",
    "link": "https://coinbazzar.com/shop/books/tribal-coins-of-ancient-india-by-devendra-handa/",
    "image": "https://coinbazzar.com/wp-content/uploads/2023/12/H0004-250x250.jpg?crop=1"
  },
  {
    "name": "200 Rupees Year 2023 with GREEN Serial Number Error **RARE** Collectable Grade.",
    "price": "₹6,914.70 \nOriginal price was: ₹6,914.70.\n₹4,504.50\nCurrent price is: ₹4,504.50.\n only.",
    "link": "https://coinbazzar.com/shop/error-or-misprints-notes/200-rupees-year-2023-with-green-serial-number-error-rare-collectable-grade/",
    "image": "https://coinbazzar.com/wp-content/uploads/2025/12/Picsart_25-12-26_18-56-24-199-250x250.png?crop=1"
  },
  {
    "name": "Rs 20 India Banknote TRIPLING Number 10 Note Set Number 242424 Gem Unc Very Unique and Rare",
    "price": "₹2,878.20 \nOriginal price was: ₹2,878.20.\n₹1,439.10\nCurrent price is: ₹1,439.10.\n only.",
    "link": "https://coinbazzar.com/shop/error-or-misprints-notes/rs-20-india-banknote-tripling-number-10-note-set-number-242424-gem-unc-very-unique-and-rare/",
    "image": "https://coinbazzar.com/wp-content/uploads/2024/06/242424-250x250.jpeg?crop=1"
  },
  {
    "name": "SHIFTING ERROR NOTE 500 RUPEES GOVERNOR D. SUBBARAO RARE NOTE",
    "price": "₹4,797.00 \nOriginal price was: ₹4,797.00.\n₹3,357.90\nCurrent price is: ₹3,357.90.\n only.",
    "link": "https://coinbazzar.com/shop/error-or-misprints-notes/shifting-error-note-500-rupees-governor-d-subbarao-rare-note-2/",
    "image": "https://coinbazzar.com/wp-content/uploads/2026/03/IMG_20260306_0009-1-250x250.jpg?crop=1"
  },
  {
    "name": "RS 100 India Banknote Cut SHEET FOLD ERROR Gem Unc Very Unique and Rare",
    "price": "₹2,878.20 \nOriginal price was: ₹2,878.20.\n₹1,918.80\nCurrent price is: ₹1,918.80.\n only.",
    "link": "https://coinbazzar.com/shop/error-or-misprints-notes/rs-100-india-banknote-cut-sheet-fold-error-gem-unc-very-unique-and-rare/",
    "image": "https://coinbazzar.com/wp-content/uploads/2024/11/46392f09-c113-4201-a89e-9284adf6048f-250x250.jpeg?crop=1"
  },
  {
    "name": "50 Rupees URGIT PATEL Previous Issue “R” INSET MISSING Lower Side & INK Error and SEMI-FANCY Serial Numbers **RARE** Collectable Grade.",
    "price": "₹5,276.70 \nOriginal price was: ₹5,276.70.\n₹3,650.40\nCurrent price is: ₹3,650.40.\n only.",
    "link": "https://coinbazzar.com/shop/error-or-misprints-notes/50-rupees-urgit-patel-previous-issue-r-inset-missing-lower-side-ink-error-rare-collectable-grade/",
    "image": "https://coinbazzar.com/wp-content/uploads/2025/12/Picsart_25-12-26_18-55-58-573-250x250.png?crop=1"
  },
  {
    "name": "500 Rs Extremely Unique Error Governor YV Reddy GEM UNC Condition",
    "price": "₹2,064.63 only.",
    "link": "https://coinbazzar.com/shop/error-or-misprints-notes/500-rs-extremely-unique-error-governor-yv-reddy-gem-unc-condition/",
    "image": "https://coinbazzar.com/wp-content/uploads/2025/01/WhatsApp-Image-2025-01-23-at-23.19.43-1-250x250.jpeg?crop=1"
  },
  {
    "name": "The Kings Medal 1911-1912 Bronze Medalion London Country Council Award A.N. Eagle",
    "price": "₹5,265.00 \nOriginal price was: ₹5,265.00.\n₹5,265.00\nCurrent price is: ₹5,265.00.\n only.",
    "link": "https://coinbazzar.com/shop/medals/the-kings-medal-1911-1912-bronze-medalion-london-country-council-award-a-n-eagle/",
    "image": "https://coinbazzar.com/wp-content/uploads/2023/12/pal1-250x250.jpeg?crop=1"
  },
  {
    "name": "Antique 1906-1907 London Country Council Medal Badge Pin King Edward Vll Medal Lion",
    "price": "₹5,850.00 \nOriginal price was: ₹5,850.00.\n₹5,850.00\nCurrent price is: ₹5,850.00.\n only.",
    "link": "https://coinbazzar.com/shop/medals/antique-1906-1907-london-country-council-medal-badge-pin-king-edward-vll-medal-lion/",
    "image": "https://coinbazzar.com/wp-content/uploads/2023/12/811-250x250.jpeg?crop=1"
  },
  {
    "name": "1939-1947 Second World War George Six British India Named Medal #G22",
    "price": "₹672.75 \nOriginal price was: ₹672.75.\n₹672.75\nCurrent price is: ₹672.75.\n only.",
    "link": "https://coinbazzar.com/shop/medals/1939-1947-second-world-war-george-six-british-india-named-medal-g22/",
    "image": "https://coinbazzar.com/wp-content/uploads/2023/12/20-10-1-250x250.jpeg?crop=1"
  },
  {
    "name": "The St. John’s Ambulance Association Medal Awarded To 63187 G. S. Malhotra 1983 Medal",
    "price": "₹1,872.00 \nOriginal price was: ₹1,872.00.\n₹1,872.00\nCurrent price is: ₹1,872.00.\n only.",
    "link": "https://coinbazzar.com/shop/medals/the-st-johns-ambulance-association-medal-awarded-to-63187-g-s-malhotra-1983-%f0%9f%8f%85-medal/",
    "image": "https://coinbazzar.com/wp-content/uploads/2023/12/1-97-250x250.jpeg?crop=1"
  },
  {
    "name": "World War Miniture Medal 1914-1919 Brass Medal Small Medal",
    "price": "₹672.75 \nOriginal price was: ₹672.75.\n₹672.75\nCurrent price is: ₹672.75.\n only.",
    "link": "https://coinbazzar.com/shop/medals/worldwar-%f0%9f%8f%85-miniture-medal-1914-1919-brass-medal-small-medal-%f0%9f%8f%85/",
    "image": "https://coinbazzar.com/wp-content/uploads/2023/12/IMG_20210921_224054-250x250.jpg?crop=1"
  },
  {
    "name": "George And Mary Medal 🥇 Dated 1911 **scare** Poor Grade.",
    "price": "₹409.50 \nOriginal price was: ₹409.50.\n₹409.50\nCurrent price is: ₹409.50.\n only.",
    "link": "https://coinbazzar.com/shop/medals/george-and-mary-medal-%f0%9f%a5%87-dated-1911-scare-poor-grade/",
    "image": "https://coinbazzar.com/wp-content/uploads/2023/12/IMG_20210720_135556-250x250.jpg?crop=1"
  },
  {
    "name": "Rajasthani Handmade Horse🎠– Perfect for Decor & Gifting",
    "price": "₹575.64 \nOriginal price was: ₹575.64.\n₹268.63\nCurrent price is: ₹268.63.\n only.",
    "link": "https://coinbazzar.com/shop/antique-items/%f0%9f%a6%8c-rajasthani-handmade-horse-perfect-for-decor-gifting/",
    "image": "https://coinbazzar.com/wp-content/uploads/2025/11/Extremely-Rare-1-1-250x250.png?crop=1"
  },
  {
    "name": "Handicraft Big Size Barasingha Decoration Item Swamp Deer",
    "price": "₹1,918.80 \nOriginal price was: ₹1,918.80.\n₹383.76\nCurrent price is: ₹383.76.\n only.",
    "link": "https://coinbazzar.com/shop/antique-items/handicraft-big-size-barasingha-decoration-item-swamp-deer/",
    "image": "https://coinbazzar.com/wp-content/uploads/2025/10/14530D13-574E-4A74-834C-0763CF4E8A44-250x250.png?crop=1"
  },
  {
    "name": "Rajasthani Handmade 🎠Black Horse– Perfect for Decor & Gifting (1 pcs)",
    "price": "₹575.64 \nOriginal price was: ₹575.64.\n₹115.13\nCurrent price is: ₹115.13.\n only.",
    "link": "https://coinbazzar.com/shop/antique-items/rajasthani-handmade-%f0%9f%8e%a0black-horse-perfect-for-decor-gifting-1-pcs/",
    "image": "https://coinbazzar.com/wp-content/uploads/2025/11/Extremely-Rare-4-250x250.png?crop=1"
  },
  {
    "name": "Rajasthani Handmade 🎠 Horse– Perfect for Decor & Gifting (1 pcs)",
    "price": "₹575.64 \nOriginal price was: ₹575.64.\n₹115.13\nCurrent price is: ₹115.13.\n only.",
    "link": "https://coinbazzar.com/shop/antique-items/%f0%9f%8e%a0rajasthani-handmade-horse-perfect-for-decor-gifting-1-pcs/",
    "image": "https://coinbazzar.com/wp-content/uploads/2025/11/Extremely-Rare-2-250x250.png?crop=1"
  },
  {
    "name": "Rajasthani Handmade Black Elephant🐘– Perfect for Decor & Gifting (1 Pcs)",
    "price": "₹1,439.10 \nOriginal price was: ₹1,439.10.\n₹335.79\nCurrent price is: ₹335.79.\n only.",
    "link": "https://coinbazzar.com/shop/antique-items/rajasthani-handmade-black-elephant%f0%9f%90%98-perfect-for-decor-gifting-1-pcs/",
    "image": "https://coinbazzar.com/wp-content/uploads/2025/11/Extremely-Rare-5-250x250.png?crop=1"
  },
  {
    "name": "Rajasthani Handmade Blackbuck 🦌 – Perfect for Decor & Gifting",
    "price": "₹575.64 \nOriginal price was: ₹575.64.\n₹287.82\nCurrent price is: ₹287.82.\n only.",
    "link": "https://coinbazzar.com/shop/antique-items/%f0%9f%a6%8c-rajasthani-handmade-solid-deer-perfect-for-decor-gifting/",
    "image": "https://coinbazzar.com/wp-content/uploads/2025/11/15-250x250.png?crop=1"
  },
  {
    "price": "₹1,918.80 \nOriginal price was: ₹1,918.80.\n₹287.82\nCurrent price is: ₹287.82.\n only.",
    "image": "https://coinbazzar.com/wp-content/uploads/2025/07/Great-Britain-5-Pence-Banknote-1972-P-M47-UNC-250x250.jpg?crop=1"
  },
  {
    "price": "₹28,782.00 \nOriginal price was: ₹28,782.00.\n₹19,188.00\nCurrent price is: ₹19,188.00.\n only.",
    "image": "https://coinbazzar.com/wp-content/uploads/2025/09/PMG2436169-064_REV-250x250.jpg?crop=1"
  },
  {
    "price": "₹1,918.80 \nOriginal price was: ₹1,918.80.\n₹287.82\nCurrent price is: ₹287.82.\n only.",
    "image": "https://coinbazzar.com/wp-content/uploads/2025/06/KYRG7U-250x250.jpg?crop=1"
  },
  {
    "price": "₹1,918.80 \nOriginal price was: ₹1,918.80.\n₹191.88\nCurrent price is: ₹191.88.\n only.",
    "image": "https://coinbazzar.com/wp-content/uploads/2025/07/Tajikistan-200-Rubles-1994-P-7-UNC-250x250.jpg?crop=1"
  },
  {
    "price": "₹4,797.00 \nOriginal price was: ₹4,797.00.\n₹702.00\nCurrent price is: ₹702.00.\n only.",
    "image": "https://coinbazzar.com/wp-content/uploads/2026/04/IMG_3940-Photoroom-250x250.jpeg?crop=1"
  },
  {
    "price": "₹4,797.00 \nOriginal price was: ₹4,797.00.\n₹1,726.92\nCurrent price is: ₹1,726.92.\n only.",
    "image": "https://coinbazzar.com/wp-content/uploads/2025/09/Ecuador-20-Sucres-Banknote-1988-P-121A-UNC_1-250x250.jpg?crop=1"
  }
];

function parsePrice(priceStr) {
  // Extract all currency values
  const matches = priceStr.match(/₹[\d,.]+/g);
  if (!matches) return { current: priceStr, original: undefined };
  
  let current, original;
  
  if (priceStr.includes("Current price is:")) {
    const currentMatch = priceStr.match(/Current price is: ₹([\d,.]+)/);
    if (currentMatch) current = `₹${currentMatch[1]}`;
    
    const originalMatch = priceStr.match(/Original price was: ₹([\d,.]+)/);
    if (originalMatch) original = `₹${originalMatch[1]}`;
  }
  
  if (!current) {
    current = matches[matches.length - 1];
  }
  
  if (!original && matches.length > 1) {
    original = matches[0];
  }

  // Clean trailing dots
  if (current && current.endsWith('.')) current = current.slice(0, -1);
  if (original && original.endsWith('.')) original = original.slice(0, -1);

  return { current, original };
}

function getCategory(link, name) {
  if (!link) return "World Note";
  const url = link.toLowerCase();
  
  if (url.includes('akam')) return "AKAM";
  if (url.includes('ancient-coins')) return "Ancient Coins";
  if (url.includes('antique-items')) return "Antique Items";
  if (url.includes('birthday-notes')) return "Birthday Notes";
  if (url.includes('books')) return "Books";
  if (url.includes('british-india-coins')) return "British India Coins";
  if (url.includes('british-india-notes')) return "British India Notes";
  if (url.includes('coin-notes-sets')) return "Coin & Notes Sets";
  if (url.includes('commemorative-coins')) return "Commemorative Coins";
  if (url.includes('diamond')) return "Diamond";
  if (url.includes('error-coins')) return "Error Coins";
  if (url.includes('error-or-misprints-notes')) return "Error or Misprints Notes";
  if (url.includes('fancy-number-notes')) return "Fancy Number Notes";
  if (url.includes('gold-coins-and-bars')) return "Gold Coins and Bars";
  if (url.includes('graded-coins')) return "Graded Coins";
  if (url.includes('graded-notes')) return "Graded Notes";
  if (url.includes('lots')) return "Lots";
  if (url.includes('medals')) return "Medals";
  if (url.includes('mughal-coins')) return "Mughal Coins";
  if (url.includes('mumbai-mint-coins')) return "Mumbai Mint Coins";
  if (url.includes('note-bundles')) return "Note Bundles";
  if (url.includes('portuguese-india')) return "Portuguese India";
  if (url.includes('republic-india-notes')) return "Republic India Notes";
  if (url.includes('republic-india-coins')) return "Republic India Coins";
  if (url.includes('rim')) return "Rim";
  if (url.includes('sealed-pack-coins')) return "Sealed Packed RBI Pouches";
  if (url.includes('unc-proof-set')) return "Unc Proof Set";
  if (url.includes('world-coins')) return "World Coins";
  if (url.includes('world-note')) return "World Note";
  if (url.includes('925-silver-jewellery')) return "925 Silver Jewellery";
  if (url.includes('/shop/coins/')) {
     if (name && (name.includes("George") || name.includes("Victoria") || name.includes("William"))) return "British India Coins";
     return "Republic India Coins";
  }
  
  return "World Note";
}

const processedData = rawData.map(item => {
  const { current, original } = parsePrice(item.price || "");
  const category = getCategory(item.link, item.name);
  
  let discount = undefined;
  if (current && original) {
    const currVal = parseFloat(current.replace(/[₹,]/g, ''));
    const origVal = parseFloat(original.replace(/[₹,]/g, ''));
    if (origVal > currVal) {
      discount = `-${Math.round((1 - currVal / origVal) * 100)}%`;
    }
  }

  return {
    name: item.name || "Collector Item",
    price: current,
    originalPrice: original,
    discount: discount,
    image: item.image,
    link: item.link || "#",
    category: category
  };
});

const content = `export interface ProductData {
  name: string;
  price: string;
  originalPrice?: string;
  discount?: string;
  badge?: string;
  image: string;
  hoverImage?: string;
  link: string;
  category: string;
}

export const allProducts: ProductData[] = ${JSON.stringify(processedData, null, 2)};

export const getAllCategories = () => {
  const categories = new Set(allProducts.map((p) => p.category));
  return Array.from(categories).sort();
};

export const getProductsByCategoryCount = () => {
  const counts: Record<string, number> = {};
  allProducts.forEach((p) => {
    counts[p.category] = (counts[p.category] || 0) + 1;
  });
  return counts;
};
`;

fs.writeFileSync('c:/Users/krish/Desktop/coinbase/coinbase-app/app/data/allProducts.ts', content);
console.log("Successfully updated allProducts.ts");
