/* =========================================================
   26-son Maktab Kutubxonasi — Rahbar Kuzatuv Paneli (dashboard.js)
   ========================================================= */

// Google Apps Script Web App URL manzilini şu yerga qöying:
const API_URL = 'https://script.google.com/macros/s/AKfycbzi3qaRVv2JZJI0W6K3dHfwH1mmBiSv19RslxZpaBb9gm5IGx6T-8fh-UI9izfBWJpC/exec';
const DEMO_LOANS_KEY = 'kutubxona_demo_loans_v1';

const SCHOOL_INFO = {
  orgTop: "YANGIBOZOR TUMAN MAKTABGAÇA VA MAKTAB TA'LIMI BÖLIMIGA QARAŞLI",
  schoolName: "26-SON UMUMIY ÖRTA TA'LIM MAKTABI KUTUBXONASI",
  address: "Yangibozor tumani, Manğitlar MFY, Begovottli köçasi, 22-uy • Tel: +998 77-040-09-78",
  director: "M.R. Kuranbayeva",
  mmibdo: "J.N. Olimov",
  librarian: "Xuşroy Örozmetova"
};

const FALLBACK_STUDENTS_RAW = [["1","Amatov Umrbek Odilbek Öğili","1-A"],["2","Aminov Şahzod Tölqinoviç","1-A"],["3","Anatoliyev Mustafo Sanjarbek öğli","1-A"],["4","Baxromov Aslbek Ötkiroviç","1-A"],["5","Baxromova Malak Xursandbek qizi","1-A"],["6","Ikromova Munira Quvondiq qizi","1-A"],["7","Jumanazarova Marjona Boğibek qizi","1-A"],["8","Karimboyev Bunyodbek Anvar öğli","1-A"],["9","Kuranbayeva Lobar Umid qizi","1-A"],["10","Matnazarov Asrorbek Zakir öğli","1-A"],["11","Matyokubov Şoxjahon Muslimbek öğli","1-A"],["12","Maxsadbayeva Lolaxon Xursandbek qizi","1-A"],["13","Nazarboyeva Zilolaxon Maxkamboy qizi","1-A"],["14","Olimboyev Mustafo Xursand öğli","1-A"],["15","Olimov Usmon Jaloliddin öğli","1-A"],["16","Oybekova Mehriniso Akmal qizi","1-A"],["17","Pulatbayeva Barçinoy Xursandbek qizi","1-A"],["18","Pölatova Asaloy Ne'matjon qizi","1-A"],["19","Riyimboyeva Sohiba Sarvar qizi","1-A"],["20","Sardarova Muştariy Sanjar qizi","1-A"],["21","Xabibullayev Mustafo Xasanboy öğli","1-A"],["22","Ğayratova Malika Bekzodovna","1-A"],["23","Şokirov Fozilbek Hasan öğli","1-A"],["24","Şokirova Bibixonim Husan qizi","1-A"],["25","Şuxratova Muştariy Quvandiq qizi","1-A"],["26","Adilbekova Zilola Töli qizi","1-B"],["27","Aleksandrova Nozima Anvarbek qizi","1-B"],["28","Baxtiyorov Şamşod Behzod öğli","1-B"],["29","Davlatboyev Bobur Izzatbek öğli","1-B"],["30","Davronbekova Gulsevar Izzatbek qizi","1-B"],["31","Gulimov Oğabek Maşiripboy öğli","1-B"],["32","Ismailov Ixlosbek Ilhom öğli","1-B"],["33","Jumanazarov Zokir Şokir öğli","1-B"],["34","Kadambayev Mardonbek Utkir öğli","1-B"],["35","Komilova Mohidil Javlanbek qizi","1-B"],["36","Kuranbayev Şahriyor Marks öğli","1-B"],["37","Madaminova Şohzoda Mardonbek qizi","1-B"],["38","Maratov Ibratbek Izzatbek öğli","1-B"],["39","Murodova Kamola Jonibek qizi","1-B"],["40","Narmatova Gulçiroy Zakir qizi","1-B"],["41","Normatova Malak Zairjon qizi","1-B"],["42","Raxmonova Zuhra Sardor qizi","1-B"],["43","Rustamova Şaydo Farxod qizi","1-B"],["44","Urozmetova Farangiz Bektemirovna","1-B"],["45","Yusupboyeva Sabina Tursunboy qizi","1-B"],["46","Şonazarov Jahongir Jasurbek öğli","1-B"],["47","Abdullayeva Aziza Şerzod qizi","2-A"],["48","Anvarova Afruzaxon Furqat qizi","2-A"],["49","Bahodirov Jöşqinbek Hurmat öğli","2-A"],["50","Baxtiyarova Tajigul Marks qizi","2-A"],["51","Baxtiyorov Egambergan Azizbek öğli","2-A"],["52","Berdiyev Fozilbek Maxmudbek öğli","2-A"],["53","Davlatova Nigina Rişad qizi","2-A"],["54","Erkabayeva Muştariy Ravşanbek qizi","2-A"],["55","Farxodov Şohruzbek Şohzodbek öğli","2-A"],["56","Haydarova Gulsevar Erkin qizi","2-A"],["57","Ismoilova Asaloy Ilhombek qizi","2-A"],["58","Mangliyev Fayzbek Rustam Oğli","2-A"],["59","Muratova Kumuş Bahodir qizi","2-A"],["60","Olimboyeva Çarosxon Xursand qizi","2-A"],["61","Ollayarov Muhammadali Navrözbek öğli","2-A"],["62","Tajibayeva Nigina Hamra qizi","2-A"],["63","Tursinova Nafisaxon Ozodboy qizi","2-A"],["64","Uktamov Javohir Baxodir öğli","2-A"],["65","Urazbayeva Dilnura Siroj qizi","2-A"],["66","Xasanova Munisa San'at qizi","2-A"],["67","Xaytboyev Diyorbek Behzod öğli","2-A"],["68","Yuldaşev Boburşox Azizbek öğli","2-A"],["69","Zaripbayev Amirxon Ulugbek öğli","2-A"],["70","Ğayratov Amirxon Bekzodoviç","2-A"],["71","Şanazarov Muhammad Xamdam öğli","2-A"],["72","Açilova Maftuna Ilxam qizi","2-B"],["73","Bekçonov Umrbek Doniyorbek öğli","2-B"],["74","Davronbekov Arslonbek Ruslan öğli","2-B"],["75","Farxodov Jasurbek Farrux öğli","2-B"],["76","Gulimov Alibek Rinat öğli","2-B"],["77","Kuranbayeva Feruza Qudrat qizi","2-B"],["78","Muradov Abrorbek Jahongir öğli","2-B"],["79","Ozodov Asadbek Boğibek öğli","2-B"],["80","Quronboyeva Asaloy Bekmurod qizi","2-B"],["81","Raxmanov Alibek Alişer öğli","2-B"],["82","Saparbayev Kamol Raximboy öğli","2-B"],["83","Sapayeva Sabina Otabek qizi","2-B"],["84","Xaytboyeva Binafşa Boğibek qizi","2-B"],["85","Yakubbayev Jasurbek Xamidjan öğli","2-B"],["86","Yakubova Şakarjon Xursandbek qizi","2-B"],["87","Yusupova Gulçiroy Jasurbek qizi","2-B"],["88","Yusupova Çaros Azizbek qizi","2-B"],["89","Yöldoşova Madina Sunnatulla qizi","2-B"],["90","Anatoliyeva E'zoza Siroj qizi","3-A"],["91","Azodbayeva Asaloy Azamat qizi","3-A"],["92","Bekberganov Komronbek Doniyorbek öğli","3-A"],["93","Bekberganova Muxlisa Elyorbek qizi","3-A"],["94","Jumanazarov Şoxjahon Temur öğli","3-A"],["95","Jumanazarova Marvarid Jasurbek qizi","3-A"],["96","Kuranbayeva Dilnura Dilşad qizi","3-A"],["97","Murodov Elnur Bexzod öğli","3-A"],["98","Narmatov Ibrohim Xamdam öğli","3-A"],["99","Olimbayev Şohruh Azamat öğli","3-A"],["100","Otabekova Şahrizoda Sarvarbek qizi","3-A"],["101","Ozodova Malika Rustambek qizi","3-A"],["102","Qodirberganov Muhammad Jalol öğli","3-A"],["103","Romanberganov Oybek Odamboyeviç","3-A"],["104","Rustamova Madina Islombek qizi","3-A"],["105","Ruzimov Diyorbek Rustam öğli","3-A"],["106","Ruzmatova Öğiloy Oybek qizi","3-A"],["107","Uluğbekov Şerzodbek Jasurbek öğli","3-A"],["108","Vaxabjanov Xojibek Maxmud öğli","3-A"],["109","Şeripboyeva Jasmina Izzatbek qizi","3-A"],["110","Şonazarova Diana Jasurbek qizi","3-A"],["111","Aleksandrov Nodirbek Anvarbek öğli","3-B"],["112","Amatova Gavhar Odilbek qizi","3-B"],["113","Artikova Şabnam Zafarbek qizi","3-B"],["114","Bekberganova Aziza Umidbek qizi","3-B"],["115","Beknazarov Şohruzbek Azizbek öğli","3-B"],["116","Beknazarova Husniya Ergaşbek qizi","3-B"],["117","Erkabayeva Parizoda Ravşanbek qizi","3-B"],["118","Ilhamov In'omjon Izzat öğli","3-B"],["119","Komiljonov Otabek Ruslonbek öğli","3-B"],["120","Madirimova Şodiyona Jasur qizi","3-B"],["121","Maxsudova Begoyim Şarofbek qizi","3-B"],["122","Murodov Musobek Jonibek öğli","3-B"],["123","Muxammatsapayeva Malika Madraxim qizi","3-B"],["124","Otaboyev Mehrojbek Sirojbek öğli","3-B"],["125","Oçilov Sobirjon Ikrom öğli","3-B"],["126","Pölatova Nozima Ne'matjon qizi","3-B"],["127","Rustambayeva Lola Ergaşovna","3-B"],["128","Samandarova Sabina Kalandar qizi","3-B"],["129","Sodulloyeva Elnura Elmurod qizi","3-B"],["130","Tajiboyev Amirbek Jörabek Oviç","3-B"],["131","Uktambayev Hasanboy Nurddin öğli","3-B"],["132","Uktambayev Husanboy Nurddin öğli","3-B"],["133","Yuldaşova Sojida Behzod qizi","3-B"],["134","Yöldoşbayev Amirbek Azamat öğli","3-B"],["135","Zokirova Zarina Zokir qizi","3-B"],["136","Abdikarimov Abrorbek Fayzulla öğli","4-A"],["137","Abdikarimova Husnora Rustam qizi","4-A"],["138","Anatolyeva Adiba Siroj qizi","4-A"],["139","Baxodirov Xurşidbek Xursand öğli","4-A"],["140","Baxtiyarov Islombek Raşid öğli","4-A"],["141","Baxtiyorova Şahzoda Baxrom qizi","4-A"],["142","Bozarboyev Samandar Sardor öğli","4-A"],["143","Farxodov Umidjon Farrux öğli","4-A"],["144","Farxodova Malika Qahromon qizi","4-A"],["145","Ilhomov Mira'zam Sardoroviç","4-A"],["146","Jumaniyozov Otabek Oğabek öğli","4-A"],["147","Kadambayeva Madina Utkir qizi","4-A"],["148","Karimov Jahongir Azamat öğli","4-A"],["149","Komilov Javohir Javlanbek öğli","4-A"],["150","Kurbanboyeva Guli Azamat qizi","4-A"],["151","Maxsadbayev Ruslan Xursandbek öğli","4-A"],["152","Narimanova Şaydo Temurbek qizi","4-A"],["153","Otaboyeva Zilola Jörabek qizi","4-A"],["154","Oybekov Lazizbek Akmal öğli","4-A"],["155","Qadambayeva Farida Muxammad qizi","4-A"],["156","Tursinova Munisaxon Ozodboy qizi","4-A"],["157","Yakubova Osiyo Ğayrat qizi","4-A"],["158","Yuldoşov Elnur Bekpölat öğli","4-A"],["159","Yusupova Umida Oybek qizi","4-A"],["160","Şeripbayev Şohzod Şokir öğli","4-A"],["161","Aminov Javohir Muzaffar öğli","4-B"],["162","Atadjanov Xursandbek Baxrom öğli","4-B"],["163","Baxtiyarov Mardonbek Davronbek öğli","4-B"],["164","Baxtiyorova Samira Azizbek qizi","4-B"],["165","Berdiyev Asadbek Davlatoviç","4-B"],["166","Davlatboyev Behruzbek Izzatbek öğli","4-B"],["167","Davronbekova Gulzoda Ruslan qizi","4-B"],["168","Gulimova Zarina Rinat qizi","4-B"],["169","Jumanazarov Adhambek Boğibek öğli","4-B"],["170","Jumanov Ibroximjon Juman öğli","4-B"],["171","Karimbayeva Şirin San'at qizi","4-B"],["172","Kurbanov Zafarbek Yusup öğli","4-B"],["173","Madirimov Ruslan Bahodir öğli","4-B"],["174","Maxsudova Guloyim Şerzod qizi","4-B"],["175","Muxammatsapayev Şohruh Madraxim öğli","4-B"],["176","Normatov Abrorbek Zairjon öğli","4-B"],["177","Quronboyev Asilbek Bekmurod öğli","4-B"],["178","Rustamov Afruz Alişer öğli","4-B"],["179","Ruzimov Ruslanbek Ravşanbek öğli","4-B"],["180","Sabirov Uluğbek Sabir öğli","4-B"],["181","Saliyeva Ruhşona Ravşanbek qizi","4-B"],["182","Saparbayeva Barçinoy Şerali qizi","4-B"],["183","Sobirova Sarvinoz Şokir qizi","4-B"],["184","Yakupbayeva Şahnoza Umidjan qizi","4-B"],["185","Zaripbayeva Aziza Ulugbek qizi","4-B"],["186","Amanbayeva Şohzoda Nodirbek qizi","5-A"],["187","Aminov Akbar Maksudoviç","5-A"],["188","Aminov Şohruhxon Tölqinovicn","5-A"],["189","Baxadirova Zilola Jahongir qizi","5-A"],["190","Baxtiyorov Sulaymon Doniyoroviç","5-A"],["191","Muratov Sulaymon Şerzod öğli","5-A"],["192","Rajabova Şaydo Muxtorovna","5-A"],["193","Raximbayev Yöldoş Elmurod öğli","5-A"],["194","Riyimboyeva Nasiba Sarvar qizi","5-A"],["195","Rustamov Abror Anvar öğli","5-A"],["196","Saparbayev Hamza Hamdam öğli","5-A"],["197","Sultanov Şohjahon Tuyçibek öğli","5-A"],["198","Tajibayeva Sabina Hamra qizi","5-A"],["199","Töliboyev Ahror Ğulomjon öğli","5-A"],["200","Xaytbayeva Maftuna Azamat qizi","5-A"],["201","Xusainbayeva Xonzoda Nurbek qizi","5-A"],["202","Yangibayev Fayzbek Xamza öğli","5-A"],["203","Yuldaşev Xamroz Xamdam öğli","5-A"],["204","Yusupov Amirxon Odilbek öğli","5-A"],["205","Zaripbayev Uluğbek Dilşad öğli","5-A"],["206","Örazbayev Dilbek Siroj öğli","5-A"],["207","Adilbekov Şohruzbek Zohid öğli","5-B"],["208","Aleksandrov Asadbek Anvarbek öğli","5-B"],["209","Alimbayev Yunusbek Akmal öğli","5-B"],["210","Anatoliyeva Umida Sanjarbek qizi","5-B"],["211","Baxtiyorov Behruzbek Ildam öğli","5-B"],["212","Berdiyev Timur Davlatoviç","5-B"],["213","Jumanazarova Sabina Jasurbek qizi","5-B"],["214","Komilova Munojat Bektemir qizi","5-B"],["215","Kuranbayev Behruzbek Marks öğli","5-B"],["216","Maqsudova Mohira Azizbek qizi","5-B"],["217","Rajabboyev Arslonbek Bekmurod öğli","5-B"],["218","Tulibayev Nurbek Ravşanbek öğli","5-B"],["219","Yakubov Saidjon Jasurbek öğli","5-B"],["220","Yuldaşev Diyorbek Qahramon öğli","5-B"],["221","Yusupbayeva Sojida Muxtorbek qizi","5-B"],["222","Öktamov Mirjalol Ozod öğli","5-B"],["223","Şaripbayeva Mahliyo Quvondiq qizi","5-B"],["224","Alimbayeva Feruzaxon Azimbek qizi","6-A"],["225","Aminov Sulaymon Muzaffar öğli","6-A"],["226","Artikova Mehribon Umid qizi","6-A"],["227","Atanazarov Sarvarbek Javlan öğli","6-A"],["228","Axmedov Aslbek Eldor öğli","6-A"],["229","Açilova Şaydo Ilxam qizi","6-A"],["230","Baxtiyorova Sarvinoz Umar qizi","6-A"],["231","Bazarbayev Bexruzbek Anvar öğli","6-A"],["232","Davlatova Regina Rişad qizi","6-A"],["233","Farxodov Feruzbek Obidjon öğli","6-A"],["234","Ilhomova Oynura Sardorovna","6-A"],["235","Karimova Çaros Xursand qizi","6-A"],["236","Madaminov Boburbak Alişer öğli","6-A"],["237","Madaminova Begoyim Şanazar qizi","6-A"],["238","Muradova Sevinçoy Jahongir qizi","6-A"],["239","Otabayeva Husniya Gulamjan qizi","6-A"],["240","Pölatbayev Pölatjon Xursandbek öğli","6-A"],["241","Rajapov Akbar Omonboy öğli","6-A"],["242","Raximberganov Boburjon Xusan öğli","6-A"],["243","Raxmonov Feruzbek Sardor öğli","6-A"],["244","Rustamova Sevinçoy Bahrom qizi","6-A"],["245","Tajibayeva Durdona Kenjaboy qizi","6-A"],["246","Tulibayev Mannonbek Farruxbek","6-A"],["247","Tölibayev Bunyodbek Faxriddin öğli","6-A"],["248","Xujaniyazov Raxmatullo Xujaniyaz öğli","6-A"],["249","Yakubova Bekajon Jasurbek qizi","6-A"],["250","Şanazarova Munisaxon Xamdam qizi","6-A"],["251","Abdullayev Şoxzod Şerzod öğli","7-A"],["252","Allaberganova Dilnura Jamol qizi","7-A"],["253","Atabayev Ruslanbek Ramil öğli","7-A"],["254","Baxtiyorov Sarvarbek Anvarbek öğli","7-A"],["255","Baxtiyorova Bonu Davronbek qizi","7-A"],["256","Baxtiyorova Diyora Azizbek qizi","7-A"],["257","Bazarbaeva Malika Umidjon qizi","7-A"],["258","Ismoilova Sevinçoy Ğulomjon qizi","7-A"],["259","Jumabaeva Dilnura Ergaş qizi","7-A"],["260","Jumanazarov Bunyod Beknazar öğli","7-A"],["261","Kadirova Dilroz Sanjarbek qizi","7-A"],["262","Madaminova Şakarjon Ğayrat qizi","7-A"],["263","Narimanov Ilyosbek Zafar öğli","7-A"],["264","Narmatova Muslimaoy San'at qizi","7-A"],["265","Otaxonov Tohirbek Uluğbek öğli","7-A"],["266","Riyimboyev Asadbek Sarvar öğli","7-A"],["267","Rustamova Dilafruz Öktam qizi","7-A"],["268","Saparbayev Aslbek Mansurbek öğli","7-A"],["269","Xasanova Mubinabonu San'at qizi","7-A"],["270","Yangiboev Xurşidbek Xursand öğli","7-A"],["271","Yuldaşeva Kumuşoy Azizbek qizi","7-A"],["272","Zaripbayeva Zarnigor Uluğbek qizi","7-A"],["273","Öktamov Komronbek Ozod öğli","7-A"],["274","Şanazarov Jahongir Maqsud öğli","7-A"],["275","Amatova Durdona Odilbek qizi","7-B"],["276","Baxtiyorov Saidjon Ildam öğli","7-B"],["277","Beknazarova Gulinur Ğayratjon qizi","7-B"],["278","Davronbekova Dilnura Ruslan qizi","7-B"],["279","Jumanazarov Amirbek Temur öğli","7-B"],["280","Jumanazarova Nafisa Temur qizi","7-B"],["281","Jumaniyazova Nozimaxon Oybek qizi","7-B"],["282","Kuranbayev Şoxjahon Marks öğli","7-B"],["283","Matkarimova Çaros Davlatboy qizi","7-B"],["284","Matniyazova E'zoza Jahongir qizi","7-B"],["285","Narmatova Zuhra Zakir qizi","7-B"],["286","Oçilov Umruzok San'at öğli","7-B"],["287","Raximbayeva Şoxnoza Elmurod qizi","7-B"],["288","Sabirboyev Behruzbek Baxtiyor öğli","7-B"],["289","Saparbayev Jasurbek Şerali öğli","7-B"],["290","Sobirova Madina Şokir qizi","7-B"],["291","Toxirova Osiyo Bekpölat qizi","7-B"],["292","Xasanov Bunyodbek Qadamboy öğli","7-B"],["293","Xudayberganov Azimjon Ganga öğli","7-B"],["294","Xusainbaeva Şakarjon Nurbek qizi","7-B"],["295","Yakupbayeva Şoxzoda Umidjan qizi","7-B"],["296","Yuldaşev Farxod Öktamboy öğli","7-B"],["297","Yusupova Kumuşbibi Sobirjonovna","7-B"],["298","Şeripbayeva Mohunur Şokir qizi","7-B"],["299","Şermatova Asal Jasurbek qizi","7-B"],["300","Abdiraximov Şahriyor Tohir öğli","8-A"],["301","Amanboev Doniyor Otabek öğli","8-A"],["302","Amanboeva Gulyor Otabek qizi","8-A"],["303","Atamuratov Abdulaziz Bekzod öğli","8-A"],["304","Axmedova Asal Eldor qizi","8-A"],["305","Baxodirov Doniyorbek Xursand öğli","8-A"],["306","Bekberganova Nozima Umidbek qizi","8-A"],["307","Beknazarova Şaxzoda Izzat qizi","8-A"],["308","Doniyorbekov Nurbek Doniyorbek öğli","8-A"],["309","Jumabaev Xondamir Davranbek öğli","8-A"],["310","Jumabaeva Lobar Ortiqbay qizi","8-A"],["311","Karimbaeva Marjona San'at qizi","8-A"],["312","Kuranbaev Begzodbek Dilşod öğli","8-A"],["313","Matqurbanova Nafisa Uyğun qizi","8-A"],["314","Muratova Gullola Şerzod qizi","8-A"],["315","Muxammadsapaev Şoxjaxon Madraximoviç","8-A"],["316","Oçilbaev Sarvar Ğafur öğli","8-A"],["317","Qadirova Maxfuza Fayzulla qizi","8-A"],["318","Rajabboeva Azizaxon Bekmurod qizi","8-A"],["319","Ruzimbaev Artur Ğayrat öğli","8-A"],["320","Ruzimbaev Boburbek Akmal öğli","8-A"],["321","Ruzmetov Suxrob Otabek öğli","8-A"],["322","Rözimboeva Jasmina Tölqin qizi","8-A"],["323","Rözimova Malika Raximboy qizi","8-A"],["324","Sadillaeva Dilnura Elmurod qizi","8-A"],["325","Sultanov Firdavs Tuyçibek öğli","8-A"],["326","Tursinova Oydinoy Ozodboy qizi","8-A"],["327","Xajiev Sarvarbek Anvar öğli","8-A"],["328","Yuldaşev Nizomiddin Siroj öğli","8-A"],["329","Yöldoşbaev Aslbek Azamat öğli","8-A"],["330","Yöldoşeva Gulçiroy Kamol qizi","8-A"],["331","Zaripov Aslbek Azamat öğli","8-A"],["332","Şamuratov Zafarbek Zoxid öğli","8-A"],["333","Şermatov Mexrbek Ötkir öğli","8-A"],["334","Abdukarimova Gulruxsor Rustam qizi","9-A"],["335","Alimbayeva Muxlisa Azimbek qizi","9-A"],["336","Farxodova Parizod Obidjon qizi","9-A"],["337","Jumanazarova Zarnigor Qodirbergan qizi","9-A"],["338","Madrimova Dilnura Omonboy qizi","9-A"],["339","Matnazarova Durdona Jasurbek qizi","9-A"],["340","Muratova Malak Şerzod qizi","9-A"],["341","Narmatova Munisa Zakir qizi","9-A"],["342","Narmetov Şeribboy San'at öğli","9-A"],["343","Otabaev Fayzbek Gulamjan öğli","9-A"],["344","Otoboev Nurbek Oybek öğli","9-A"],["345","Oçilboyev Orif Ğulomjon öğli","9-A"],["346","Ramanova Farangiz Bekbergan qizi","9-A"],["347","Raximboyeva Gulnoza Elmurod qizi","9-A"],["348","Raxmonov Azizbek Sardor öğli","9-A"],["349","Ruzimov Rasulbek Ravşanbek öğli","9-A"],["350","Ruzmatova Nuroy Oybek qizi","9-A"],["351","Saparbayeva Sevinçoy Şerali qizi","9-A"],["352","Toxirov Jöşqinbek Bekpölat öğli","9-A"],["353","Tulibayeva Dilnoza Farrux qizi","9-A"],["354","Vaxabjanov Saloxiddin Oybek öğli","9-A"],["355","Yakubov Nusrat Ğayrat öğli","9-A"],["356","Yangibaev Xudoyşukur Tölik öğli","9-A"],["357","Yangiboyeva Sarvinoz Xamidjon qizi","9-A"],["358","Yusupov Jahongirmirzo Odilbek öğli","9-A"],["359","Yusupova Xadiça Azamat qizi","9-A"],["360","Zaripbaeva Mahliyo Umidjan qizi","9-A"],["361","Adilbekov Kutlimurod Muzaffar öğli","9-B"],["362","Adilbekova Ruzonna Zohid qizi","9-B"],["363","Alimbaev Ibrohim Akmal öğli","9-B"],["364","Atabayeva Nafosat Ramil qizi","9-B"],["365","Atanazarova Dilnura Javlan qizi","9-B"],["366","Bazarbayeva Şabnamoy Anvar qizi","9-B"],["367","Bazarboev Murodjon Umidjon öğli","9-B"],["368","Karimbaeva E'zoza Jasur qizi","9-B"],["369","Karimboeva Marvarid San'at qizi","9-B"],["370","Karimov Jöşqinbek Javlanbek öğli","9-B"],["371","Madaminov Şohrux Murodjon öğli","9-B"],["372","Rustamova Çarosxon Bahrom qizi","9-B"],["373","Ruzimbaev Fayzbek Dilmurod öğli","9-B"],["374","Sabirova Sarvinoz Elbek qizi","9-B"],["375","Xasanov Behruzbek Qadamboy öğli","9-B"],["376","Xujanapasov Azizbek Ergaş öğli","9-B"],["377","Yangibayeva Umida Umidjon qizi","9-B"],["378","Yangiboyeva Nafisaxon Xursand qizi","9-B"],["379","Yusupov Jamşidbek Soliy öğli","9-B"],["380","Yöldoşboev Ozodbek Azamat öğli","9-B"],["381","Şamuratov Jamolbek Xurşid öğli","9-B"],["382","Şeripbaeva Dilrabo Anvar qizi","9-B"],["383","Şermatov Jöşqinbek Jasurbek öğli","9-B"],["384","Amanbayev Azizbek Nodirbek öğli","10-A"],["385","Atamurotova Farangiz Bekzod qizi","10-A"],["386","Axmedova Sevinç Atamurat qizi","10-A"],["387","Baltabayev Şoxjaxon Jasurbek öğli","10-A"],["388","Baltabayeva Şoxsanam Jasurbek qizi","10-A"],["389","Baxtiyorov Behruzbek Davronbekoviç","10-A"],["390","Jumanazarova Xusniya Temur qizi","10-A"],["391","Karimboyeva Jasmina Anvar qizi","10-A"],["392","Karimboyeva Nozima Jasur qizi","10-A"],["393","Ollomov Arslonbek Kuvondikoviç","10-A"],["394","Qadamboyeva Oynura Bahodir qizi","10-A"],["395","Qadamboyeva Xamida Ozod qizi","10-A"],["396","Rustamboyev Amirxon Ergaş öğli","10-A"],["397","Rözmatova Dilnura Dilşod qizi","10-A"],["398","Rözmatova Dinora Örinboy qizi","10-A"],["399","Rözmetova Zilola Otabek qizi","10-A"],["400","Tilloyev Jöşqinbek Öktam öğli","10-A"],["401","Voxobjonova Nozima Oybek qizi","10-A"],["402","Xudarganov Behruz Xamro öğli","10-A"],["403","Yakubova Nozima Jasurbek qizi","10-A"],["404","Yangiboyeva Farangiz Xamza qizi","10-A"],["405","Yangiboyeva Zilolaxon Tölik qizi","10-A"],["406","Yöldoşev Xasan Öktamboy öğli","10-A"],["407","Yöldoşev Xusan Öktamboy öğli","10-A"],["408","Zaripbayeva Dilrabo Dilşad qizi","10-A"],["409","Abdrimov Şoxruhbek Bekpölat öğli","10-B"],["410","Alimboyeva Sadoqat Azimbek qizi","10-B"],["411","Jumanazarova Zebuniso Beknazar qizi","10-B"],["412","Jumanazarova Şabnamoy Jonibek qizi","10-B"],["413","Madaminova Umida Alişer qizi","10-B"],["414","Mangliyeva Gulhayo Anvarovna","10-B"],["415","Mangliyeva Öğiloy Rustam qizi","10-B"],["416","Qadamboyev Şoxruhbek Muxammad öğli","10-B"],["417","Qodirov Hamrozbek Sanjarbek öğli","10-B"],["418","Rajabov Alibek Umirbek öğli","10-B"],["419","Rustamboyeva Maftuna Rasulbek qizi","10-B"],["420","Rözimboyev Feruzbek Dilmurod öğli","10-B"],["421","Rözimov Sarvar Anvar öğli","10-B"],["422","Sadullayev Dilmurod Elmurod öğli","10-B"],["423","Saparboyeva Zulayxo Mansurbek qizi","10-B"],["424","Tajimuratov Javohir Umid öğli","10-B"],["425","Xusainboyeva Ozoda Nurbek qizi","10-B"],["426","Zaripov Azizbek Xikmat öğli","10-B"],["427","Şaripboyeva Lobar Hamro qizi","10-B"],["428","Abdikarimov Mahkambek Rustam öğli","11-A"],["429","Abdikarimova Mahliyo Fayzulla qizi","11-A"],["430","Baltaboyev Asadbek Batir öğli","11-A"],["431","Baxtiyarova Gulira'no Timur qizi","11-A"],["432","Baxtiyorov Feruzbek Dilmurod öğli","11-A"],["433","Bazarbayev Zafar Farxod öğli","11-A"],["434","Gulimov Sardorbek Yöldoş öğli","11-A"],["435","Ismoilov Jalolbek Ğulom öğli","11-A"],["436","Ismoilov Zafarbek Ne'matjon öğli","11-A"],["437","Jumaboyev Saidkamol Davronbekoviç","11-A"],["438","Karimboyev Ğiyosbek Muxtorbek öğli","11-A"],["439","Karimboyeva Jayrona Anvar qizi","11-A"],["440","Karimboyeva Mahliyo Madiyor qizi","11-A"],["441","Karimova Saporgul Xursand qizi","11-A"],["442","Karimova Umida Oman qizi","11-A"],["443","Otaboyev Aslbek Oybek öğli","11-A"],["444","Otajanova Dilşoda Şerzod qizi","11-A"],["445","Raimberganov Xudoyor Qodirbergon öğli","11-A"],["446","Raimboyeva Ma'suma Hamro qizi","11-A"],["447","Rajabova Gulyor Ikrom qizi","11-A"],["448","Rajabova Maftuna Soliy qizi","11-A"],["449","Rustamova Farangiz Alişer qizi","11-A"],["450","Rözmatova Kumuş Örinboy qizi","11-A"],["451","Sobirboyeva Muştariybonu Baxtiyor qizi","11-A"],["452","Soliboyeva Muxlisa Ğulomjon qizi","11-A"],["453","Soliyboyeva Muşkulşod Umrbek qizi","11-A"],["454","Soporboyeva Gulrux Mansurbek qizi","11-A"],["455","Töliboyeva Hilola Ravşanbek qizi","11-A"],["456","Yakupbayeva Gulzoda Umidjon qizi","11-A"],["457","Yuldaşeva Şirinoy Öktamboy qizi","11-A"],["458","Öktamov Sanjar Şerzod öğli","11-A"]];
const FALLBACK_STUDENTS = FALLBACK_STUDENTS_RAW.map(([id, fio, sinf]) => ({ id, fio, sinf, holat: 'Faol' }));

const dash = {
  students: [],
  loans: [],
  periodType: 'all', // all | currMonth | prevMonth | q1 | q2 | q3 | q4 | year | customMonth
  customMonth: '',
  section: 'loans',
  loanStatus: 'all',
  classFilter: 'all',
  rankTier: 'all',
  search: '',
  charts: { monthly: null, coverage: null }
};

const isDemoMode = () => !API_URL || API_URL === 'GOOGLE_APPS_SCRIPT_URL_BU_YERGA';

document.addEventListener('DOMContentLoaded', () => {
  if (isDemoMode()) document.getElementById('dashDemoBanner').classList.remove('hidden');
  initDashboardControls();
  loadDashboardData();
});

function initDashboardControls() {
  const monthPicker = document.getElementById('monthPicker');

  document.getElementById('periodButtons').addEventListener('click', (e) => {
    const btn = e.target.closest('[data-period]');
    if (!btn) return;
    dash.periodType = btn.dataset.period;
    if (dash.periodType === 'currMonth') monthPicker.value = getMonthStr(0);
    else if (dash.periodType === 'prevMonth') monthPicker.value = getMonthStr(-1);
    else monthPicker.value = '';
    syncPeriodButtons();
    renderAllDash();
  });

  monthPicker.addEventListener('change', () => {
    if (monthPicker.value) {
      dash.periodType = 'customMonth';
      dash.customMonth = monthPicker.value;
    } else {
      dash.periodType = 'all';
      dash.customMonth = '';
    }
    syncPeriodButtons();
    renderAllDash();
  });

  document.getElementById('dashRefreshBtn').addEventListener('click', loadDashboardData);
  document.getElementById('copyOverdueBtn').addEventListener('click', copyOverdueForTelegram);
  document.getElementById('exportExcelBtn').addEventListener('click', exportExcelReport);
  document.getElementById('openOfficialReportBtn').addEventListener('click', openOfficialReportModal);

  document.getElementById('dashSearchInput').addEventListener('input', (e) => {
    dash.search = e.target.value.trim().toLowerCase();
    renderLoansTable();
  });

  document.getElementById('mainTabs').addEventListener('click', (e) => {
    const btn = e.target.closest('.tab-btn');
    if (!btn) return;
    dash.section = btn.dataset.section;
    document.querySelectorAll('#mainTabs .tab-btn').forEach((b) => b.classList.toggle('active', b === btn));
    document.getElementById('secLoans').classList.toggle('hidden', dash.section !== 'loans');
    document.getElementById('secAnalytics').classList.toggle('hidden', dash.section !== 'analytics');
    document.getElementById('secClasses').classList.toggle('hidden', dash.section !== 'classes');
    document.getElementById('secRanking').classList.toggle('hidden', dash.section !== 'ranking');
    document.getElementById('secMonthly').classList.toggle('hidden', dash.section !== 'monthly');
    if (dash.section === 'analytics') renderCharts();
  });

  document.getElementById('loanStatusPills').addEventListener('click', (e) => {
    const btn = e.target.closest('.sub-pill');
    if (!btn) return;
    dash.loanStatus = btn.dataset.lstatus;
    document.querySelectorAll('#loanStatusPills .sub-pill').forEach((b) => b.classList.toggle('active', b === btn));
    renderLoansTable();
  });

  document.getElementById('classFilterSelect').addEventListener('change', (e) => {
    dash.classFilter = e.target.value;
    renderLoansTable();
  });

  document.getElementById('rankTierPills').addEventListener('click', (e) => {
    const btn = e.target.closest('.sub-pill');
    if (!btn) return;
    dash.rankTier = btn.dataset.rtier;
    document.querySelectorAll('#rankTierPills .sub-pill').forEach((b) => b.classList.toggle('active', b === btn));
    renderRankings();
  });

  // Official Report Modal
  document.getElementById('closeOfficialModal').addEventListener('click', () => document.getElementById('officialReportModal').classList.add('hidden'));
  document.getElementById('cancelOfficialBtn').addEventListener('click', () => document.getElementById('officialReportModal').classList.add('hidden'));
  document.getElementById('officialReportModal').addEventListener('click', (e) => {
    if (e.target.id === 'officialReportModal') e.target.classList.add('hidden');
  });
  document.getElementById('doPrintOfficialBtn').addEventListener('click', () => printSpecificModal('officialReportModal'));

  // Certificate Modal
  document.getElementById('closeCertModal').addEventListener('click', () => document.getElementById('certModal').classList.add('hidden'));
  document.getElementById('cancelCertBtn').addEventListener('click', () => document.getElementById('certModal').classList.add('hidden'));
  document.getElementById('certModal').addEventListener('click', (e) => {
    if (e.target.id === 'certModal') e.target.classList.add('hidden');
  });
  document.getElementById('doPrintCertBtn').addEventListener('click', () => printSpecificModal('certModal'));
}

/* ---------- Davr (Oy / Chorak / O'quv yili) Mantiqi ---------- */
function getAcademicYearStart() {
  const now = new Date();
  return now.getMonth() >= 8 ? now.getFullYear() : now.getFullYear() - 1;
}

function getPeriodRange() {
  const ay = getAcademicYearStart();
  if (dash.periodType === 'currMonth') {
    const ym = getMonthStr(0);
    return { start: `${ym}-01`, end: `${ym}-31`, label: formatUzMonth(ym), monthKey: ym };
  }
  if (dash.periodType === 'prevMonth') {
    const ym = getMonthStr(-1);
    return { start: `${ym}-01`, end: `${ym}-31`, label: formatUzMonth(ym), monthKey: ym };
  }
  if (dash.periodType === 'customMonth' && dash.customMonth) {
    const ym = dash.customMonth;
    return { start: `${ym}-01`, end: `${ym}-31`, label: formatUzMonth(ym), monthKey: ym };
  }
  if (dash.periodType === 'q1') return { start: `${ay}-09-01`, end: `${ay}-10-31`, label: `1-çorak (${ay}–${ay + 1})`, monthKey: null };
  if (dash.periodType === 'q2') return { start: `${ay}-11-01`, end: `${ay}-12-31`, label: `2-çorak (${ay}–${ay + 1})`, monthKey: null };
  if (dash.periodType === 'q3') return { start: `${ay + 1}-01-01`, end: `${ay + 1}-03-31`, label: `3-çorak (${ay}–${ay + 1})`, monthKey: null };
  if (dash.periodType === 'q4') return { start: `${ay + 1}-04-01`, end: `${ay + 1}-05-31`, label: `4-çorak (${ay}–${ay + 1})`, monthKey: null };
  if (dash.periodType === 'year') return { start: `${ay}-09-01`, end: `${ay + 1}-05-31`, label: `${ay}–${ay + 1} öquv yili`, monthKey: null };
  return { start: null, end: null, label: 'Barça davr', monthKey: null };
}

function syncPeriodButtons() {
  document.querySelectorAll('#periodButtons [data-period]').forEach((b) => {
    b.classList.toggle('active', b.dataset.period === dash.periodType);
  });
  const pr = getPeriodRange();
  document.getElementById('dashPeriodLabel').textContent = `26-son umumiy örta ta'lim maktabi • ${pr.label}`;
}

function filterLoansByRange(allLoans, start, end) {
  if (!start || !end) return allLoans;
  return allLoans.filter((l) => {
    const d = (l.olinganSana || '').slice(0, 10);
    return d >= start && d <= end;
  });
}

function getPeriodLoans() {
  const pr = getPeriodRange();
  return filterLoansByRange(dash.loans, pr.start, pr.end);
}

/* ---------- Ma'lumotlarni Yuklash ---------- */
async function loadDashboardData() {
  showLoading("Hisobotlar yuklanmoqda...");
  try {
    if (isDemoMode()) {
      dash.students = FALLBACK_STUDENTS;
      dash.loans = readDemoLoans();
    } else {
      const res = await fetch(`${API_URL}?action=getAll`);
      const data = await res.json();
      if (!data.ok) throw new Error(data.error || "Ma'lumotlarni yuklab bölmadi");
      dash.students = data.students || [];
      dash.loans = data.loans || [];
    }
    populateClassDropdown();
    syncPeriodButtons();
    renderAllDash();
  } catch (err) {
    showToast(`Xatolik: ${err.message}`, 'error');
  } finally {
    hideLoading();
  }
}

function populateClassDropdown() {
  const classes = Array.from(new Set(dash.students.map((s) => s.sinf))).sort(compareClasses);
  const sel = document.getElementById('classFilterSelect');
  sel.innerHTML = `<option value="all">Barça sinflar (${classes.length})</option>` +
    classes.map((c) => `<option value="${escapeHtml(c)}">${escapeHtml(c)} sinfi</option>`).join('');
  document.getElementById('tabClassesCnt').textContent = classes.length;
}

function renderAllDash() {
  renderKpis();
  renderLoansTable();
  renderAnalytics();
  renderClassesReport();
  renderRankings();
  renderMonthlyReport();
  if (dash.section === 'analytics') renderCharts();
}

/* ---------- KPI & O'rtacha O'qish Muddati ---------- */
function calcAvgReadDays(loans) {
  let sum = 0;
  let cnt = 0;
  loans.forEach((l) => {
    if (l.holat === 'Qaytarildi' && l.olinganSana && l.qaytarilganSana) {
      const diff = daysBetween(l.olinganSana, l.qaytarilganSana);
      if (diff >= 0 && diff <= 365) { sum += diff; cnt++; }
    }
  });
  return cnt > 0 ? +(sum / cnt).toFixed(1) : null;
}

function renderKpis() {
  const today = getTodayStr();
  const loans = getPeriodLoans();
  const totalStudents = dash.students.length;
  const activeReaders = new Set(loans.map((l) => String(l.oquvchiId))).size;
  const coverage = totalStudents > 0 ? Math.round((activeReaders / totalStudents) * 100) : 0;
  const nonReadersPct = Math.max(0, 100 - coverage);

  const returned = loans.filter((l) => l.holat === 'Qaytarildi').length;
  const onHand = loans.filter((l) => l.holat !== 'Qaytarildi').length;
  const overdue = loans.filter((l) => l.holat !== 'Qaytarildi' && l.qaytarishMuddati && l.qaytarishMuddati < today).length;
  const retRate = loans.length > 0 ? Math.round((returned / loans.length) * 100) : 0;
  const avgDays = calcAvgReadDays(loans);

  document.getElementById('kpiStudents').textContent = totalStudents;
  document.getElementById('kpiCoverage').textContent = `Qamrov: ${coverage}% • Olmagan: ${nonReadersPct}%`;
  document.getElementById('kpiCoverageBar').style.width = `${coverage}%`;

  document.getElementById('kpiTotalLoans').textContent = loans.length;
  document.getElementById('kpiActiveReaders').textContent = `${activeReaders} nafar faol kitobxon`;

  document.getElementById('kpiReturned').textContent = returned;
  document.getElementById('kpiReturnRate').textContent = `${retRate}% • Örtaça: ${avgDays !== null ? `${avgDays} kun` : '—'}`;

  document.getElementById('kpiOnHand').textContent = onHand;
  document.getElementById('kpiOverdue').textContent = overdue;
  document.getElementById('tabLoansCnt').textContent = loans.length;
}

/* ---------- 1. Oldi-berdi Nazorati ---------- */
function renderLoansTable() {
  const today = getTodayStr();
  let list = getPeriodLoans().slice().sort((a, b) => (b.olinganSana || '').localeCompare(a.olinganSana || ''));

  list = list.filter((l) => {
    if (dash.classFilter !== 'all' && l.sinf !== dash.classFilter) return false;
    if (dash.search) {
      const hay = `${l.fio} ${l.kitobNomi} ${l.muallif} ${l.sinf}`.toLowerCase();
      if (!hay.includes(dash.search)) return false;
    }
    const isRet = l.holat === 'Qaytarildi';
    const isOver = !isRet && l.qaytarishMuddati && l.qaytarishMuddati < today;
    if (dash.loanStatus === 'unreturned') return !isRet;
    if (dash.loanStatus === 'overdue') return isOver;
    if (dash.loanStatus === 'returned') return isRet;
    return true;
  });

  const tbody = document.getElementById('loansTableBody');
  if (list.length === 0) {
    tbody.innerHTML = `<tr><td colspan="8" style="text-align:center; padding:34px; color:var(--text-muted);">Tanlangan filtr böyiça oldi-berdi yozuvlari topilmadi.</td></tr>`;
    return;
  }

  tbody.innerHTML = list.map((l, idx) => {
    const isRet = l.holat === 'Qaytarildi';
    const isOver = !isRet && l.qaytarishMuddati && l.qaytarishMuddati < today;
    const overdueDays = isOver ? daysBetween(l.qaytarishMuddati, today) : 0;
    const badge = isRet
      ? `<span class="badge badge--green">Qaytarildi</span>`
      : isOver
        ? `<span class="badge badge--red">Keçikkan (+${overdueDays} kun)</span>`
        : `<span class="badge badge--amber">Qölda</span>`;

    return `
      <tr>
        <td style="color:var(--text-muted); font-weight:600;">${idx + 1}</td>
        <td><strong>${escapeHtml(l.fio)}</strong></td>
        <td><span class="badge badge--primary">${escapeHtml(l.sinf)}</span></td>
        <td>
          <strong>${escapeHtml(l.kitobNomi)}</strong>
          ${l.muallif ? `<span class="cell-sub">${escapeHtml(l.muallif)}</span>` : ''}
        </td>
        <td>${escapeHtml(l.olinganSana || '—')}</td>
        <td>${escapeHtml(l.qaytarishMuddati || '—')}</td>
        <td>${isRet ? escapeHtml(l.qaytarilganSana || '—') : '—'}</td>
        <td>${badge}</td>
      </tr>
    `;
  }).join('');
}

/* ---------- 2. Statistika, Bo'g'inlar, Grafiklar, Top-10 Kitoblar ---------- */
function getClassTier(sinf) {
  const m = String(sinf).match(/^(\d+)/);
  const g = m ? parseInt(m[1], 10) : 0;
  if (g >= 1 && g <= 4) return 'primary';
  if (g >= 5 && g <= 9) return 'middle';
  return 'high';
}

function renderAnalytics() {
  const loans = getPeriodLoans();
  const avgDays = calcAvgReadDays(loans);
  document.getElementById('avgReadDaysBadge').textContent =
    avgDays !== null ? `Örtaça öqiş muddati: ${avgDays} kun` : 'Örtaça öqiş muddati: —';

  const tiers = [
    { key: 'primary', title: 'Boşlanğiç (1–4-sinflar)', badge: '1–4' },
    { key: 'middle', title: 'Örta böğin (5–9-sinflar)', badge: '5–9' },
    { key: 'high', title: 'Yuqori böğin (10–11-sinflar)', badge: '10–11' }
  ];

  document.getElementById('tierGrid').innerHTML = tiers.map((t) => {
    const stList = dash.students.filter((s) => getClassTier(s.sinf) === t.key);
    const tLoans = loans.filter((l) => getClassTier(l.sinf) === t.key);
    const readers = new Set(tLoans.map((l) => String(l.oquvchiId))).size;
    const cov = stList.length > 0 ? Math.round((readers / stList.length) * 100) : 0;
    const avg = stList.length > 0 ? (tLoans.length / stList.length).toFixed(2) : '0.00';
    return `
      <div class="tier-card">
        <div class="tier-title">
          <span>${t.title}</span>
          <span class="badge badge--primary">${stList.length} öquvçi</span>
        </div>
        <div class="tier-metrics">
          <div class="tier-metric"><strong>${tLoans.length}</strong><span>Kitoblar</span></div>
          <div class="tier-metric"><strong>${cov}%</strong><span>Qamrov</span></div>
          <div class="tier-metric"><strong>${avg}</strong><span>1 öquvçiga</span></div>
        </div>
      </div>
    `;
  }).join('');

  // Top-10 eng ko'p o'qilgan kitoblar
  const bookMap = new Map();
  loans.forEach((l) => {
    const title = String(l.kitobNomi || '').trim();
    if (!title) return;
    const key = title.toLowerCase();
    if (!bookMap.has(key)) {
      bookMap.set(key, { title, author: String(l.muallif || '').trim(), total: 0, returned: 0, onHand: 0 });
    }
    const b = bookMap.get(key);
    b.total++;
    if (!b.author && l.muallif) b.author = String(l.muallif).trim();
    if (l.holat === 'Qaytarildi') b.returned++;
    else b.onHand++;
  });

  const topBooks = Array.from(bookMap.values())
    .sort((a, b) => b.total - a.total || b.returned - a.returned)
    .slice(0, 10);

  const tb = document.getElementById('topBooksTableBody');
  if (topBooks.length === 0) {
    tb.innerHTML = `<tr><td colspan="6" style="text-align:center; padding:28px; color:var(--text-muted);">Hali kitoblar qayd etilmagan.</td></tr>`;
  } else {
    tb.innerHTML = topBooks.map((b, idx) => `
      <tr>
        <td><strong>${idx + 1}</strong></td>
        <td><strong>${escapeHtml(b.title)}</strong></td>
        <td>${escapeHtml(b.author || '—')}</td>
        <td><span class="badge badge--primary">${b.total} marta</span></td>
        <td style="color:var(--green); font-weight:700;">${b.returned}</td>
        <td style="color:var(--amber); font-weight:700;">${b.onHand}</td>
      </tr>
    `).join('');
  }
}

function renderCharts() {
  if (typeof Chart === 'undefined') return;

  // 1. Oylar bo'yicha dinamika
  const mMap = new Map();
  dash.loans.forEach((l) => {
    const ym = (l.olinganSana || '').slice(0, 7);
    if (!ym) return;
    if (!mMap.has(ym)) mMap.set(ym, { total: 0, returned: 0 });
    mMap.get(ym).total++;
    if (l.holat === 'Qaytarildi') mMap.get(ym).returned++;
  });
  const mKeys = Array.from(mMap.keys()).sort();
  const mLabels = mKeys.length ? mKeys.map(formatUzMonthShort) : ['Ma\'lumot yöq'];
  const mTotals = mKeys.length ? mKeys.map((k) => mMap.get(k).total) : [0];
  const mRets = mKeys.length ? mKeys.map((k) => mMap.get(k).returned) : [0];

  const ctx1 = document.getElementById('monthlyChart');
  if (dash.charts.monthly) dash.charts.monthly.destroy();
  dash.charts.monthly = new Chart(ctx1, {
    type: 'bar',
    data: {
      labels: mLabels,
      datasets: [
        { label: 'Berilgan', data: mTotals, backgroundColor: '#0f766e', borderRadius: 6 },
        { label: 'Qaytarilgan', data: mRets, backgroundColor: '#16a34a', borderRadius: 6 }
      ]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: { legend: { position: 'bottom' } },
      scales: { y: { beginAtZero: true, ticks: { precision: 0 } } }
    }
  });

  // 2. Sinflar kesimida qamrov %
  const cStats = buildClassStats(getPeriodLoans()).sort((a, b) => compareClasses(a.sinf, b.sinf));
  const ctx2 = document.getElementById('coverageChart');
  if (dash.charts.coverage) dash.charts.coverage.destroy();
  dash.charts.coverage = new Chart(ctx2, {
    type: 'bar',
    data: {
      labels: cStats.map((c) => c.sinf),
      datasets: [{
        label: 'Qamrov (%)',
        data: cStats.map((c) => c.coverage),
        backgroundColor: '#0284c7',
        borderRadius: 5
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: { legend: { display: false } },
      scales: { y: { beginAtZero: true, max: 100 } }
    }
  });
}

/* ---------- 3. Sinf Statistikasi & 100 Ballik Reyting ---------- */
function buildClassStats(loansInput) {
  const today = getTodayStr();
  const map = new Map();

  dash.students.forEach((st) => {
    if (!map.has(st.sinf)) {
      map.set(st.sinf, {
        sinf: st.sinf,
        tier: getClassTier(st.sinf),
        studentCount: 0,
        readers: new Set(),
        totalLoans: 0,
        returned: 0,
        onHand: 0,
        overdue: 0,
        onTimeCount: 0
      });
    }
    map.get(st.sinf).studentCount++;
  });

  loansInput.forEach((l) => {
    const entry = map.get(l.sinf);
    if (!entry) return;
    entry.totalLoans++;
    entry.readers.add(String(l.oquvchiId));
    const isRet = l.holat === 'Qaytarildi';
    const isOver = !isRet && l.qaytarishMuddati && l.qaytarishMuddati < today;
    if (isRet) {
      entry.returned++;
      if (!l.qaytarishMuddati || !l.qaytarilganSana || l.qaytarilganSana <= l.qaytarishMuddati) {
        entry.onTimeCount++;
      }
    } else {
      entry.onHand++;
      if (isOver) entry.overdue++;
      else entry.onTimeCount++;
    }
  });

  const raw = Array.from(map.values()).map((c) => {
    const readerCount = c.readers.size;
    const coverage = c.studentCount > 0 ? Math.round((readerCount / c.studentCount) * 100) : 0;
    const avgPerStudent = c.studentCount > 0 ? +(c.totalLoans / c.studentCount).toFixed(2) : 0;
    const discipline = c.totalLoans > 0 ? Math.round((c.onTimeCount / c.totalLoans) * 100) : 0;
    return { ...c, readerCount, coverage, avgPerStudent, discipline };
  });

  const maxAvg = Math.max(...raw.map((c) => c.avgPerStudent), 0);

  return raw.map((c) => {
    let score = 0;
    if (c.totalLoans > 0) {
      const intensityPts = maxAvg > 0 ? (c.avgPerStudent / maxAvg) * 40 : 0;
      const coveragePts = (c.coverage / 100) * 40;
      const disciplinePts = (c.discipline / 100) * 20;
      score = +(intensityPts + coveragePts + disciplinePts).toFixed(1);
    }
    return { ...c, score };
  });
}

function sortRankedClasses(stats) {
  return stats.slice().sort((a, b) =>
    b.score - a.score ||
    b.avgPerStudent - a.avgPerStudent ||
    b.totalLoans - a.totalLoans ||
    compareClasses(a.sinf, b.sinf)
  );
}

function renderClassesReport() {
  const stats = buildClassStats(getPeriodLoans()).sort((a, b) => compareClasses(a.sinf, b.sinf));
  document.getElementById('classesTableBody').innerHTML = stats.map((c) => `
    <tr>
      <td><strong>${escapeHtml(c.sinf)}</strong></td>
      <td>${c.studentCount}</td>
      <td>${c.readerCount}</td>
      <td>
        <span class="mini-progress"><span class="mini-progress-fill" style="width:${c.coverage}%"></span></span>
        <strong>${c.coverage}%</strong>
      </td>
      <td><strong>${c.totalLoans}</strong></td>
      <td style="color:var(--green); font-weight:700;">${c.returned}</td>
      <td style="color:var(--amber); font-weight:700;">${c.onHand}</td>
      <td style="color:${c.overdue > 0 ? 'var(--red)' : 'var(--text-muted)'}; font-weight:700;">${c.overdue}</td>
    </tr>
  `).join('');
}

/* ---------- 4. Reyting, Dinamika (▲ / ▼), Nominatsiya & Faxriy Yorliq ---------- */
function getPrevMonthRankMap() {
  const pr = getPeriodRange();
  const baseMonth = pr.monthKey || getMonthStr(0);
  const prevYm = shiftMonthStr(baseMonth, -1);
  const prevLoans = filterLoansByRange(dash.loans, `${prevYm}-01`, `${prevYm}-31`);
  if (prevLoans.length === 0) return null;
  const rankedPrev = sortRankedClasses(buildClassStats(prevLoans));
  const map = new Map();
  rankedPrev.forEach((c, idx) => map.set(c.sinf, idx + 1));
  return map;
}

function renderRankings() {
  const periodLoans = getPeriodLoans();
  const allRanked = sortRankedClasses(buildClassStats(periodLoans));
  const prevRankMap = getPrevMonthRankMap();

  const filteredRanked = dash.rankTier === 'all'
    ? allRanked
    : allRanked.filter((c) => c.tier === dash.rankTier);

  // Top-10 kitobxon o'quvchilar
  const readerMap = new Map();
  periodLoans.forEach((l) => {
    const key = String(l.oquvchiId);
    if (!readerMap.has(key)) readerMap.set(key, { fio: l.fio, sinf: l.sinf, total: 0, returned: 0, onHand: 0 });
    const r = readerMap.get(key);
    r.total++;
    if (l.holat === 'Qaytarildi') r.returned++;
    else r.onHand++;
  });
  const topReaders = Array.from(readerMap.values())
    .sort((a, b) => b.total - a.total || b.returned - a.returned)
    .slice(0, 10);

  // Nominatsiya kartalari ("Eng kitobxon sinf" va "Eng faol öquvçi")
  const bestClass = allRanked[0] && allRanked[0].totalLoans > 0 ? allRanked[0] : null;
  const bestStudent = topReaders[0] || null;
  const pr = getPeriodRange();

  document.getElementById('winnerSpotlight').innerHTML = `
    <div class="winner-card">
      <div>
        <div class="winner-label">🏆 Eng kitobxon sinf (${escapeHtml(pr.label)})</div>
        <div class="winner-name">${bestClass ? `${escapeHtml(bestClass.sinf)} sinfi` : 'Hali aniqlanmagan'}</div>
        <div class="winner-meta">${bestClass ? `${bestClass.score} ball • ${bestClass.totalLoans} ta kitob • ${bestClass.coverage}% qamrov` : 'Kitoblar kiritilgaç avtomatik aniqlanadi'}</div>
      </div>
      ${bestClass ? `<button type="button" class="winner-btn" id="certClassBtn">🖨 Faxriy yorliq</button>` : ''}
    </div>

    <div class="winner-card">
      <div>
        <div class="winner-label">⭐ Eng faol kitobxon (${escapeHtml(pr.label)})</div>
        <div class="winner-name">${bestStudent ? escapeHtml(bestStudent.fio) : 'Hali aniqlanmagan'}</div>
        <div class="winner-meta">${bestStudent ? `${escapeHtml(bestStudent.sinf)} sinfi • ${bestStudent.total} ta kitob (${bestStudent.returned} qaytarilgan)` : 'Kitoblar kiritilgaç avtomatik aniqlanadi'}</div>
      </div>
      ${bestStudent ? `<button type="button" class="winner-btn" id="certStudentBtn">🖨 Faxriy yorliq</button>` : ''}
    </div>
  `;

  if (bestClass) {
    document.getElementById('certClassBtn').addEventListener('click', () => openCertModal('class', bestClass, pr.label));
  }
  if (bestStudent) {
    document.getElementById('certStudentBtn').addEventListener('click', () => openCertModal('student', bestStudent, pr.label));
  }

  const medals = ['🥇', '🥈', '🥉'];
  const top3 = filteredRanked.slice(0, 3);
  document.getElementById('podiumGrid').innerHTML = top3.map((c, idx) => `
    <div class="podium-card podium-card--${idx + 1}">
      <div class="podium-medal">${medals[idx]}</div>
      <div class="podium-class">${escapeHtml(c.sinf)} sinfi</div>
      <div class="podium-score">${c.score} / 100 ball</div>
      <div class="podium-meta">${c.totalLoans} ta kitob • Qamrov: ${c.coverage}% • Intizom: ${c.discipline}%</div>
    </div>
  `).join('');

  document.getElementById('rankingTableBody').innerHTML = filteredRanked.map((c, idx) => {
    const currRank = idx + 1;
    let deltaHtml = '<span class="delta-same">—</span>';
    if (prevRankMap && dash.rankTier === 'all' && prevRankMap.has(c.sinf)) {
      const diff = prevRankMap.get(c.sinf) - currRank;
      if (diff > 0) deltaHtml = `<span class="delta-up">▲ +${diff}</span>`;
      else if (diff < 0) deltaHtml = `<span class="delta-down">▼ ${diff}</span>`;
    }
    return `
      <tr>
        <td><strong>${idx < 3 ? medals[idx] : `${currRank}-örin`}</strong></td>
        <td>${deltaHtml}</td>
        <td><strong>${escapeHtml(c.sinf)}</strong></td>
        <td><span class="badge badge--primary">${c.score} ball</span></td>
        <td><strong>${c.totalLoans}</strong></td>
        <td>${c.avgPerStudent}</td>
        <td>${c.coverage}%</td>
        <td>${c.totalLoans > 0 ? `${c.discipline}%` : '—'}</td>
      </tr>
    `;
  }).join('');

  const topBody = document.getElementById('topReadersTableBody');
  if (topReaders.length === 0) {
    topBody.innerHTML = `<tr><td colspan="6" style="text-align:center; padding:28px; color:var(--text-muted);">Hali kitobxonlar faolligi qayd etilmagan.</td></tr>`;
  } else {
    topBody.innerHTML = topReaders.map((r, idx) => `
      <tr>
        <td><strong>${idx < 3 ? medals[idx] : idx + 1}</strong></td>
        <td><strong>${escapeHtml(r.fio)}</strong></td>
        <td><span class="badge badge--primary">${escapeHtml(r.sinf)}</span></td>
        <td><strong>${r.total}</strong></td>
        <td style="color:var(--green); font-weight:700;">${r.returned}</td>
        <td style="color:var(--amber); font-weight:700;">${r.onHand}</td>
      </tr>
    `).join('');
  }
}

/* ---------- 5. Oylik Hisobotlar ---------- */
function renderMonthlyReport() {
  const map = new Map();
  dash.loans.forEach((l) => {
    const mKey = (l.olinganSana || '').slice(0, 7);
    if (!mKey) return;
    if (!map.has(mKey)) map.set(mKey, { month: mKey, total: 0, returned: 0, onHand: 0, readers: new Set() });
    const m = map.get(mKey);
    m.total++;
    m.readers.add(String(l.oquvchiId));
    if (l.holat === 'Qaytarildi') m.returned++;
    else m.onHand++;
  });

  const rows = Array.from(map.values()).sort((a, b) => b.month.localeCompare(a.month));
  const tbody = document.getElementById('monthlyTableBody');
  if (rows.length === 0) {
    tbody.innerHTML = `<tr><td colspan="6" style="text-align:center; padding:32px; color:var(--text-muted);">Oylik hisobotlar kitob berila boşlangaç avtomatik şakllanadi.</td></tr>`;
    return;
  }

  tbody.innerHTML = rows.map((m) => {
    const rate = m.total > 0 ? Math.round((m.returned / m.total) * 100) : 0;
    return `
      <tr>
        <td><strong>${formatUzMonth(m.month)}</strong></td>
        <td><strong>${m.total}</strong></td>
        <td style="color:var(--green); font-weight:700;">${m.returned}</td>
        <td style="color:var(--amber); font-weight:700;">${m.onHand}</td>
        <td>${m.readers.size} nafar</td>
        <td>
          <span class="mini-progress"><span class="mini-progress-fill" style="width:${rate}%"></span></span>
          <strong>${rate}%</strong>
        </td>
      </tr>
    `;
  }).join('');
}

/* ---------- Rasmiy Blankada Hisobot Chop Etish ---------- */
function openOfficialReportModal() {
  const pr = getPeriodRange();
  const loans = getPeriodLoans();
  const today = getTodayStr();
  const stats = buildClassStats(loans).sort((a, b) => compareClasses(a.sinf, b.sinf));
  const ranked = sortRankedClasses(stats).slice(0, 3);

  const totalSt = dash.students.length;
  const readers = new Set(loans.map((l) => String(l.oquvchiId))).size;
  const cov = totalSt > 0 ? Math.round((readers / totalSt) * 100) : 0;
  const ret = loans.filter((l) => l.holat === 'Qaytarildi').length;
  const onHand = loans.length - ret;
  const overdue = loans.filter((l) => l.holat !== 'Qaytarildi' && l.qaytarishMuddati && l.qaytarishMuddati < today).length;

  document.getElementById('officialReportArea').innerHTML = `
    <div class="card-sheet">
      <div class="card-sheet-head">
        <div class="card-sheet-school">${SCHOOL_INFO.orgTop}<br>${SCHOOL_INFO.schoolName}</div>
        <div class="card-sheet-addr">${SCHOOL_INFO.address}</div>
        <div class="card-sheet-title">KUTUBXONA FAOLIYATI BÖYIÇA HISOBOT</div>
        <div style="font-size:0.84rem; margin-top:4px;">Davr: <strong>${escapeHtml(pr.label)}</strong> • Sana: <strong>${today}</strong></div>
      </div>

      <div class="card-meta-grid">
        <div><strong>Jami öquvçilar:</strong> ${totalSt} nafar</div>
        <div><strong>Faol kitobxonlar:</strong> ${readers} nafar (${cov}%)</div>
        <div><strong>Berilgan kitoblar:</strong> ${loans.length} ta</div>
        <div><strong>Qaytarilgan:</strong> ${ret} ta</div>
        <div><strong>Hozir qölda:</strong> ${onHand} ta</div>
        <div><strong>Muddati ötgan:</strong> ${overdue} ta</div>
      </div>

      <div style="font-size:0.84rem; margin-bottom:10px;">
        <strong>Eng faol sinflar (Top-3):</strong>
        ${ranked.map((c, i) => `${i + 1}. ${escapeHtml(c.sinf)} (${c.score} ball, ${c.totalLoans} kitob)`).join(' • ')}
      </div>

      <table class="card-print-table">
        <thead>
          <tr>
            <th>Sinf</th>
            <th>Öquvçilar</th>
            <th>Kitobxon</th>
            <th>Qamrov</th>
            <th>Berilgan</th>
            <th>Qaytarilgan</th>
            <th>Qölda</th>
            <th>Muddati ötgan</th>
          </tr>
        </thead>
        <tbody>
          ${stats.map((c) => `
            <tr>
              <td><strong>${escapeHtml(c.sinf)}</strong></td>
              <td>${c.studentCount}</td>
              <td>${c.readerCount}</td>
              <td>${c.coverage}%</td>
              <td>${c.totalLoans}</td>
              <td>${c.returned}</td>
              <td>${c.onHand}</td>
              <td>${c.overdue}</td>
            </tr>
          `).join('')}
        </tbody>
      </table>

      <div class="card-sheet-sign">
        <div>Maktab direktori: <strong>${SCHOOL_INFO.director}</strong> ____________</div>
        <div>MMIBDO': <strong>${SCHOOL_INFO.mmibdo}</strong> ____________</div>
        <div>Kutubxonaçi: <strong>${SCHOOL_INFO.librarian}</strong> ____________</div>
      </div>
    </div>
  `;
  document.getElementById('officialReportModal').classList.remove('hidden');
}

/* ---------- Faxriy Yorliq Modali ---------- */
function openCertModal(type, winner, periodLabel) {
  const titleText = type === 'class' ? `${winner.sinf} sinfi jamoasi` : `${winner.fio} (${winner.sinf} sinfi)`;
  const bodyText = type === 'class'
    ? `<strong>${escapeHtml(periodLabel)}</strong> davrida maktab kutubxonasida eng yuqori kitobxonlik faolligini körsatib (${winner.score} ball, ${winner.totalLoans} ta kitob, ${winner.coverage}% qamrov), <strong>"Eng kitobxon sinf"</strong> nominatsiyasi ğolibi bölgani uçun taqdirlanadi.`
    : `<strong>${escapeHtml(periodLabel)}</strong> davrida maktab kutubxonasidan eng köp kitob öqib (${winner.total} ta kitob), <strong>"Eng faol kitobxon"</strong> nominatsiyasi ğolibi bölgani uçun taqdirlanadi.`;

  document.getElementById('certArea').innerHTML = `
    <div class="cert-sheet">
      <div class="card-sheet-school">${SCHOOL_INFO.orgTop}<br>${SCHOOL_INFO.schoolName}</div>
      <div class="cert-title">FAXRIY YORLIQ</div>
      <div style="font-size:0.9rem; color:#475569;">Taqdirlanadi:</div>
      <div class="cert-recipient">${escapeHtml(titleText)}</div>
      <div class="cert-body">${bodyText}</div>
      <div class="cert-sign">
        <div>Maktab direktori: ${SCHOOL_INFO.director}</div>
        <div>Sana: ${getTodayStr()}</div>
      </div>
    </div>
  `;
  document.getElementById('certModal').classList.remove('hidden');
}

/* ---------- Telegram Qarzdorlar Eslatmasi (Nusxalash) ---------- */
async function copyOverdueForTelegram() {
  const today = getTodayStr();
  const overdue = dash.loans.filter((l) => l.holat !== 'Qaytarildi' && l.qaytarishMuddati && l.qaytarishMuddati < today);
  if (overdue.length === 0) {
    showToast('Muddati ötgan qarzdor kitoblar yöq!', 'success');
    return;
  }

  const byClass = new Map();
  overdue.forEach((l) => {
    if (!byClass.has(l.sinf)) byClass.set(l.sinf, []);
    byClass.get(l.sinf).push(l);
  });

  const lines = [`📚 26-son maktab kutubxonasi — Muddati ötgan kitoblar (${today})`, ''];
  Array.from(byClass.keys()).sort(compareClasses).forEach((sinf) => {
    lines.push(`📌 ${sinf} sinfi:`);
    byClass.get(sinf).forEach((l, i) => {
      const days = daysBetween(l.qaytarishMuddati, today);
      lines.push(`  ${i + 1}. ${l.fio} — "${l.kitobNomi}" (muddat: ${l.qaytarishMuddati}, +${days} kun keçikkan)`);
    });
    lines.push('');
  });
  lines.push(`Kutubxonaçi: ${SCHOOL_INFO.librarian}`);

  const text = lines.join('\n');
  try {
    await navigator.clipboard.writeText(text);
    showToast(`${overdue.length} ta qarzdor röyxati nusxalandi (Telegramga joylaşga tayyor)!`, 'success');
  } catch (_) {
    prompt('Quyidagi matnni nusxalang:', text);
  }
}

/* ---------- Excel (.xlsx / CSV) Eksport ---------- */
function exportExcelReport() {
  const pr = getPeriodRange();
  const loans = getPeriodLoans();
  const today = getTodayStr();
  const cStats = buildClassStats(loans).sort((a, b) => compareClasses(a.sinf, b.sinf));
  const ranked = sortRankedClasses(cStats);
  const overdue = loans.filter((l) => l.holat !== 'Qaytarildi' && l.qaytarishMuddati && l.qaytarishMuddati < today);

  if (typeof XLSX !== 'undefined') {
    const wb = XLSX.utils.book_new();

    const sRows = cStats.map((c) => ({
      'Sinf': c.sinf,
      'Öquvçilar': c.studentCount,
      'Faol kitobxonlar': c.readerCount,
      'Qamrov %': c.coverage,
      'Berilgan': c.totalLoans,
      'Qaytarilgan': c.returned,
      'Qölda': c.onHand,
      'Muddati ötgan': c.overdue
    }));
    XLSX.utils.book_append_sheet(wb, XLSX.utils.json_to_sheet(sRows), 'Sinflar_hisoboti');

    const rRows = ranked.map((c, i) => ({
      'Örin': i + 1,
      'Sinf': c.sinf,
      'Reyting bali': c.score,
      'Jami kitob': c.totalLoans,
      '1 öquvçiga': c.avgPerStudent,
      'Qamrov %': c.coverage,
      'Intizom %': c.discipline
    }));
    XLSX.utils.book_append_sheet(wb, XLSX.utils.json_to_sheet(rRows), 'Reyting');

    const lRows = loans.map((l, i) => ({
      '№': i + 1,
      'F.I.Ş.': l.fio,
      'Sinf': l.sinf,
      'Kitob nomi': l.kitobNomi,
      'Muallif': l.muallif,
      'Olingan sana': l.olinganSana,
      'Muddat': l.qaytarishMuddati,
      'Qaytarilgan sana': l.qaytarilganSana,
      'Holat': l.holat
    }));
    XLSX.utils.book_append_sheet(wb, XLSX.utils.json_to_sheet(lRows.length ? lRows : [{ 'Holat': "Ma'lumot yöq" }]), 'Oldi_berdi');

    const oRows = overdue.map((l, i) => ({
      '№': i + 1,
      'F.I.Ş.': l.fio,
      'Sinf': l.sinf,
      'Kitob nomi': l.kitobNomi,
      'Muddat': l.qaytarishMuddati,
      'Keçikkan kun': daysBetween(l.qaytarishMuddati, today)
    }));
    XLSX.utils.book_append_sheet(wb, XLSX.utils.json_to_sheet(oRows.length ? oRows : [{ 'Holat': 'Qarzdorlar yöq' }]), 'Qarzdorlar');

    XLSX.writeFile(wb, `Kutubxona_hisobot_${today}.xlsx`);
    showToast('Excel (.xlsx) hisobot yuklab olindi!', 'success');
    return;
  }

  // Oflayn zaxira: UTF-8 BOM CSV
  const headers = ['Sinf', 'Öquvçilar', 'Kitobxonlar', 'Qamrov %', 'Berilgan', 'Qaytarilgan', 'Qölda', 'Muddati ötgan'];
  const csvLines = [headers.join(',')].concat(
    cStats.map((c) => [c.sinf, c.studentCount, c.readerCount, c.coverage, c.totalLoans, c.returned, c.onHand, c.overdue].join(','))
  );
  const blob = new Blob(['\uFEFF' + csvLines.join('\n')], { type: 'text/csv;charset=utf-8;' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = `Kutubxona_hisobot_${today}.csv`;
  a.click();
  showToast('CSV hisobot yuklab olindi!', 'success');
}

function printSpecificModal(modalId) {
  const modal = document.getElementById(modalId);
  modal.classList.add('print-active-modal');
  document.body.classList.add('printing-modal');
  window.print();
  setTimeout(() => {
    modal.classList.remove('print-active-modal');
    document.body.classList.remove('printing-modal');
  }, 350);
}

/* ---------- Yordamchilar ---------- */
function readDemoLoans() { try { return JSON.parse(localStorage.getItem(DEMO_LOANS_KEY) || '[]'); } catch (_) { return []; } }

function compareClasses(a, b) {
  const ma = String(a).match(/^(\d+)\s*-?\s*(.*)$/);
  const mb = String(b).match(/^(\d+)\s*-?\s*(.*)$/);
  if (ma && mb) {
    const na = parseInt(ma[1], 10), nb = parseInt(mb[1], 10);
    if (na !== nb) return na - nb;
    return ma[2].localeCompare(mb[2]);
  }
  return String(a).localeCompare(String(b));
}

function getTodayStr() {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

function getMonthStr(offsetMonths) {
  const d = new Date();
  d.setMonth(d.getMonth() + offsetMonths);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`;
}

function shiftMonthStr(ym, delta) {
  const [y, m] = ym.split('-').map(Number);
  const d = new Date(y, m - 1 + delta, 1);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`;
}

function daysBetween(startIso, endIso) {
  const a = new Date(startIso + 'T00:00:00');
  const b = new Date(endIso + 'T00:00:00');
  return Math.round((b - a) / 86400000);
}

function formatUzMonth(ym) {
  if (!ym || !ym.includes('-')) return ym;
  const months = ['Yanvar','Fevral','Mart','Aprel','May','Iyun','Iyul','Avgust','Sentabr','Oktabr','Noyabr','Dekabr'];
  const [y, m] = ym.split('-');
  return `${y}-yil ${months[parseInt(m, 10) - 1] || m}`;
}

function formatUzMonthShort(ym) {
  if (!ym || !ym.includes('-')) return ym;
  const months = ['Yan','Fev','Mar','Apr','May','Iyn','Iyl','Avg','Sen','Okt','Noy','Dek'];
  const [y, m] = ym.split('-');
  return `${months[parseInt(m, 10) - 1] || m} ${y.slice(2)}`;
}

function escapeHtml(str) {
  return String(str || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;');
}

function showLoading(text) {
  document.getElementById('loadingText').textContent = text || 'Yuklanmoqda...';
  document.getElementById('loadingOverlay').classList.remove('hidden');
}
function hideLoading() { document.getElementById('loadingOverlay').classList.add('hidden'); }
function showToast(msg, type = 'info') {
  const wrap = document.getElementById('toastContainer');
  const el = document.createElement('div');
  el.className = `toast toast--${type}`;
  el.textContent = msg;
  wrap.appendChild(el);
  setTimeout(() => el.remove(), 2800);
}
