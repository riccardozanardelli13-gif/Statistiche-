// Modifica qui. Loghi: logos/noi.png, logos/piovese.png, logos/v-padova.png ...
window.NOI='La mia squadra'; window.CAMPIONATO='Campionato';
window.CALENDARIO=`2026-10-10 18:00 C A.L.BA 2015
2026-10-17 16:30 T Piovese
2026-10-24 18:00 C Mba
2026-10-31 16:00 T Villafranca
2026-11-07 18:00 C V. Padova
2026-11-15 11:00 T H. Padova
2026-11-21 18:00 C Orange 1
2026-11-29 11:00 T Vigodarzere
2026-12-13 11:30 T P. Padova
2026-12-17 19:10 C SportSchool
2026-12-20 16:00 C Vicenza
2027-01-09 18:30 T A.L.BA 2015
2027-01-17 15:00 C Piovese
2027-01-23 16:00 T Mba
2027-01-30 18:00 C Villafranca
2027-02-13 17:30 T V. Padova
2027-02-21 11:30 C H. Padova
2027-02-28 10:30 T Orange 1
2027-03-06 18:00 C Vigodarzere
2027-03-14 15:00 T SportSchool
2027-03-21 11:30 C P. Padova
2027-04-04 11:15 T Vicenza`.split('\n').map(r=>{const [d,h,c,...n]=r.split(' '),avv=n.join(' ');return{id:d,ora:h,casa:c==='C'?window.NOI:avv,ospiti:c==='C'?avv:window.NOI,luogo:c==='C'?'In casa':'In trasferta'}});
window.CLASSIFICA=[ /* ['Piovese',vinte,perse], */ ];
