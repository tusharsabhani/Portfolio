const fs = require('fs');
const https = require('https');
const path = require('path');

const images = {
  'nebula-bg.jpeg': 'https://lh3.googleusercontent.com/aida-public/AB6AXuCSnDmRB9o0_Qra_Po4bceSQBzrUnnQbHBPMVhS9oR99bDJFmzz5SNSb0QuIm9ZeTcrU98KLYg3V2b4BkxyBbfi9S3X0zfj1AWq5sjsUW7rOIjFMuEw35C9hOx53iETzg6rsNbEmvt-K54RoZY1VuC_m_MHgflbvvprXEhiFziPPC89Hsw6V8dRtalDMYdj13cJeHjuI-ZvQQiP1lIQWPfljQWK23ZKAA8DcBT7dOHP8AaYX9FShbGEYSI9pyxHmF8Q7WOn8ELyAneQ',
  'astronaut-hero.jpeg': 'https://lh3.googleusercontent.com/aida-public/AB6AXuD9ulJA8vnyCH3a7G9HWj_x6y--mPwdnBOAEw9DNQhR6gBYhGJnNxzHzxR5GoKH_Ij-cTHv5GckzhipeyxxrnXCa-UXxm-uuviP-dTzqejfKXMafUB0WHG0AfQAIXGO3si_o4tETClCjX3Jcrv_S0PeK2zIXweFO8h0rfpGyECl8VF28vHOUa1BtqdoIzSHdoAiuZReYc5B2-K7LANwEDSqdwJeunSiAPqSBiMTI_aHm4eakbwpqI-1CmU2xiC_pbc65WQbrcd0ge89',
  'circuit.jpeg': 'https://lh3.googleusercontent.com/aida-public/AB6AXuDu8R3T-aWBLZh1zm1rBGi5guJqYVbOgdbH2_-V8ajwXz3n_sUXguKNy1Gdvl95s4CunV8kb21o9Sehre1l4PLUJVArLINQEJx8dk9GLM3bJt0-yfzV5XYjIaZ12pTJejYHJbDxACAEXn3Qdfr69Z3hkgI7fggPNix55asDmP-wtETIvkRhrgmr7Ea_GxewJKNJfPB2myo7bBgfVuS0RbV-sqLbv18X-dmfNFOahTD9oGpjl_ErrcD_E450ce4L5-BpCMoXAcUnH-rq',
  'saturn.jpeg': 'https://lh3.googleusercontent.com/aida-public/AB6AXuAoj6HVt8D9QkJja16_CSjsp--p0gw2zpDfWEPZ2YkqMaTWo3ZqnUVHaMPa8UasFASyGHNtOCe5ATazH5Sc_-CU-vbiw4d58AMAlP7YgoOu0YQKV_bsuIWJ1fRudm4waGQD_ZN0w8kt4m5FxdRGXiJs4rF63j63EEk6mgp3yK-d3KqP6pCjVzE-hMk2PUPYlTMgbvF8vTHykcxnweyNyK1tsVg1nGONay03Q_0uZIYofJT6p3rCbmiAAzYL5g5FmAehW2BzCSm1RkJq',
  'astronaut-float.jpeg': 'https://lh3.googleusercontent.com/aida-public/AB6AXuB_1mQuiSj81mp-39oV_vQQlcfpr4qeiRq7ArE59ATNR1D61fs7C-IuT3_ZGFmvjH9mlDH4-McaOF6BYanHa_HrHqWM9vpUA5kziOPp18hIXNyR3XHR6clhrDF4rhhDyJXXb-guUVfMqiQA-ybDa-_-eotWHlB1q5RkHSTxkyWSO16tfptIj-VdLaSY2_Qt-2h8GSsds1krOoHcQ10aVnuorZpsjTTmpisYDDgxw7WodaHlLmn4_h9BDn3L9cHvfFzEW-OhMC75iBd4',
  'earth.jpeg': 'https://lh3.googleusercontent.com/aida-public/AB6AXuCDXID1GaYW6YUGuZBFO4JtJxl09NRTUoR9kaWsbvBIIEYOXi09Ffp1zQzjLfVh8-a7cO-pA1uX0GxsCuSg0Ee1L9LJzPZG4wb1V2jSZW5XWh62uXA3SggIBnUBOgDeuc1i2Fqo3_PZLrxtXBWXR241x4l40rVPI0efFAhVdcryWyjt7xDuKLdpD48E7jgu1yAvuhdMJsA3JpYgfZLFurRUP8IPIh-HN6XVk9ctQX_5QvhrIKGYoUQXosq8D3ef1feHQbZfRumwr_0G',
  'astronaut-mars.jpeg': 'https://lh3.googleusercontent.com/aida-public/AB6AXuD8yNemeFhs4tdww0XWHPzMd_W3k8RrjIU3CHM79mnSPtOWvq5jK-MZhDngOk3Opc3biShR4HPvQc7qOS_RUnBeqyZA9FefvN9Ekue_WgyYf_pO9ckpeR3mKs5Bkg7bgUz944cnVw7TtrcPhqZkn-Kt7LdkWCooQnVZulvrWXDD8arzW88MhJpeSAVuT0pT7c50uzQdOjxVpHwjUTi0YNQv46ZGNpmIG0QUmrU5t5lsy4QyBn1gISCitZiF13WrpTVb2svZEEkbHDr7',
  'beacon.jpeg': 'https://lh3.googleusercontent.com/aida-public/AB6AXuAQZcL6hlwTWuMfdl_npU5lJv5vs1gdBYkVGU68ADr1zJsCF4WNSJClDptAtgs8_YlkJyQ5jPfM0i8QK31KdYsO8PUs1jv8kSUithrx4_2jyVavpHB2zoVCkIaWDxDCm9_y95zGnRfP7CdFlKTQNig2yYgrs7Y1H6Mo2kg3-tER9g5eicCpwd48WBF2Nr1eC3EI8NyCzKKYSfQI9Zqb8RhI1UDkJ-YV6Wkx-azZ_gEY26z20KiPUtGeBh50Hjw_tNm_0eUObzCj-x5r',
  'jupiter.jpeg': 'https://lh3.googleusercontent.com/aida-public/AB6AXuBNWEuHOTgly_QIyKHxcMlipzNbP9kHde4rQ9PB9Eqg4zWpzQ4OlHPXXQk3p29DdeBssZZnVTmqrXSg7agPE5spbMemBlwKNukXFaNUHXQpBEL6EpOiBMajicMk0nSjgarNdZrXFaHJINnjWCcQS_yEDtE9lx956FueNAU10R_DNS9NQrUcBgdGDmv9Ues5x9TRl9Bi0jwpy-YA0OapXg2Rw8V_Ts5r-j9TE_W8kwzcAWQmYRw9PLTh_UgyLeOgisCb2_nMR7lMs8Dt',
  'observer.jpeg': 'https://lh3.googleusercontent.com/aida-public/AB6AXuD45Y4sFEa64Q_ZCyX9_h2HT53IbP3PQbfSWD69C6JKSdwivJkyANxmnuINXQnbt-WiY5SHdMIgOADzbRu287f5f-YioyPnotBdiuZ3SeaEeGTloJm40k-xPI98wtXpDw6MYmumLU2-fjHtbAndlrDbdYhD2zKFdSxwDB_HdS2NVx5dMyENKCVcdp-ms37Q1RjzDSrLu6oAFIcgiK6gDLJGGFBIgUAZNEG86DcWEmFfIUrq_TsExm6qTnhU6NJsqVnAh8-7BWHVhIAa'
};

const dir = path.join(__dirname, 'public/images');
if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });

Object.entries(images).forEach(([name, url]) => {
  https.get(url, (res) => {
    if (res.statusCode !== 200) {
      console.error(`Failed to download ${name}: ${res.statusCode}`);
      return;
    }
    const file = fs.createWriteStream(path.join(dir, name));
    res.pipe(file);
    file.on('finish', () => {
      file.close();
      console.log(`Downloaded ${name}`);
    });
  }).on('error', (err) => {
    fs.unlink(path.join(dir, name), () => {});
    console.error(`Error downloading ${name}: ${err.message}`);
  });
});
