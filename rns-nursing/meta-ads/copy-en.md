# RNS College of Nursing: Meta ad copy (English)

Pairs with the creatives in `out/en/`. Each static concept has three files:
`_fd` 1080×1350 (feed 4:5, use this one first), `_sq` 1080×1080 (feed 1:1), `_st` 1080×1920 (Stories/Reels 9:16).
Videos are in `out/en/video/`: `reel_9x16.mp4` (Reels/Stories) and `reel_4x5.mp4` (feed), 23 s each.

Every ad runs as click-to-WhatsApp, so the Meta button is **Send WhatsApp message**.
The phone number on every creative is **+91 99640 06920**, taken from rnsnursingcollege.com. If the head-office WhatsApp line is different, change `PHONE` in `creatives.html` and `reel.html` and re-render.

| File | Concept | Plan move | Best states | When |
|------|---------|-----------|-------------|------|
| `adm` | Admissions open: B.Sc + GNM | General | All | Feb–Oct |
| `bsc` | B.Sc Nursing, INC approved | Recognition proof | All | Feb–Sep |
| `gnm` | G.N.M | GNM for 12th pass-outs | Jharkhand, Tripura, Nagaland | Aug–Oct |
| `neet` | NEET score not enough for MBBS? | NEET backup | Assam, Manipur, Kerala | Apr–Jul |
| `campus` | Study B.Sc Nursing & GNM | Recognition proof | West Bengal, Assam | All year |
| `fee` | One fee. Zero capitation. | All-in price | West Bengal, Jharkhand | All year |
| `par` | Dear Parents, your daughter is safe | Distance feels safe | All (parents 35–55) | All year |
| `car` | From Murudeshwar to Ireland | Career path | Kerala, Manipur | All year |
| `reel` | 23 s campus Reel | Awareness | All | All year |

---

### adm · Admissions open
- **Primary text:** Admissions are open for the 2027–28 batch of B.Sc Nursing and GNM at RNS College of Nursing, Murudeshwar. INC approved, recognised by KSNC, affiliated to RGUHS. Call or WhatsApp us for eligibility, fees and hostel details.
- **Headline:** Admissions Open: B.Sc Nursing & GNM
- **Description:** INC · KSNC · RGUHS

### bsc · B.Sc Nursing
- **Primary text:** Become a registered nurse with a 4-year B.Sc Nursing degree from RGUHS. INC approved, girls' hostel on campus, and hostel and food in one fee. 12th PCB students can apply for 2027–28.
- **Headline:** B.Sc Nursing 2027–28: INC Approved
- **Description:** 4-year degree · RGUHS

### gnm · G.N.M
- **Primary text:** GNM admissions are open for 2027–28. A 3-year General Nursing & Midwifery diploma, recognised by INC and KSNC, with an all-inclusive fee you can pay in instalments. WhatsApp us to check your eligibility.
- **Headline:** GNM Admissions Open: 2027–28
- **Description:** 3-year diploma · 12th pass

### neet · NEET backup
- **Primary text:** NEET score not enough for MBBS? Don't drop a year. B.Sc Nursing is a 4-year RGUHS degree that leads to careers in hospitals across India and abroad. Talk to our counsellor on WhatsApp today.
- **Headline:** Don't Drop a Year. Choose B.Sc Nursing.
- **Description:** For 12th PCB students

### campus · Study B.Sc Nursing & GNM
- **Primary text:** Study B.Sc Nursing or GNM at RNS College of Nursing, Murudeshwar, training nurses since 2005. INC approved, RGUHS affiliated, with a girls' hostel on campus and a 24×7 parent hotline.
- **Headline:** Nursing Education Since 2005
- **Description:** INC approved · RGUHS affiliated

### fee · One fee
- **Primary text:** One fee covers tuition, hostel, food and exams. Zero capitation, no hidden charges, and easy instalments. WhatsApp "FEE" to get the full 2027 fee sheet for B.Sc Nursing and GNM.
- **Headline:** One Fee. Zero Capitation.
- **Description:** WhatsApp "FEE" for the fee sheet

### par · Parents
- **Primary text:** Dear parents, your daughter is safe with us. Girls' hostel with wardens, CCTV across campus, a fixed curfew, a 24×7 parent hotline, regional food every week, and staff who speak Hindi and Bengali. Book a live video tour of the campus.
- **Headline:** Book a Live Video Campus Tour
- **Description:** Girls' hostel · 24×7 parent hotline

### car · Careers
- **Primary text:** From Murudeshwar to Ireland. Our alumni work as nurses in India and abroad: Devika Mohan is an advanced practice nurse in Ireland, and Deeksha Gouda is a staff nurse at Kasturba Hospital, Manipal. Start your nursing career with us.
- **Headline:** From Murudeshwar to Ireland
- **Description:** B.Sc Nursing & GNM · 2027–28

### reel · 23 s Reel
- **Primary text:** Dream of becoming a nurse? See RNS College of Nursing, Murudeshwar: INC approved, hands-on clinical training, a safe girls' hostel and one all-in fee. Admissions are open for 2027–28. Call or WhatsApp +91 99640 06920.
- **Headline:** Admissions Open: B.Sc Nursing & GNM
- **Audio:** original 92 BPM dhol-pop instrumental (`music.wav`, made by `music.py`), timed so every cut lands on a downbeat and the drop hits on the end card. It was composed for this ad, so there is nothing to license. Upload the MP4 as is; do not add Meta library music on top.

---

## Check before these go live

- [ ] **Phone line:** +91 99640 06920 is the right number for calls and WhatsApp, and someone answers it.
- [ ] **Hostel and safety:** wardens, CCTV, curfew, a 24×7 parent hotline, regional food and Hindi/Bengali-speaking staff all exist (`par`, `campus`, `reel`).
- [ ] **Fee sheet:** the all-inclusive fee and instalment plan are ready to send when someone WhatsApps "FEE" (`fee`).
- [ ] **GNM eligibility:** "12th pass" matches the KSDNEB rule for out-of-state students (`gnm`, `adm`).
- [ ] **Consent:** the students in the cutouts (lab photos) and the alumni shown (Saranya K., Devika Mohan, Deeksha Gouda) have agreed to appear in paid ads.
- [ ] **Approval wording:** INC "approved", KSNC "recognised", RGUHS "affiliated" match the current letters.
