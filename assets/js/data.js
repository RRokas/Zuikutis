/* Pavyzdiniai (išgalvoti) duomenys demonstracijai. Sugeneruota: node tools/generate-data.mjs */
window.ZUIKUTIS_DATA = {
  "generated": "2026-12-06",
  "studio": {
    "name": "Ikimokyklinio ugdymo studija Ukmergėje – „Zuikutis“",
    "phone": "+370 615 59 255",
    "phoneHref": "+37061559255",
    "city": "Ukmergė",
    "facebook": "https://www.facebook.com/people/Ikimokyklinio-ugdymo-studija-Ukmerg%C4%97je-Zuikutis/100057302566283/"
  },
  "feeMonth": {
    "label": "gruodžio",
    "acc": "gruodį",
    "name": "Gruodis",
    "amount": 60
  },
  "currentYear": "2026-2027",
  "years": [
    {
      "id": "2026-2027",
      "label": "2026–2027 m. m.",
      "status": "Vyksta dabar",
      "note": "Mokslo metai prasidėjo rugsėjo 7 d. Prisijungti galima bet kada, jei grupėje yra laisva vieta."
    },
    {
      "id": "2027-2028",
      "label": "2027–2028 m. m.",
      "status": "Išankstinė registracija",
      "note": "Užsiėmimai prasidės 2027 m. rugsėjį. Tvarkaraštis – preliminarus."
    }
  ],
  "groups": [
    {
      "id": "boruzeles",
      "name": "Boružėlės",
      "type": "Penkiamečių grupė",
      "short": "Penkiamečiai",
      "icon": "ladybug",
      "color": "red",
      "days": "Pirmadieniais ir trečiadieniais",
      "time": "16.30–17.45",
      "years": {
        "2026-2027": {
          "birthYear": 2021,
          "capacity": 14
        },
        "2027-2028": {
          "birthYear": 2022,
          "capacity": 14,
          "reserved": 5,
          "reservedNote": "5 vietos jau užimtos išankstinės registracijos metu"
        }
      }
    },
    {
      "id": "saulutes",
      "name": "Saulutės",
      "type": "Priešmokyklinukų grupė",
      "short": "Priešmokyklinukai",
      "icon": "sun",
      "color": "yellow",
      "days": "Pirmadieniais ir trečiadieniais",
      "time": "18.00–19.15",
      "years": {
        "2026-2027": {
          "birthYear": 2020,
          "capacity": 16
        },
        "2027-2028": {
          "birthYear": 2021,
          "capacity": 16,
          "reserved": 13,
          "reservedNote": "11 vietų užima tęsiantys Boružėlių vaikučiai, dar 2 – išankstinė registracija"
        }
      }
    },
    {
      "id": "drugeliai",
      "name": "Drugeliai",
      "type": "Priešmokyklinukų grupė",
      "short": "Priešmokyklinukai",
      "icon": "butterfly",
      "color": "blue",
      "days": "Antradieniais ir ketvirtadieniais",
      "time": "17.00–18.15",
      "years": {
        "2026-2027": {
          "birthYear": 2020,
          "capacity": 16
        },
        "2027-2028": {
          "birthYear": 2021,
          "capacity": 16,
          "reserved": 4,
          "reservedNote": "4 vietos jau užimtos išankstinės registracijos metu"
        }
      }
    }
  ],
  "children": [
    {
      "id": "v01",
      "firstName": "Markas",
      "lastName": "Marcinkevičius",
      "gender": "m",
      "birthDate": "2021-05-20",
      "groupId": "boruzeles",
      "since": "2026-09-07",
      "parents": [
        {
          "name": "Agnė Marcinkevičienė",
          "relation": "Mama",
          "phone": "+370 688 88211",
          "email": "a.marcinkeviciene@yahoo.com"
        },
        {
          "name": "Laurynas Marcinkevičius",
          "relation": "Tėtis",
          "phone": "+370 666 35305",
          "email": "laurynasmarcinkevicius@inbox.lt"
        }
      ],
      "pickup": [
        "Mama",
        "Tėtis"
      ],
      "allergies": "",
      "notes": "Kairiarankis – sodinti prie stalo kairėje pusėje.",
      "photoConsent": true,
      "paid": true,
      "attendance": {
        "attended": 8,
        "total": 9
      }
    },
    {
      "id": "v02",
      "firstName": "Lėja",
      "lastName": "Čepulytė",
      "gender": "f",
      "birthDate": "2021-02-20",
      "groupId": "boruzeles",
      "since": "2026-09-07",
      "parents": [
        {
          "name": "Evaldas Čepulis",
          "relation": "Tėtis",
          "phone": "+370 682 66937",
          "email": "evaldas.cepulis25@gmail.com"
        },
        {
          "name": "Ieva Čepulienė",
          "relation": "Mama",
          "phone": "+370 609 54977",
          "email": "i.cepuliene@yahoo.com"
        }
      ],
      "pickup": [
        "Tėtis",
        "Mama",
        "Močiutė Janina"
      ],
      "allergies": "",
      "notes": "",
      "photoConsent": true,
      "paid": true,
      "attendance": {
        "attended": 9,
        "total": 9
      }
    },
    {
      "id": "v03",
      "firstName": "Emilis",
      "lastName": "Pakalnis",
      "gender": "m",
      "birthDate": "2021-06-12",
      "groupId": "boruzeles",
      "since": "2026-09-07",
      "parents": [
        {
          "name": "Dovilė Pakalnienė",
          "relation": "Mama",
          "phone": "+370 637 29053",
          "email": "dovile.pakalniene@gmail.com"
        },
        {
          "name": "Vytautas Pakalnis",
          "relation": "Tėtis",
          "phone": "+370 635 86920",
          "email": ""
        }
      ],
      "pickup": [
        "Mama",
        "Tėtis"
      ],
      "allergies": "",
      "notes": "Lanko logopedą, namuose mokosi tarti „r“.",
      "photoConsent": true,
      "paid": true,
      "attendance": {
        "attended": 8,
        "total": 9
      }
    },
    {
      "id": "v04",
      "firstName": "Emilija",
      "lastName": "Morkūnaitė",
      "gender": "f",
      "birthDate": "2021-12-31",
      "groupId": "boruzeles",
      "since": "2026-09-07",
      "parents": [
        {
          "name": "Lina Morkūnienė",
          "relation": "Mama",
          "phone": "+370 612 13996",
          "email": "lina.morkuniene@gmail.com"
        },
        {
          "name": "Regina Morkūnienė",
          "relation": "Močiutė",
          "phone": "+370 637 86287",
          "email": ""
        }
      ],
      "pickup": [
        "Mama",
        "Močiutė Regina"
      ],
      "allergies": "",
      "notes": "",
      "photoConsent": false,
      "paid": true,
      "attendance": {
        "attended": 9,
        "total": 9
      }
    },
    {
      "id": "v05",
      "firstName": "Lukas",
      "lastName": "Laurinavičius",
      "gender": "m",
      "birthDate": "2021-04-20",
      "groupId": "boruzeles",
      "since": "2026-09-07",
      "parents": [
        {
          "name": "Indrė Laurinavičienė",
          "relation": "Mama",
          "phone": "+370 697 96611",
          "email": "indre.laurinaviciene@gmail.com"
        },
        {
          "name": "Laurynas Laurinavičius",
          "relation": "Tėtis",
          "phone": "+370 677 96384",
          "email": "laurynaslaurinavicius@inbox.lt"
        }
      ],
      "pickup": [
        "Mama",
        "Tėtis"
      ],
      "allergies": "",
      "notes": "",
      "photoConsent": true,
      "paid": true,
      "attendance": {
        "attended": 7,
        "total": 9
      }
    },
    {
      "id": "v06",
      "firstName": "Nėja",
      "lastName": "Paulauskaitė",
      "gender": "f",
      "birthDate": "2021-09-14",
      "groupId": "boruzeles",
      "since": "2026-09-07",
      "parents": [
        {
          "name": "Kristina Paulauskienė",
          "relation": "Mama",
          "phone": "+370 624 30804",
          "email": "k.paulauskiene@yahoo.com"
        },
        {
          "name": "Laurynas Paulauskas",
          "relation": "Tėtis",
          "phone": "+370 623 38031",
          "email": "laurynaspaulauskas@inbox.lt"
        }
      ],
      "pickup": [
        "Mama",
        "Tėtis"
      ],
      "allergies": "",
      "notes": "",
      "photoConsent": true,
      "paid": true,
      "attendance": {
        "attended": 9,
        "total": 9
      }
    },
    {
      "id": "v07",
      "firstName": "Majus",
      "lastName": "Šimkus",
      "gender": "m",
      "birthDate": "2021-06-06",
      "groupId": "boruzeles",
      "since": "2026-09-07",
      "parents": [
        {
          "name": "Aistė Šimkienė",
          "relation": "Mama",
          "phone": "+370 689 89895",
          "email": "aistesimkiene@inbox.lt"
        },
        {
          "name": "Arūnas Šimkus",
          "relation": "Tėtis",
          "phone": "+370 680 62932",
          "email": "arunassimkus@inbox.lt"
        }
      ],
      "pickup": [
        "Mama",
        "Tėtis"
      ],
      "allergies": "",
      "notes": "",
      "photoConsent": true,
      "paid": true,
      "attendance": {
        "attended": 6,
        "total": 9
      }
    },
    {
      "id": "v08",
      "firstName": "Saulė",
      "lastName": "Gudaitytė",
      "gender": "f",
      "birthDate": "2021-09-27",
      "groupId": "boruzeles",
      "since": "2026-09-07",
      "parents": [
        {
          "name": "Inga Gudaitienė",
          "relation": "Mama",
          "phone": "+370 601 29781",
          "email": "i.gudaitiene@yahoo.com"
        },
        {
          "name": "Donatas Gudaitis",
          "relation": "Tėtis",
          "phone": "+370 642 52979",
          "email": ""
        }
      ],
      "pickup": [
        "Mama",
        "Tėtis"
      ],
      "allergies": "",
      "notes": "",
      "photoConsent": true,
      "paid": false,
      "attendance": {
        "attended": 8,
        "total": 9
      }
    },
    {
      "id": "v09",
      "firstName": "Vakaris",
      "lastName": "Kazlauskas",
      "gender": "m",
      "birthDate": "2021-12-18",
      "groupId": "boruzeles",
      "since": "2026-09-07",
      "parents": [
        {
          "name": "Asta Kazlauskienė",
          "relation": "Mama",
          "phone": "+370 608 94519",
          "email": "a.kazlauskiene@yahoo.com"
        }
      ],
      "pickup": [
        "Mama"
      ],
      "allergies": "",
      "notes": "",
      "photoConsent": true,
      "paid": true,
      "attendance": {
        "attended": 9,
        "total": 9
      }
    },
    {
      "id": "v10",
      "firstName": "Lukrecija",
      "lastName": "Jasiulytė",
      "gender": "f",
      "birthDate": "2021-05-13",
      "groupId": "boruzeles",
      "since": "2026-09-07",
      "parents": [
        {
          "name": "Aistė Jasiulienė",
          "relation": "Mama",
          "phone": "+370 699 19713",
          "email": "aiste.jasiuliene33@gmail.com"
        },
        {
          "name": "Arūnas Jasiulis",
          "relation": "Tėtis",
          "phone": "+370 676 27142",
          "email": "a.jasiulis@yahoo.com"
        }
      ],
      "pickup": [
        "Mama",
        "Tėtis"
      ],
      "allergies": "",
      "notes": "",
      "photoConsent": true,
      "paid": true,
      "attendance": {
        "attended": 7,
        "total": 9
      }
    },
    {
      "id": "v11",
      "firstName": "Titas",
      "lastName": "Valaitis",
      "gender": "m",
      "birthDate": "2021-07-05",
      "groupId": "boruzeles",
      "since": "2026-09-07",
      "parents": [
        {
          "name": "Laura Valaitienė",
          "relation": "Mama",
          "phone": "+370 605 68111",
          "email": "l.valaitiene@yahoo.com"
        },
        {
          "name": "Aurimas Valaitis",
          "relation": "Tėtis",
          "phone": "+370 698 22303",
          "email": ""
        }
      ],
      "pickup": [
        "Mama",
        "Tėtis"
      ],
      "allergies": "Medus",
      "notes": "",
      "photoConsent": false,
      "paid": true,
      "attendance": {
        "attended": 8,
        "total": 9
      }
    },
    {
      "id": "v12",
      "firstName": "Rugilė",
      "lastName": "Kubiliūtė",
      "gender": "f",
      "birthDate": "2021-08-14",
      "groupId": "boruzeles",
      "since": "2026-09-07",
      "parents": [
        {
          "name": "Viktorija Kubilienė",
          "relation": "Mama",
          "phone": "+370 695 46804",
          "email": "viktorijakubiliene@inbox.lt"
        },
        {
          "name": "Paulius Kubilius",
          "relation": "Tėtis",
          "phone": "+370 699 93429",
          "email": "paulius.kubilius@gmail.com"
        }
      ],
      "pickup": [
        "Mama",
        "Tėtis",
        "Močiutė Danutė"
      ],
      "allergies": "Laktozė",
      "notes": "",
      "photoConsent": true,
      "paid": true,
      "attendance": {
        "attended": 9,
        "total": 9
      }
    },
    {
      "id": "v13",
      "firstName": "Arnas",
      "lastName": "Milašius",
      "gender": "m",
      "birthDate": "2021-11-22",
      "groupId": "boruzeles",
      "since": "2026-11-03",
      "parents": [
        {
          "name": "Gintarė Milašienė",
          "relation": "Mama",
          "phone": "+370 627 81573",
          "email": "gintare.milasiene8@gmail.com"
        }
      ],
      "pickup": [
        "Mama"
      ],
      "allergies": "",
      "notes": "Šeima kalba ir angliškai.",
      "photoConsent": true,
      "paid": true,
      "attendance": {
        "attended": 8,
        "total": 9
      }
    },
    {
      "id": "v14",
      "firstName": "Ugnė",
      "lastName": "Sakalauskaitė",
      "gender": "f",
      "birthDate": "2020-08-15",
      "groupId": "saulutes",
      "since": "2025-09-08",
      "parents": [
        {
          "name": "Vaida Sakalauskienė",
          "relation": "Mama",
          "phone": "+370 654 12190",
          "email": "vaida.sakalauskiene@gmail.com"
        },
        {
          "name": "Vaidas Sakalauskas",
          "relation": "Tėtis",
          "phone": "+370 602 91512",
          "email": "v.sakalauskas@yahoo.com"
        }
      ],
      "pickup": [
        "Mama",
        "Tėtis"
      ],
      "allergies": "",
      "notes": "Labai mėgsta piešti ir lipdyti.",
      "photoConsent": true,
      "paid": true,
      "attendance": {
        "attended": 9,
        "total": 9
      }
    },
    {
      "id": "v15",
      "firstName": "Gabrielius",
      "lastName": "Petrauskas",
      "gender": "m",
      "birthDate": "2020-03-24",
      "groupId": "saulutes",
      "since": "2025-09-08",
      "parents": [
        {
          "name": "Vytautas Petrauskas",
          "relation": "Tėtis",
          "phone": "+370 628 17850",
          "email": ""
        },
        {
          "name": "Neringa Petrauskienė",
          "relation": "Mama",
          "phone": "+370 648 13300",
          "email": "neringa.petrauskiene@gmail.com"
        }
      ],
      "pickup": [
        "Tėtis",
        "Mama",
        "Močiutė Danutė"
      ],
      "allergies": "",
      "notes": "",
      "photoConsent": true,
      "paid": true,
      "attendance": {
        "attended": 9,
        "total": 9
      }
    },
    {
      "id": "v16",
      "firstName": "Marija",
      "lastName": "Tamošiūnaitė",
      "gender": "f",
      "birthDate": "2020-03-09",
      "groupId": "saulutes",
      "since": "2025-09-08",
      "parents": [
        {
          "name": "Vaida Tamošiūnienė",
          "relation": "Mama",
          "phone": "+370 615 43242",
          "email": "v.tamosiuniene@yahoo.com"
        },
        {
          "name": "Mindaugas Tamošiūnas",
          "relation": "Tėtis",
          "phone": "+370 656 13076",
          "email": "m.tamosiunas@yahoo.com"
        }
      ],
      "pickup": [
        "Mama",
        "Tėtis"
      ],
      "allergies": "",
      "notes": "",
      "photoConsent": true,
      "paid": true,
      "attendance": {
        "attended": 6,
        "total": 9
      }
    },
    {
      "id": "v17",
      "firstName": "Kajus",
      "lastName": "Jankauskas",
      "gender": "m",
      "birthDate": "2020-02-22",
      "groupId": "saulutes",
      "since": "2025-09-08",
      "parents": [
        {
          "name": "Viktorija Jankauskienė",
          "relation": "Mama",
          "phone": "+370 656 60043",
          "email": "v.jankauskiene@yahoo.com"
        },
        {
          "name": "Saulius Jankauskas",
          "relation": "Tėtis",
          "phone": "+370 635 47642",
          "email": ""
        }
      ],
      "pickup": [
        "Mama",
        "Tėtis",
        "Teta Agnė"
      ],
      "allergies": "",
      "notes": "",
      "photoConsent": true,
      "paid": true,
      "attendance": {
        "attended": 9,
        "total": 9
      }
    },
    {
      "id": "v18",
      "firstName": "Ema",
      "lastName": "Kavaliauskaitė",
      "gender": "f",
      "birthDate": "2020-02-07",
      "groupId": "saulutes",
      "since": "2026-09-07",
      "parents": [
        {
          "name": "Giedrė Kavaliauskienė",
          "relation": "Mama",
          "phone": "+370 652 89381",
          "email": "giedre.kavaliauskiene@gmail.com"
        },
        {
          "name": "Aldona Kavaliauskienė",
          "relation": "Močiutė",
          "phone": "+370 674 81188",
          "email": ""
        }
      ],
      "pickup": [
        "Mama",
        "Močiutė Aldona"
      ],
      "allergies": "",
      "notes": "",
      "photoConsent": true,
      "paid": true,
      "attendance": {
        "attended": 9,
        "total": 9
      }
    },
    {
      "id": "v19",
      "firstName": "Benas",
      "lastName": "Ramanauskas",
      "gender": "m",
      "birthDate": "2020-11-28",
      "groupId": "saulutes",
      "since": "2026-09-07",
      "parents": [
        {
          "name": "Aurimas Ramanauskas",
          "relation": "Tėtis",
          "phone": "+370 677 52438",
          "email": "aurimas.ramanauskas@gmail.com"
        },
        {
          "name": "Greta Ramanauskienė",
          "relation": "Mama",
          "phone": "+370 627 30826",
          "email": "greta.ramanauskiene@gmail.com"
        }
      ],
      "pickup": [
        "Tėtis",
        "Mama",
        "Močiutė Aldona"
      ],
      "allergies": "",
      "notes": "",
      "photoConsent": false,
      "paid": true,
      "attendance": {
        "attended": 8,
        "total": 9
      }
    },
    {
      "id": "v20",
      "firstName": "Barbora",
      "lastName": "Dambrauskaitė",
      "gender": "f",
      "birthDate": "2020-09-07",
      "groupId": "saulutes",
      "since": "2026-09-07",
      "parents": [
        {
          "name": "Vaida Dambrauskienė",
          "relation": "Mama",
          "phone": "+370 643 93101",
          "email": "vaida.dambrauskiene16@gmail.com"
        },
        {
          "name": "Linas Dambrauskas",
          "relation": "Tėtis",
          "phone": "+370 610 98217",
          "email": "linas.dambrauskas@gmail.com"
        }
      ],
      "pickup": [
        "Mama",
        "Tėtis",
        "Teta Gintarė"
      ],
      "allergies": "",
      "notes": "Kairiarankis – sodinti prie stalo kairėje pusėje.",
      "photoConsent": true,
      "paid": false,
      "attendance": {
        "attended": 8,
        "total": 9
      }
    },
    {
      "id": "v21",
      "firstName": "Nojus",
      "lastName": "Survila",
      "gender": "m",
      "birthDate": "2020-01-07",
      "groupId": "saulutes",
      "since": "2025-09-08",
      "parents": [
        {
          "name": "Indrė Survilienė",
          "relation": "Mama",
          "phone": "+370 688 34360",
          "email": "indre.surviliene64@gmail.com"
        },
        {
          "name": "Paulius Survila",
          "relation": "Tėtis",
          "phone": "+370 629 98788",
          "email": "pauliussurvila@inbox.lt"
        }
      ],
      "pickup": [
        "Mama",
        "Tėtis"
      ],
      "allergies": "",
      "notes": "Mėgsta skaičiuoti, jau pažįsta beveik visas raides.",
      "photoConsent": true,
      "paid": true,
      "attendance": {
        "attended": 9,
        "total": 9
      }
    },
    {
      "id": "v22",
      "firstName": "Smiltė",
      "lastName": "Mockutė",
      "gender": "f",
      "birthDate": "2020-06-24",
      "groupId": "saulutes",
      "since": "2025-09-08",
      "parents": [
        {
          "name": "Marius Mockus",
          "relation": "Tėtis",
          "phone": "+370 661 48465",
          "email": ""
        },
        {
          "name": "Neringa Mockienė",
          "relation": "Mama",
          "phone": "+370 638 50540",
          "email": "n.mockiene@yahoo.com"
        }
      ],
      "pickup": [
        "Tėtis",
        "Mama",
        "Teta Vaida"
      ],
      "allergies": "",
      "notes": "",
      "photoConsent": true,
      "paid": true,
      "attendance": {
        "attended": 9,
        "total": 9
      }
    },
    {
      "id": "v23",
      "firstName": "Jokūbas",
      "lastName": "Žemaitis",
      "gender": "m",
      "birthDate": "2020-09-24",
      "groupId": "saulutes",
      "since": "2026-09-07",
      "parents": [
        {
          "name": "Justina Žemaitienė",
          "relation": "Mama",
          "phone": "+370 600 94180",
          "email": "justina.zemaitiene@gmail.com"
        },
        {
          "name": "Linas Žemaitis",
          "relation": "Tėtis",
          "phone": "+370 636 63630",
          "email": ""
        }
      ],
      "pickup": [
        "Mama",
        "Tėtis"
      ],
      "allergies": "",
      "notes": "",
      "photoConsent": true,
      "paid": false,
      "attendance": {
        "attended": 9,
        "total": 9
      }
    },
    {
      "id": "v24",
      "firstName": "Rusnė",
      "lastName": "Butkutė",
      "gender": "f",
      "birthDate": "2020-09-03",
      "groupId": "saulutes",
      "since": "2025-09-08",
      "parents": [
        {
          "name": "Indrė Butkienė",
          "relation": "Mama",
          "phone": "+370 600 60982",
          "email": "indre.butkiene@gmail.com"
        },
        {
          "name": "Paulius Butkus",
          "relation": "Tėtis",
          "phone": "+370 681 23839",
          "email": ""
        }
      ],
      "pickup": [
        "Mama",
        "Tėtis"
      ],
      "allergies": "",
      "notes": "Iš pradžių drovus, reikia daugiau padrąsinimo.",
      "photoConsent": true,
      "paid": false,
      "attendance": {
        "attended": 8,
        "total": 9
      }
    },
    {
      "id": "v25",
      "firstName": "Danielius",
      "lastName": "Barkauskas",
      "gender": "m",
      "birthDate": "2020-03-26",
      "groupId": "saulutes",
      "since": "2025-09-08",
      "parents": [
        {
          "name": "Jolanta Barkauskienė",
          "relation": "Mama",
          "phone": "+370 643 81860",
          "email": "jolanta.barkauskiene81@gmail.com"
        },
        {
          "name": "Marius Barkauskas",
          "relation": "Tėtis",
          "phone": "+370 601 21338",
          "email": ""
        }
      ],
      "pickup": [
        "Mama",
        "Tėtis"
      ],
      "allergies": "",
      "notes": "Greitai pavargsta – po pertraukėlės vėl įsitraukia.",
      "photoConsent": true,
      "paid": true,
      "attendance": {
        "attended": 9,
        "total": 9
      }
    },
    {
      "id": "v26",
      "firstName": "Elžbieta",
      "lastName": "Zabielaitė",
      "gender": "f",
      "birthDate": "2020-01-18",
      "groupId": "saulutes",
      "since": "2026-09-07",
      "parents": [
        {
          "name": "Viktorija Zabielienė",
          "relation": "Mama",
          "phone": "+370 673 46635",
          "email": "viktorija.zabieliene@gmail.com"
        },
        {
          "name": "Genovaitė Zabielienė",
          "relation": "Močiutė",
          "phone": "+370 627 59622",
          "email": ""
        }
      ],
      "pickup": [
        "Mama",
        "Močiutė Genovaitė"
      ],
      "allergies": "",
      "notes": "",
      "photoConsent": true,
      "paid": true,
      "attendance": {
        "attended": 8,
        "total": 9
      }
    },
    {
      "id": "v27",
      "firstName": "Dovas",
      "lastName": "Rutkauskas",
      "gender": "m",
      "birthDate": "2020-09-09",
      "groupId": "saulutes",
      "since": "2026-09-07",
      "parents": [
        {
          "name": "Agnė Rutkauskienė",
          "relation": "Mama",
          "phone": "+370 697 49491",
          "email": "a.rutkauskiene@yahoo.com"
        },
        {
          "name": "Ramūnas Rutkauskas",
          "relation": "Tėtis",
          "phone": "+370 623 18507",
          "email": "ramunas.rutkauskas36@gmail.com"
        }
      ],
      "pickup": [
        "Mama",
        "Tėtis"
      ],
      "allergies": "",
      "notes": "Lanko logopedą, namuose mokosi tarti „r“.",
      "photoConsent": true,
      "paid": true,
      "attendance": {
        "attended": 9,
        "total": 9
      }
    },
    {
      "id": "v28",
      "firstName": "Olivija",
      "lastName": "Lukoševičiūtė",
      "gender": "f",
      "birthDate": "2020-11-15",
      "groupId": "saulutes",
      "since": "2025-09-08",
      "parents": [
        {
          "name": "Ieva Lukoševičienė",
          "relation": "Mama",
          "phone": "+370 699 57664",
          "email": "ieva.lukoseviciene@gmail.com"
        },
        {
          "name": "Arūnas Lukoševičius",
          "relation": "Tėtis",
          "phone": "+370 647 68664",
          "email": ""
        }
      ],
      "pickup": [
        "Mama",
        "Tėtis"
      ],
      "allergies": "Medus",
      "notes": "Turi jaunesnį broliuką – kartais atvyksta kartu.",
      "photoConsent": true,
      "paid": true,
      "attendance": {
        "attended": 9,
        "total": 9
      }
    },
    {
      "id": "v29",
      "firstName": "Adomas",
      "lastName": "Žukauskas",
      "gender": "m",
      "birthDate": "2020-01-06",
      "groupId": "saulutes",
      "since": "2026-09-07",
      "parents": [
        {
          "name": "Raminta Žukauskienė",
          "relation": "Mama",
          "phone": "+370 649 76730",
          "email": "r.zukauskiene@yahoo.com"
        }
      ],
      "pickup": [
        "Mama"
      ],
      "allergies": "",
      "notes": "",
      "photoConsent": true,
      "paid": true,
      "attendance": {
        "attended": 8,
        "total": 9
      }
    },
    {
      "id": "v30",
      "firstName": "Aleksas",
      "lastName": "Šukys",
      "gender": "m",
      "birthDate": "2020-02-22",
      "groupId": "drugeliai",
      "since": "2025-09-08",
      "parents": [
        {
          "name": "Monika Šukienė",
          "relation": "Mama",
          "phone": "+370 662 34819",
          "email": "m.sukiene@yahoo.com"
        }
      ],
      "pickup": [
        "Mama"
      ],
      "allergies": "",
      "notes": "",
      "photoConsent": false,
      "paid": true,
      "attendance": {
        "attended": 5,
        "total": 8
      }
    },
    {
      "id": "v31",
      "firstName": "Amelija",
      "lastName": "Bružaitė",
      "gender": "f",
      "birthDate": "2020-03-29",
      "groupId": "drugeliai",
      "since": "2026-09-07",
      "parents": [
        {
          "name": "Inga Bružienė",
          "relation": "Mama",
          "phone": "+370 617 90549",
          "email": "inga.bruziene@gmail.com"
        },
        {
          "name": "Birutė Bružienė",
          "relation": "Močiutė",
          "phone": "+370 617 29641",
          "email": ""
        }
      ],
      "pickup": [
        "Mama",
        "Močiutė Birutė"
      ],
      "allergies": "",
      "notes": "",
      "photoConsent": true,
      "paid": true,
      "attendance": {
        "attended": 7,
        "total": 8
      }
    },
    {
      "id": "v32",
      "firstName": "Leonardas",
      "lastName": "Juknevičius",
      "gender": "m",
      "birthDate": "2020-09-20",
      "groupId": "drugeliai",
      "since": "2025-09-08",
      "parents": [
        {
          "name": "Giedrė Juknevičienė",
          "relation": "Mama",
          "phone": "+370 610 41792",
          "email": "giedre.jukneviciene@gmail.com"
        },
        {
          "name": "Tadas Juknevičius",
          "relation": "Tėtis",
          "phone": "+370 668 95631",
          "email": ""
        }
      ],
      "pickup": [
        "Mama",
        "Tėtis",
        "Močiutė Janina"
      ],
      "allergies": "",
      "notes": "",
      "photoConsent": true,
      "paid": true,
      "attendance": {
        "attended": 6,
        "total": 8
      }
    },
    {
      "id": "v33",
      "firstName": "Agota",
      "lastName": "Kriaučiūnaitė",
      "gender": "f",
      "birthDate": "2020-11-18",
      "groupId": "drugeliai",
      "since": "2025-09-08",
      "parents": [
        {
          "name": "Lina Kriaučiūnienė",
          "relation": "Mama",
          "phone": "+370 615 95709",
          "email": "lina.kriauciuniene@gmail.com"
        },
        {
          "name": "Andrius Kriaučiūnas",
          "relation": "Tėtis",
          "phone": "+370 606 95128",
          "email": "andrius.kriauciunas@gmail.com"
        }
      ],
      "pickup": [
        "Mama",
        "Tėtis"
      ],
      "allergies": "",
      "notes": "",
      "photoConsent": true,
      "paid": true,
      "attendance": {
        "attended": 7,
        "total": 8
      }
    },
    {
      "id": "v34",
      "firstName": "Rokas",
      "lastName": "Ališauskas",
      "gender": "m",
      "birthDate": "2020-03-15",
      "groupId": "drugeliai",
      "since": "2026-09-07",
      "parents": [
        {
          "name": "Giedrė Ališauskienė",
          "relation": "Mama",
          "phone": "+370 678 13549",
          "email": "g.alisauskiene@yahoo.com"
        },
        {
          "name": "Janina Ališauskienė",
          "relation": "Močiutė",
          "phone": "+370 614 87539",
          "email": ""
        }
      ],
      "pickup": [
        "Mama",
        "Močiutė Janina"
      ],
      "allergies": "",
      "notes": "",
      "photoConsent": true,
      "paid": true,
      "attendance": {
        "attended": 7,
        "total": 8
      }
    },
    {
      "id": "v35",
      "firstName": "Luknė",
      "lastName": "Kairytė",
      "gender": "f",
      "birthDate": "2020-01-23",
      "groupId": "drugeliai",
      "since": "2025-09-08",
      "parents": [
        {
          "name": "Aistė Kairienė",
          "relation": "Mama",
          "phone": "+370 646 86676",
          "email": "aiste.kairiene@gmail.com"
        },
        {
          "name": "Andrius Kairys",
          "relation": "Tėtis",
          "phone": "+370 683 21973",
          "email": "andrius.kairys83@gmail.com"
        }
      ],
      "pickup": [
        "Mama",
        "Tėtis"
      ],
      "allergies": "",
      "notes": "",
      "photoConsent": false,
      "paid": true,
      "attendance": {
        "attended": 7,
        "total": 8
      }
    },
    {
      "id": "v36",
      "firstName": "Augustas",
      "lastName": "Balčiūnas",
      "gender": "m",
      "birthDate": "2020-12-29",
      "groupId": "drugeliai",
      "since": "2025-09-08",
      "parents": [
        {
          "name": "Gintarė Balčiūnienė",
          "relation": "Mama",
          "phone": "+370 651 63669",
          "email": "g.balciuniene@yahoo.com"
        },
        {
          "name": "Saulius Balčiūnas",
          "relation": "Tėtis",
          "phone": "+370 631 59233",
          "email": ""
        }
      ],
      "pickup": [
        "Mama",
        "Tėtis"
      ],
      "allergies": "",
      "notes": "",
      "photoConsent": true,
      "paid": true,
      "attendance": {
        "attended": 6,
        "total": 8
      }
    },
    {
      "id": "v37",
      "firstName": "Ieva",
      "lastName": "Matulytė",
      "gender": "f",
      "birthDate": "2020-05-19",
      "groupId": "drugeliai",
      "since": "2025-09-08",
      "parents": [
        {
          "name": "Laura Matulienė",
          "relation": "Mama",
          "phone": "+370 605 11515",
          "email": "laura.matuliene@gmail.com"
        },
        {
          "name": "Evaldas Matulis",
          "relation": "Tėtis",
          "phone": "+370 607 81200",
          "email": ""
        }
      ],
      "pickup": [
        "Mama",
        "Tėtis"
      ],
      "allergies": "",
      "notes": "Turi jaunesnį broliuką – kartais atvyksta kartu.",
      "photoConsent": true,
      "paid": true,
      "attendance": {
        "attended": 5,
        "total": 8
      }
    },
    {
      "id": "v38",
      "firstName": "Tajus",
      "lastName": "Sinkevičius",
      "gender": "m",
      "birthDate": "2020-04-01",
      "groupId": "drugeliai",
      "since": "2025-09-08",
      "parents": [
        {
          "name": "Agnė Sinkevičienė",
          "relation": "Mama",
          "phone": "+370 601 25586",
          "email": "a.sinkeviciene@yahoo.com"
        },
        {
          "name": "Tomas Sinkevičius",
          "relation": "Tėtis",
          "phone": "+370 660 70263",
          "email": ""
        }
      ],
      "pickup": [
        "Mama",
        "Tėtis"
      ],
      "allergies": "",
      "notes": "",
      "photoConsent": true,
      "paid": true,
      "attendance": {
        "attended": 8,
        "total": 8
      }
    },
    {
      "id": "v39",
      "firstName": "Elzė",
      "lastName": "Urbonaitė",
      "gender": "f",
      "birthDate": "2020-12-02",
      "groupId": "drugeliai",
      "since": "2026-10-05",
      "parents": [
        {
          "name": "Giedrė Urbonienė",
          "relation": "Mama",
          "phone": "+370 660 83463",
          "email": "giedre.urboniene97@gmail.com"
        },
        {
          "name": "Andrius Urbonas",
          "relation": "Tėtis",
          "phone": "+370 669 78783",
          "email": "andrius.urbonas14@gmail.com"
        }
      ],
      "pickup": [
        "Mama",
        "Tėtis"
      ],
      "allergies": "",
      "notes": "",
      "photoConsent": false,
      "paid": false,
      "attendance": {
        "attended": 8,
        "total": 8
      }
    },
    {
      "id": "v40",
      "firstName": "Pijus",
      "lastName": "Grigas",
      "gender": "m",
      "birthDate": "2020-02-11",
      "groupId": "drugeliai",
      "since": "2026-09-07",
      "parents": [
        {
          "name": "Jurgita Grigienė",
          "relation": "Mama",
          "phone": "+370 619 75380",
          "email": "jurgita.grigiene53@gmail.com"
        },
        {
          "name": "Laurynas Grigas",
          "relation": "Tėtis",
          "phone": "+370 695 66782",
          "email": ""
        }
      ],
      "pickup": [
        "Mama",
        "Tėtis",
        "Teta Dovilė"
      ],
      "allergies": "",
      "notes": "",
      "photoConsent": true,
      "paid": true,
      "attendance": {
        "attended": 8,
        "total": 8
      }
    },
    {
      "id": "v41",
      "firstName": "Kotryna",
      "lastName": "Baranauskaitė",
      "gender": "f",
      "birthDate": "2020-03-28",
      "groupId": "drugeliai",
      "since": "2025-09-08",
      "parents": [
        {
          "name": "Rasa Baranauskienė",
          "relation": "Mama",
          "phone": "+370 683 43624",
          "email": "rasa.baranauskiene@gmail.com"
        },
        {
          "name": "Žygimantas Baranauskas",
          "relation": "Tėtis",
          "phone": "+370 669 65022",
          "email": "z.baranauskas@yahoo.com"
        }
      ],
      "pickup": [
        "Mama",
        "Tėtis",
        "Močiutė Regina"
      ],
      "allergies": "",
      "notes": "Lanko logopedą, namuose mokosi tarti „r“.",
      "photoConsent": true,
      "paid": true,
      "attendance": {
        "attended": 5,
        "total": 8
      }
    },
    {
      "id": "v42",
      "firstName": "Faustas",
      "lastName": "Stankevičius",
      "gender": "m",
      "birthDate": "2020-07-17",
      "groupId": "drugeliai",
      "since": "2026-09-07",
      "parents": [
        {
          "name": "Justina Stankevičienė",
          "relation": "Mama",
          "phone": "+370 666 45067",
          "email": "justinastankeviciene@inbox.lt"
        },
        {
          "name": "Linas Stankevičius",
          "relation": "Tėtis",
          "phone": "+370 600 79320",
          "email": "l.stankevicius@yahoo.com"
        }
      ],
      "pickup": [
        "Mama",
        "Tėtis"
      ],
      "allergies": "",
      "notes": "Mėgsta skaičiuoti, jau pažįsta beveik visas raides.",
      "photoConsent": true,
      "paid": false,
      "attendance": {
        "attended": 5,
        "total": 8
      }
    },
    {
      "id": "v43",
      "firstName": "Sofija",
      "lastName": "Norkutė",
      "gender": "f",
      "birthDate": "2020-02-22",
      "groupId": "drugeliai",
      "since": "2026-09-07",
      "parents": [
        {
          "name": "Simona Norkienė",
          "relation": "Mama",
          "phone": "+370 697 27017",
          "email": "simona.norkiene89@gmail.com"
        },
        {
          "name": "Tomas Norkus",
          "relation": "Tėtis",
          "phone": "+370 601 29218",
          "email": ""
        }
      ],
      "pickup": [
        "Mama",
        "Tėtis"
      ],
      "allergies": "",
      "notes": "Mėgsta skaičiuoti, jau pažįsta beveik visas raides.",
      "photoConsent": true,
      "paid": true,
      "attendance": {
        "attended": 8,
        "total": 8
      }
    },
    {
      "id": "v44",
      "firstName": "Ignas",
      "lastName": "Adomaitis",
      "gender": "m",
      "birthDate": "2020-09-26",
      "groupId": "drugeliai",
      "since": "2026-09-07",
      "parents": [
        {
          "name": "Simona Adomaitienė",
          "relation": "Mama",
          "phone": "+370 641 28610",
          "email": "simona.adomaitiene53@gmail.com"
        },
        {
          "name": "Arūnas Adomaitis",
          "relation": "Tėtis",
          "phone": "+370 613 12766",
          "email": "arunas.adomaitis@gmail.com"
        }
      ],
      "pickup": [
        "Mama",
        "Tėtis",
        "Močiutė Janina"
      ],
      "allergies": "Laktozė",
      "notes": "Labai mėgsta piešti ir lipdyti.",
      "photoConsent": false,
      "paid": true,
      "attendance": {
        "attended": 7,
        "total": 8
      }
    }
  ],
  "applications": [
    {
      "id": "p1",
      "created": "2026-12-04T19:42",
      "year": "2027-2028",
      "groupId": "boruzeles",
      "status": "nauja",
      "child": {
        "firstName": "Kotryna",
        "lastName": "Rimkutė",
        "birthDate": "2022-03-14"
      },
      "parent": {
        "name": "Indrė Rimkienė",
        "phone": "+370 655 21874",
        "email": "indre.rimkiene@gmail.com"
      },
      "comment": "Laba diena! Ar būtų galima prieš registruojant atvykti susipažinti su studija?"
    },
    {
      "id": "p2",
      "created": "2026-12-02T08:15",
      "year": "2026-2027",
      "groupId": "boruzeles",
      "status": "nauja",
      "child": {
        "firstName": "Herkus",
        "lastName": "Navickas",
        "birthDate": "2021-07-30"
      },
      "parent": {
        "name": "Tomas Navickas",
        "phone": "+370 618 40392",
        "email": "tomas.navickas@inbox.lt"
      },
      "comment": "Neseniai persikėlėme gyventi į Ukmergę. Norėtume pradėti lankyti nuo sausio."
    },
    {
      "id": "p3",
      "created": "2026-11-27T21:03",
      "year": "2026-2027",
      "groupId": "saulutes",
      "status": "laukia",
      "child": {
        "firstName": "Elzė",
        "lastName": "Bielskytė",
        "birthDate": "2020-11-02"
      },
      "parent": {
        "name": "Aistė Bielskienė",
        "phone": "+370 687 13355",
        "email": "aiste.bielskiene@gmail.com"
      },
      "comment": "Jei atsirastų vieta Saulučių grupėje – labai norėtume! Antradieniai mums netinka."
    },
    {
      "id": "p4",
      "created": "2026-11-20T12:30",
      "year": "2027-2028",
      "groupId": "boruzeles",
      "status": "susisiekta",
      "child": {
        "firstName": "Joris",
        "lastName": "Mažeika",
        "birthDate": "2022-01-09"
      },
      "parent": {
        "name": "Eglė Mažeikienė",
        "phone": "+370 640 77219",
        "email": ""
      },
      "comment": ""
    },
    {
      "id": "p5",
      "created": "2026-11-09T17:48",
      "year": "2027-2028",
      "groupId": "drugeliai",
      "status": "susisiekta",
      "child": {
        "firstName": "Smiltė",
        "lastName": "Pociūtė",
        "birthDate": "2021-06-21"
      },
      "parent": {
        "name": "Rūta Pocienė",
        "phone": "+370 699 05128",
        "email": "ruta.pociene@gmail.com"
      },
      "comment": "Vyresnioji dukra lankė „Zuikutį“ prieš dvejus metus – buvo labai smagu!"
    }
  ],
  "messages": [
    {
      "id": "z6",
      "sent": "2026-12-01T18:05",
      "to": {
        "type": "all"
      },
      "channels": [
        "sms",
        "email"
      ],
      "text": "Mieli tėveliai, gruodžio 18 d. (penktadienį) 17.00 val. kviečiame į Kalėdinį rytmetį! 🎄 Vaikučiai ruošia dainas ir eilėraščius, o gal užsuks ir Kalėdų Senelis… Lauksime jūsų ir senelių! Zuikutis 🐰"
    },
    {
      "id": "z5",
      "sent": "2026-11-23T09:12",
      "to": {
        "type": "all"
      },
      "channels": [
        "sms"
      ],
      "text": "Šią savaitę – sveikos gyvensenos savaitė! 🍎 Trečiadienį studijoje lankysis Zuikių gydytoja. Jei galite, įdėkite vaikučiui dantų šepetėlį. Ačiū!"
    },
    {
      "id": "z4",
      "sent": "2026-11-10T14:40",
      "to": {
        "type": "group",
        "groupId": "drugeliai"
      },
      "channels": [
        "sms"
      ],
      "text": "Laba diena! Ketvirtadienio (lapkričio 12 d.) Drugelių užsiėmimas perkeliamas į penktadienį, lapkričio 13 d., 17.00 val. Atsiprašome už nepatogumus!"
    },
    {
      "id": "z3",
      "sent": "2026-11-03T10:00",
      "to": {
        "type": "unpaid"
      },
      "toLabel": "Neapmokėję už lapkritį",
      "channels": [
        "email"
      ],
      "text": "Laba diena, primename apie lapkričio mėnesio mokestį. Jei jau sumokėjote – ačiū ir nekreipkite dėmesio! 😊",
      "countOverride": 5
    },
    {
      "id": "z2",
      "sent": "2026-10-26T19:20",
      "to": {
        "type": "all"
      },
      "channels": [
        "sms",
        "email"
      ],
      "text": "Primename: trečiadienį (spalio 28 d.) – Rudenėlio šventė „Morkadienis“! 🥕 Vaikučiai gali pasipuošti oranžiniais ar žaliais drabužėliais. Tėvelius ir senelius kviečiame kartu!"
    },
    {
      "id": "z1",
      "sent": "2026-09-02T12:00",
      "to": {
        "type": "all"
      },
      "channels": [
        "sms",
        "email"
      ],
      "text": "Mieli tėveliai, mokytis pradėsime rugsėjo 7 dieną! 🙂 Tvarkaraštį ir grupių sąrašus rasite el. laiške. Iki greito susitikimo!"
    }
  ],
  "events": [
    {
      "date": "2026-12-18",
      "time": "17.00",
      "title": "Kalėdinis rytmetys",
      "who": "Visos grupės · kviečiami tėveliai ir seneliai"
    },
    {
      "date": "2027-02-12",
      "time": "17.00",
      "title": "Vasario 16-osios rytmetis",
      "who": "Visos grupės"
    },
    {
      "date": "2027-03-03",
      "time": "16.30",
      "title": "Kaziuko mugė studijoje",
      "who": "Visos grupės · tėveliai kviečiami"
    },
    {
      "date": "2027-04-30",
      "time": "17.00",
      "title": "Mamyčių šventė",
      "who": "Visos grupės"
    },
    {
      "date": "2027-05-26",
      "time": "17.00",
      "title": "Diplomų įteikimas priešmokyklinukams",
      "who": "Saulutės ir Drugeliai"
    }
  ],
  "templates": [
    {
      "id": "cancel",
      "title": "Užsiėmimas neįvyks",
      "text": "Mieli tėveliai, [diena] užsiėmimas neįvyks. Atsiprašome už nepatogumus! Iki greito susitikimo. Zuikutis 🐰"
    },
    {
      "id": "event",
      "title": "Kvietimas į šventę",
      "text": "Mieli tėveliai, [data] [laikas] val. kviečiame į [šventės pavadinimas]! 🎉 Lauksime jūsų ir senelių!"
    },
    {
      "id": "birthday",
      "title": "Gimtadienio sveikinimas",
      "text": "Šiandien gimtadienį švenčia {vaikas}! 🎂 Linkime daug džiaugsmo, smalsumo ir saulėtų dienų! Zuikutis ir draugai"
    },
    {
      "id": "fee",
      "title": "Priminimas apie mokestį",
      "text": "Laba diena, primename apie gruodžio mėnesio mokestį. Jei jau sumokėjote – ačiū ir nekreipkite dėmesio! 😊"
    },
    {
      "id": "bring",
      "title": "Ką atsinešti",
      "text": "Mieli tėveliai, kitam užsiėmimui įdėkite vaikučiui [ką atsinešti]. Ačiū!"
    }
  ]
};
