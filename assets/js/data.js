// All VALUES should be arrays:
// - Index 0: English value
// - Index 1: Dutch value
// If no Dutch value is provided, it will default to the English value.
// The value array should at the very least consist of the empty string;
// then nothing will be added. (Otherwise 'undefined' will be added
// into the respective HTML field.)
const data =
{
  "header": {
    "name": [ "David Deprost" ],
    "function": [ "IOT DEVELOPER" ],
    "description": [
      "I am a creative developer with a passion for design. I love putting efficient code behind an intuitive interface. I always strive for the optimal solution in function of maintainability vs performance. Since I have a very broad interest in society, science and technology, I am driven to always keep learning and improving. Because of this I very much enjoy being part of a team.",
      "Ik ben een creatief developer met een passie voor design. Ik hou ervan om efficiënte code achter een intuïtieve interface te steken. Ik streef altijd naar de optimale oplossing in functie van onderhoudbaarheid vs performantie. Aangezien ik een heel brede interesse heb in maatschappij, wetenschap en technologie, ben ik gedreven me steeds verder te blijven ontwikkelen. Daarom werk ik ook graag in een team."
    ]
  },
  "aside": {
    "contact": {
      "phone": [
        // (Fake phone number:)
        "\
          <span class='blur-[1px]'>+32 (0)4 </span>\
          <span class='blur-[2px]'>34 86 </span>\
          <span class='blur-[3px]'>15 72</span>\
        "
      ],
      "email": [ "dadeprost@gmail.com" ],
      "location": [ "Ghent", "Gent" ],
      "linkedin": [ "<a href='https://www.linkedin.com/in/david-deprost'>linkedin.com/in/david-deprost</a>" ],
      "github": [ "<a href='https://github.com/davidde'>github.com/davidde</a>" ]
    },
    "about": {
      "nationality": [ "Belgian", "Belg" ],
      "birthdate": [ "° December 19, 1986", "° 19 december 1986" ],
      "languages": {
        "0": [ "Languages:", "Talen:"],
        "1": [ "Dutch: mother tongue", "Nederlands: moedertaal"],
        "2": [ "English: excellent <br> (oral & written)", "Engels: zeer goed <br> (mondeling/schriftelijk)" ],
        "3": [ "French: basic knowledge", "Frans: basiskennis" ],
      },
      "driving": {
        "license": [ "Driving License B", "Rijbewijs B" ],
        "car": [ "own car", "eigen wagen" ],
      },
    },
    "softskills": {
        "1": [ "Creative problem solver", "Creatieve probleemoplosser"],
        "2": [ "Optimist, team player", "Optimist, teamspeler" ],
        "3": [ "Eye for detail", "Oog voor detail" ],
    },
    "techskills": {
      "1": {
        "general": [ "IoT development" ],
        "specific": [ "Arduino, ESP32, ESP8266, KiCAD, soldering, etc.", "Arduino, ESP32, ESP8266, KiCAD, solderen, etc." ]
      },
      "2": {
        "general": [ ".NET development" ],
        "specific": [ "C#, WPF, ADO.NET, Entity Framework, Unity Engine, etc." ]
      },
      "3": {
        "general": [ "Frontend development" ],
        "specific": [ "Javascript, Typescript, React, Nextjs, Astro, TailwindCSS, sass, NPM" ]
      },
      "4": {
        "general": [ "Database management" ],
        "specific": [ "SQL Server, PostgreSQL, MySQL" ]
      },
      "5": {
        "general": [ "Linux & scripting" ],
        "specific": [ "Python, BASH, zshell, Powershell, Nushell" ]
      },
      "6": {
        "general": [ "Agile methodologies & Scrum" ],
        "specific": [ "" ]
      },
      "7": {
        "general": [ "Design" ],
        "specific": [ "Adobe Photoshop & Illustrator, Krita, Inkscape, Solidworks" ]
      },
    }
  },
  "main": {
    "education": {
      "6": {
        "year": [
          "2025 - now",
          "2025 - heden"
        ],
        "programme": [
          "Bachelor Electronics - ICT",
          "Bachelor Elektronica - ICT"
        ],
        "institution": [
          "Odisee Ghent, enrolled in 2nd year",
          "Odisee Gent, in opleiding 2e jaar"
        ],
      },
      "5": {
        "year": [
          "2024 - 2025",
          "2024 - 2025"
        ],
        "programme": [
          "Graduate Electromechanical Systems",
          "Graduaat Elektromechanische systemen"
        ],
        "institution": [
          "Odisee Ghent, finished 1st year",
          "Odisee Gent, 1e jaar afgewerkt"
        ],
      },
      "4": {
        "year": [ "2022 - 2023" ],
        "programme": [
          ".NET development with C#",
          ".NET developer met C#"
        ],
        "institution": [
          "VDAB, obtained certificate",
          "VDAB, certificaat behaald"
        ],
      },
      "3": {
        "year": [ "2011 - 2013" ],
        "programme": [
          "Biology",
          "Biologie"
        ],
        "institution": [
          "Brussels University (VUB), courses followed",
          "VUB, vakken gevolgd"
        ],
      },
      "2": {
        "year": [ "2004 - 2005" ],
        "programme": [
          "Bioscience Engineering",
          "Bio-ingenieur"
        ],
        "institution": [
          "Ghent University, courses followed",
          "Ugent, vakken gevolgd"
        ],
      },
      "1": {
        "year": [ "1998 - 2004" ],
        "programme": [
          "ASO Science - Maths",
          "ASO Wetenschappen - Wiskunde"
        ],
        "institution": [
          "Sint-Barbaracollege, graduated",
          "Sint-Barbaracollege, diploma behaald"
        ],
      },
    },
    "experience": {
      "3": {
        "year": [ "2020 - 2021" ],
        "occupation": [
          "Volunteer work in Tanzania",
          "Vrijwilligerswerk in Tanzania"
        ],
        "employer": [ "Golden Dream Safaris" ],
        "extra": {
          "1": [
            "Develop website",
            "Ontwikkelen van website"
          ],
          "2": [
            "Develop quotation tool",
            "Ontwikkelen van quotation tool"
          ],
        },
      },
      "2": {
        "year": [ "2018 - 2019" ],
        "occupation": [ "Open-source development" ],
        "employer": [
          "Github, several React.js projects",
          "Github, verschillende React.js-projecten"
        ],
        "extra": {},
      },
      "1": {
        "year": [ "2016 - 2017" ],
        "occupation": [ "Python developer" ],
        "employer": [ "TLCC" ],
        "extra": {
          "1": [
            "Development and maintenance of Ediflex, an ETL platform for the transport- and logistics sector",
            "Ontwikkeling en onderhoud van Ediflex, een ETL platform voor de transport- en logistiek sector"
          ],
          "2": [
            "Troubleshooting of runtime errors in Ediflex",
            "Troubleshooting van runtime errors in Ediflex"
          ],
          "3": [
            "Follow-up and support for customers",
            "Opvolging en support voor klanten"
          ],
        },
      },
    }
  }
};

export default data;