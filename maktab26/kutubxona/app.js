/* =========================================================
   26-son Maktab Kutubxonasi — Kutubxonaçi Sahifasi (app.js)
   ========================================================= */

// Google Apps Script Web App URL manzilini şu yerga qöying:
const API_URL = 'https://script.google.com/macros/s/AKfycbzi3qaRVv2JZJI0W6K3dHfwH1mmBiSv19RslxZpaBb9gm5IGx6T-8fh-UI9izfBWJpC/exec';

const PIN_LENGTH = 5;
const AUTH_KEY = 'kutubxona_admin_auth';
const DEMO_LOANS_KEY = 'kutubxona_demo_loans_v1';
const LIBRARIAN_NAME = 'Xuşroy Örozmetova';

// Excel fayldan olingan 458 nafar faol öquvçi (namoyiş zaxirasi)
const FALLBACK_STUDENTS_RAW = [["1","Amatov Umrbek Odilbek Öğili","1-A"],["2","Aminov Şahzod Tölqinoviç","1-A"],["3","Anatoliyev Mustafo Sanjarbek öğli","1-A"],["4","Baxromov Aslbek Ötkiroviç","1-A"],["5","Baxromova Malak Xursandbek qizi","1-A"],["6","Ikromova Munira Quvondiq qizi","1-A"],["7","Jumanazarova Marjona Boğibek qizi","1-A"],["8","Karimboyev Bunyodbek Anvar öğli","1-A"],["9","Kuranbayeva Lobar Umid qizi","1-A"],["10","Matnazarov Asrorbek Zakir öğli","1-A"],["11","Matyokubov Şoxjahon Muslimbek öğli","1-A"],["12","Maxsadbayeva Lolaxon Xursandbek qizi","1-A"],["13","Nazarboyeva Zilolaxon Maxkamboy qizi","1-A"],["14","Olimboyev Mustafo Xursand öğli","1-A"],["15","Olimov Usmon Jaloliddin öğli","1-A"],["16","Oybekova Mehriniso Akmal qizi","1-A"],["17","Pulatbayeva Barçinoy Xursandbek qizi","1-A"],["18","Pölatova Asaloy Ne'matjon qizi","1-A"],["19","Riyimboyeva Sohiba Sarvar qizi","1-A"],["20","Sardarova Muştariy Sanjar qizi","1-A"],["21","Xabibullayev Mustafo Xasanboy öğli","1-A"],["22","Ğayratova Malika Bekzodovna","1-A"],["23","Şokirov Fozilbek Hasan öğli","1-A"],["24","Şokirova Bibixonim Husan qizi","1-A"],["25","Şuxratova Muştariy Quvandiq qizi","1-A"],["26","Adilbekova Zilola Töli qizi","1-B"],["27","Aleksandrova Nozima Anvarbek qizi","1-B"],["28","Baxtiyorov Şamşod Behzod öğli","1-B"],["29","Davlatboyev Bobur Izzatbek öğli","1-B"],["30","Davronbekova Gulsevar Izzatbek qizi","1-B"],["31","Gulimov Oğabek Maşiripboy öğli","1-B"],["32","Ismailov Ixlosbek Ilhom öğli","1-B"],["33","Jumanazarov Zokir Şokir öğli","1-B"],["34","Kadambayev Mardonbek Utkir öğli","1-B"],["35","Komilova Mohidil Javlanbek qizi","1-B"],["36","Kuranbayev Şahriyor Marks öğli","1-B"],["37","Madaminova Şohzoda Mardonbek qizi","1-B"],["38","Maratov Ibratbek Izzatbek öğli","1-B"],["39","Murodova Kamola Jonibek qizi","1-B"],["40","Narmatova Gulçiroy Zakir qizi","1-B"],["41","Normatova Malak Zairjon qizi","1-B"],["42","Raxmonova Zuhra Sardor qizi","1-B"],["43","Rustamova Şaydo Farxod qizi","1-B"],["44","Urozmetova Farangiz Bektemirovna","1-B"],["45","Yusupboyeva Sabina Tursunboy qizi","1-B"],["46","Şonazarov Jahongir Jasurbek öğli","1-B"],["47","Abdullayeva Aziza Şerzod qizi","2-A"],["48","Anvarova Afruzaxon Furqat qizi","2-A"],["49","Bahodirov Jöşqinbek Hurmat öğli","2-A"],["50","Baxtiyarova Tajigul Marks qizi","2-A"],["51","Baxtiyorov Egambergan Azizbek öğli","2-A"],["52","Berdiyev Fozilbek Maxmudbek öğli","2-A"],["53","Davlatova Nigina Rişad qizi","2-A"],["54","Erkabayeva Muştariy Ravşanbek qizi","2-A"],["55","Farxodov Şohruzbek Şohzodbek öğli","2-A"],["56","Haydarova Gulsevar Erkin qizi","2-A"],["57","Ismoilova Asaloy Ilhombek qizi","2-A"],["58","Mangliyev Fayzbek Rustam Oğli","2-A"],["59","Muratova Kumuş Bahodir qizi","2-A"],["60","Olimboyeva Çarosxon Xursand qizi","2-A"],["61","Ollayarov Muhammadali Navrözbek öğli","2-A"],["62","Tajibayeva Nigina Hamra qizi","2-A"],["63","Tursinova Nafisaxon Ozodboy qizi","2-A"],["64","Uktamov Javohir Baxodir öğli","2-A"],["65","Urazbayeva Dilnura Siroj qizi","2-A"],["66","Xasanova Munisa San'at qizi","2-A"],["67","Xaytboyev Diyorbek Behzod öğli","2-A"],["68","Yuldaşev Boburşox Azizbek öğli","2-A"],["69","Zaripbayev Amirxon Ulugbek öğli","2-A"],["70","Ğayratov Amirxon Bekzodoviç","2-A"],["71","Şanazarov Muhammad Xamdam öğli","2-A"],["72","Açilova Maftuna Ilxam qizi","2-B"],["73","Bekçonov Umrbek Doniyorbek öğli","2-B"],["74","Davronbekov Arslonbek Ruslan öğli","2-B"],["75","Farxodov Jasurbek Farrux öğli","2-B"],["76","Gulimov Alibek Rinat öğli","2-B"],["77","Kuranbayeva Feruza Qudrat qizi","2-B"],["78","Muradov Abrorbek Jahongir öğli","2-B"],["79","Ozodov Asadbek Boğibek öğli","2-B"],["80","Quronboyeva Asaloy Bekmurod qizi","2-B"],["81","Raxmanov Alibek Alişer öğli","2-B"],["82","Saparbayev Kamol Raximboy öğli","2-B"],["83","Sapayeva Sabina Otabek qizi","2-B"],["84","Xaytboyeva Binafşa Boğibek qizi","2-B"],["85","Yakubbayev Jasurbek Xamidjan öğli","2-B"],["86","Yakubova Şakarjon Xursandbek qizi","2-B"],["87","Yusupova Gulçiroy Jasurbek qizi","2-B"],["88","Yusupova Çaros Azizbek qizi","2-B"],["89","Yöldoşova Madina Sunnatulla qizi","2-B"],["90","Anatoliyeva E'zoza Siroj qizi","3-A"],["91","Azodbayeva Asaloy Azamat qizi","3-A"],["92","Bekberganov Komronbek Doniyorbek öğli","3-A"],["93","Bekberganova Muxlisa Elyorbek qizi","3-A"],["94","Jumanazarov Şoxjahon Temur öğli","3-A"],["95","Jumanazarova Marvarid Jasurbek qizi","3-A"],["96","Kuranbayeva Dilnura Dilşad qizi","3-A"],["97","Murodov Elnur Bexzod öğli","3-A"],["98","Narmatov Ibrohim Xamdam öğli","3-A"],["99","Olimbayev Şohruh Azamat öğli","3-A"],["100","Otabekova Şahrizoda Sarvarbek qizi","3-A"],["101","Ozodova Malika Rustambek qizi","3-A"],["102","Qodirberganov Muhammad Jalol öğli","3-A"],["103","Romanberganov Oybek Odamboyeviç","3-A"],["104","Rustamova Madina Islombek qizi","3-A"],["105","Ruzimov Diyorbek Rustam öğli","3-A"],["106","Ruzmatova Öğiloy Oybek qizi","3-A"],["107","Uluğbekov Şerzodbek Jasurbek öğli","3-A"],["108","Vaxabjanov Xojibek Maxmud öğli","3-A"],["109","Şeripboyeva Jasmina Izzatbek qizi","3-A"],["110","Şonazarova Diana Jasurbek qizi","3-A"],["111","Aleksandrov Nodirbek Anvarbek öğli","3-B"],["112","Amatova Gavhar Odilbek qizi","3-B"],["113","Artikova Şabnam Zafarbek qizi","3-B"],["114","Bekberganova Aziza Umidbek qizi","3-B"],["115","Beknazarov Şohruzbek Azizbek öğli","3-B"],["116","Beknazarova Husniya Ergaşbek qizi","3-B"],["117","Erkabayeva Parizoda Ravşanbek qizi","3-B"],["118","Ilhamov In'omjon Izzat öğli","3-B"],["119","Komiljonov Otabek Ruslonbek öğli","3-B"],["120","Madirimova Şodiyona Jasur qizi","3-B"],["121","Maxsudova Begoyim Şarofbek qizi","3-B"],["122","Murodov Musobek Jonibek öğli","3-B"],["123","Muxammatsapayeva Malika Madraxim qizi","3-B"],["124","Otaboyev Mehrojbek Sirojbek öğli","3-B"],["125","Oçilov Sobirjon Ikrom öğli","3-B"],["126","Pölatova Nozima Ne'matjon qizi","3-B"],["127","Rustambayeva Lola Ergaşovna","3-B"],["128","Samandarova Sabina Kalandar qizi","3-B"],["129","Sodulloyeva Elnura Elmurod qizi","3-B"],["130","Tajiboyev Amirbek Jörabek Oviç","3-B"],["131","Uktambayev Hasanboy Nurddin öğli","3-B"],["132","Uktambayev Husanboy Nurddin öğli","3-B"],["133","Yuldaşova Sojida Behzod qizi","3-B"],["134","Yöldoşbayev Amirbek Azamat öğli","3-B"],["135","Zokirova Zarina Zokir qizi","3-B"],["136","Abdikarimov Abrorbek Fayzulla öğli","4-A"],["137","Abdikarimova Husnora Rustam qizi","4-A"],["138","Anatolyeva Adiba Siroj qizi","4-A"],["139","Baxodirov Xurşidbek Xursand öğli","4-A"],["140","Baxtiyarov Islombek Raşid öğli","4-A"],["141","Baxtiyorova Şahzoda Baxrom qizi","4-A"],["142","Bozarboyev Samandar Sardor öğli","4-A"],["143","Farxodov Umidjon Farrux öğli","4-A"],["144","Farxodova Malika Qahromon qizi","4-A"],["145","Ilhomov Mira'zam Sardoroviç","4-A"],["146","Jumaniyozov Otabek Oğabek öğli","4-A"],["147","Kadambayeva Madina Utkir qizi","4-A"],["148","Karimov Jahongir Azamat öğli","4-A"],["149","Komilov Javohir Javlanbek öğli","4-A"],["150","Kurbanboyeva Guli Azamat qizi","4-A"],["151","Maxsadbayev Ruslan Xursandbek öğli","4-A"],["152","Narimanova Şaydo Temurbek qizi","4-A"],["153","Otaboyeva Zilola Jörabek qizi","4-A"],["154","Oybekov Lazizbek Akmal öğli","4-A"],["155","Qadambayeva Farida Muxammad qizi","4-A"],["156","Tursinova Munisaxon Ozodboy qizi","4-A"],["157","Yakubova Osiyo Ğayrat qizi","4-A"],["158","Yuldoşov Elnur Bekpölat öğli","4-A"],["159","Yusupova Umida Oybek qizi","4-A"],["160","Şeripbayev Şohzod Şokir öğli","4-A"],["161","Aminov Javohir Muzaffar öğli","4-B"],["162","Atadjanov Xursandbek Baxrom öğli","4-B"],["163","Baxtiyarov Mardonbek Davronbek öğli","4-B"],["164","Baxtiyorova Samira Azizbek qizi","4-B"],["165","Berdiyev Asadbek Davlatoviç","4-B"],["166","Davlatboyev Behruzbek Izzatbek öğli","4-B"],["167","Davronbekova Gulzoda Ruslan qizi","4-B"],["168","Gulimova Zarina Rinat qizi","4-B"],["169","Jumanazarov Adhambek Boğibek öğli","4-B"],["170","Jumanov Ibroximjon Juman öğli","4-B"],["171","Karimbayeva Şirin San'at qizi","4-B"],["172","Kurbanov Zafarbek Yusup öğli","4-B"],["173","Madirimov Ruslan Bahodir öğli","4-B"],["174","Maxsudova Guloyim Şerzod qizi","4-B"],["175","Muxammatsapayev Şohruh Madraxim öğli","4-B"],["176","Normatov Abrorbek Zairjon öğli","4-B"],["177","Quronboyev Asilbek Bekmurod öğli","4-B"],["178","Rustamov Afruz Alişer öğli","4-B"],["179","Ruzimov Ruslanbek Ravşanbek öğli","4-B"],["180","Sabirov Uluğbek Sabir öğli","4-B"],["181","Saliyeva Ruhşona Ravşanbek qizi","4-B"],["182","Saparbayeva Barçinoy Şerali qizi","4-B"],["183","Sobirova Sarvinoz Şokir qizi","4-B"],["184","Yakupbayeva Şahnoza Umidjan qizi","4-B"],["185","Zaripbayeva Aziza Ulugbek qizi","4-B"],["186","Amanbayeva Şohzoda Nodirbek qizi","5-A"],["187","Aminov Akbar Maksudoviç","5-A"],["188","Aminov Şohruhxon Tölqinovicn","5-A"],["189","Baxadirova Zilola Jahongir qizi","5-A"],["190","Baxtiyorov Sulaymon Doniyoroviç","5-A"],["191","Muratov Sulaymon Şerzod öğli","5-A"],["192","Rajabova Şaydo Muxtorovna","5-A"],["193","Raximbayev Yöldoş Elmurod öğli","5-A"],["194","Riyimboyeva Nasiba Sarvar qizi","5-A"],["195","Rustamov Abror Anvar öğli","5-A"],["196","Saparbayev Hamza Hamdam öğli","5-A"],["197","Sultanov Şohjahon Tuyçibek öğli","5-A"],["198","Tajibayeva Sabina Hamra qizi","5-A"],["199","Töliboyev Ahror Ğulomjon öğli","5-A"],["200","Xaytbayeva Maftuna Azamat qizi","5-A"],["201","Xusainbayeva Xonzoda Nurbek qizi","5-A"],["202","Yangibayev Fayzbek Xamza öğli","5-A"],["203","Yuldaşev Xamroz Xamdam öğli","5-A"],["204","Yusupov Amirxon Odilbek öğli","5-A"],["205","Zaripbayev Uluğbek Dilşad öğli","5-A"],["206","Örazbayev Dilbek Siroj öğli","5-A"],["207","Adilbekov Şohruzbek Zohid öğli","5-B"],["208","Aleksandrov Asadbek Anvarbek öğli","5-B"],["209","Alimbayev Yunusbek Akmal öğli","5-B"],["210","Anatoliyeva Umida Sanjarbek qizi","5-B"],["211","Baxtiyorov Behruzbek Ildam öğli","5-B"],["212","Berdiyev Timur Davlatoviç","5-B"],["213","Jumanazarova Sabina Jasurbek qizi","5-B"],["214","Komilova Munojat Bektemir qizi","5-B"],["215","Kuranbayev Behruzbek Marks öğli","5-B"],["216","Maqsudova Mohira Azizbek qizi","5-B"],["217","Rajabboyev Arslonbek Bekmurod öğli","5-B"],["218","Tulibayev Nurbek Ravşanbek öğli","5-B"],["219","Yakubov Saidjon Jasurbek öğli","5-B"],["220","Yuldaşev Diyorbek Qahramon öğli","5-B"],["221","Yusupbayeva Sojida Muxtorbek qizi","5-B"],["222","Öktamov Mirjalol Ozod öğli","5-B"],["223","Şaripbayeva Mahliyo Quvondiq qizi","5-B"],["224","Alimbayeva Feruzaxon Azimbek qizi","6-A"],["225","Aminov Sulaymon Muzaffar öğli","6-A"],["226","Artikova Mehribon Umid qizi","6-A"],["227","Atanazarov Sarvarbek Javlan öğli","6-A"],["228","Axmedov Aslbek Eldor öğli","6-A"],["229","Açilova Şaydo Ilxam qizi","6-A"],["230","Baxtiyorova Sarvinoz Umar qizi","6-A"],["231","Bazarbayev Bexruzbek Anvar öğli","6-A"],["232","Davlatova Regina Rişad qizi","6-A"],["233","Farxodov Feruzbek Obidjon öğli","6-A"],["234","Ilhomova Oynura Sardorovna","6-A"],["235","Karimova Çaros Xursand qizi","6-A"],["236","Madaminov Boburbak Alişer öğli","6-A"],["237","Madaminova Begoyim Şanazar qizi","6-A"],["238","Muradova Sevinçoy Jahongir qizi","6-A"],["239","Otabayeva Husniya Gulamjan qizi","6-A"],["240","Pölatbayev Pölatjon Xursandbek öğli","6-A"],["241","Rajapov Akbar Omonboy öğli","6-A"],["242","Raximberganov Boburjon Xusan öğli","6-A"],["243","Raxmonov Feruzbek Sardor öğli","6-A"],["244","Rustamova Sevinçoy Bahrom qizi","6-A"],["245","Tajibayeva Durdona Kenjaboy qizi","6-A"],["246","Tulibayev Mannonbek Farruxbek","6-A"],["247","Tölibayev Bunyodbek Faxriddin öğli","6-A"],["248","Xujaniyazov Raxmatullo Xujaniyaz öğli","6-A"],["249","Yakubova Bekajon Jasurbek qizi","6-A"],["250","Şanazarova Munisaxon Xamdam qizi","6-A"],["251","Abdullayev Şoxzod Şerzod öğli","7-A"],["252","Allaberganova Dilnura Jamol qizi","7-A"],["253","Atabayev Ruslanbek Ramil öğli","7-A"],["254","Baxtiyorov Sarvarbek Anvarbek öğli","7-A"],["255","Baxtiyorova Bonu Davronbek qizi","7-A"],["256","Baxtiyorova Diyora Azizbek qizi","7-A"],["257","Bazarbaeva Malika Umidjon qizi","7-A"],["258","Ismoilova Sevinçoy Ğulomjon qizi","7-A"],["259","Jumabaeva Dilnura Ergaş qizi","7-A"],["260","Jumanazarov Bunyod Beknazar öğli","7-A"],["261","Kadirova Dilroz Sanjarbek qizi","7-A"],["262","Madaminova Şakarjon Ğayrat qizi","7-A"],["263","Narimanov Ilyosbek Zafar öğli","7-A"],["264","Narmatova Muslimaoy San'at qizi","7-A"],["265","Otaxonov Tohirbek Uluğbek öğli","7-A"],["266","Riyimboyev Asadbek Sarvar öğli","7-A"],["267","Rustamova Dilafruz Öktam qizi","7-A"],["268","Saparbayev Aslbek Mansurbek öğli","7-A"],["269","Xasanova Mubinabonu San'at qizi","7-A"],["270","Yangiboev Xurşidbek Xursand öğli","7-A"],["271","Yuldaşeva Kumuşoy Azizbek qizi","7-A"],["272","Zaripbayeva Zarnigor Uluğbek qizi","7-A"],["273","Öktamov Komronbek Ozod öğli","7-A"],["274","Şanazarov Jahongir Maqsud öğli","7-A"],["275","Amatova Durdona Odilbek qizi","7-B"],["276","Baxtiyorov Saidjon Ildam öğli","7-B"],["277","Beknazarova Gulinur Ğayratjon qizi","7-B"],["278","Davronbekova Dilnura Ruslan qizi","7-B"],["279","Jumanazarov Amirbek Temur öğli","7-B"],["280","Jumanazarova Nafisa Temur qizi","7-B"],["281","Jumaniyazova Nozimaxon Oybek qizi","7-B"],["282","Kuranbayev Şoxjahon Marks öğli","7-B"],["283","Matkarimova Çaros Davlatboy qizi","7-B"],["284","Matniyazova E'zoza Jahongir qizi","7-B"],["285","Narmatova Zuhra Zakir qizi","7-B"],["286","Oçilov Umruzok San'at öğli","7-B"],["287","Raximbayeva Şoxnoza Elmurod qizi","7-B"],["288","Sabirboyev Behruzbek Baxtiyor öğli","7-B"],["289","Saparbayev Jasurbek Şerali öğli","7-B"],["290","Sobirova Madina Şokir qizi","7-B"],["291","Toxirova Osiyo Bekpölat qizi","7-B"],["292","Xasanov Bunyodbek Qadamboy öğli","7-B"],["293","Xudayberganov Azimjon Ganga öğli","7-B"],["294","Xusainbaeva Şakarjon Nurbek qizi","7-B"],["295","Yakupbayeva Şoxzoda Umidjan qizi","7-B"],["296","Yuldaşev Farxod Öktamboy öğli","7-B"],["297","Yusupova Kumuşbibi Sobirjonovna","7-B"],["298","Şeripbayeva Mohunur Şokir qizi","7-B"],["299","Şermatova Asal Jasurbek qizi","7-B"],["300","Abdiraximov Şahriyor Tohir öğli","8-A"],["301","Amanboev Doniyor Otabek öğli","8-A"],["302","Amanboeva Gulyor Otabek qizi","8-A"],["303","Atamuratov Abdulaziz Bekzod öğli","8-A"],["304","Axmedova Asal Eldor qizi","8-A"],["305","Baxodirov Doniyorbek Xursand öğli","8-A"],["306","Bekberganova Nozima Umidbek qizi","8-A"],["307","Beknazarova Şaxzoda Izzat qizi","8-A"],["308","Doniyorbekov Nurbek Doniyorbek öğli","8-A"],["309","Jumabaev Xondamir Davranbek öğli","8-A"],["310","Jumabaeva Lobar Ortiqbay qizi","8-A"],["311","Karimbaeva Marjona San'at qizi","8-A"],["312","Kuranbaev Begzodbek Dilşod öğli","8-A"],["313","Matqurbanova Nafisa Uyğun qizi","8-A"],["314","Muratova Gullola Şerzod qizi","8-A"],["315","Muxammadsapaev Şoxjaxon Madraximoviç","8-A"],["316","Oçilbaev Sarvar Ğafur öğli","8-A"],["317","Qadirova Maxfuza Fayzulla qizi","8-A"],["318","Rajabboeva Azizaxon Bekmurod qizi","8-A"],["319","Ruzimbaev Artur Ğayrat öğli","8-A"],["320","Ruzimbaev Boburbek Akmal öğli","8-A"],["321","Ruzmetov Suxrob Otabek öğli","8-A"],["322","Rözimboeva Jasmina Tölqin qizi","8-A"],["323","Rözimova Malika Raximboy qizi","8-A"],["324","Sadillaeva Dilnura Elmurod qizi","8-A"],["325","Sultanov Firdavs Tuyçibek öğli","8-A"],["326","Tursinova Oydinoy Ozodboy qizi","8-A"],["327","Xajiev Sarvarbek Anvar öğli","8-A"],["328","Yuldaşev Nizomiddin Siroj öğli","8-A"],["329","Yöldoşbaev Aslbek Azamat öğli","8-A"],["330","Yöldoşeva Gulçiroy Kamol qizi","8-A"],["331","Zaripov Aslbek Azamat öğli","8-A"],["332","Şamuratov Zafarbek Zoxid öğli","8-A"],["333","Şermatov Mexrbek Ötkir öğli","8-A"],["334","Abdukarimova Gulruxsor Rustam qizi","9-A"],["335","Alimbayeva Muxlisa Azimbek qizi","9-A"],["336","Farxodova Parizod Obidjon qizi","9-A"],["337","Jumanazarova Zarnigor Qodirbergan qizi","9-A"],["338","Madrimova Dilnura Omonboy qizi","9-A"],["339","Matnazarova Durdona Jasurbek qizi","9-A"],["340","Muratova Malak Şerzod qizi","9-A"],["341","Narmatova Munisa Zakir qizi","9-A"],["342","Narmetov Şeribboy San'at öğli","9-A"],["343","Otabaev Fayzbek Gulamjan öğli","9-A"],["344","Otoboev Nurbek Oybek öğli","9-A"],["345","Oçilboyev Orif Ğulomjon öğli","9-A"],["346","Ramanova Farangiz Bekbergan qizi","9-A"],["347","Raximboyeva Gulnoza Elmurod qizi","9-A"],["348","Raxmonov Azizbek Sardor öğli","9-A"],["349","Ruzimov Rasulbek Ravşanbek öğli","9-A"],["350","Ruzmatova Nuroy Oybek qizi","9-A"],["351","Saparbayeva Sevinçoy Şerali qizi","9-A"],["352","Toxirov Jöşqinbek Bekpölat öğli","9-A"],["353","Tulibayeva Dilnoza Farrux qizi","9-A"],["354","Vaxabjanov Saloxiddin Oybek öğli","9-A"],["355","Yakubov Nusrat Ğayrat öğli","9-A"],["356","Yangibaev Xudoyşukur Tölik öğli","9-A"],["357","Yangiboyeva Sarvinoz Xamidjon qizi","9-A"],["358","Yusupov Jahongirmirzo Odilbek öğli","9-A"],["359","Yusupova Xadiça Azamat qizi","9-A"],["360","Zaripbaeva Mahliyo Umidjan qizi","9-A"],["361","Adilbekov Kutlimurod Muzaffar öğli","9-B"],["362","Adilbekova Ruzonna Zohid qizi","9-B"],["363","Alimbaev Ibrohim Akmal öğli","9-B"],["364","Atabayeva Nafosat Ramil qizi","9-B"],["365","Atanazarova Dilnura Javlan qizi","9-B"],["366","Bazarbayeva Şabnamoy Anvar qizi","9-B"],["367","Bazarboev Murodjon Umidjon öğli","9-B"],["368","Karimbaeva E'zoza Jasur qizi","9-B"],["369","Karimboeva Marvarid San'at qizi","9-B"],["370","Karimov Jöşqinbek Javlanbek öğli","9-B"],["371","Madaminov Şohrux Murodjon öğli","9-B"],["372","Rustamova Çarosxon Bahrom qizi","9-B"],["373","Ruzimbaev Fayzbek Dilmurod öğli","9-B"],["374","Sabirova Sarvinoz Elbek qizi","9-B"],["375","Xasanov Behruzbek Qadamboy öğli","9-B"],["376","Xujanapasov Azizbek Ergaş öğli","9-B"],["377","Yangibayeva Umida Umidjon qizi","9-B"],["378","Yangiboyeva Nafisaxon Xursand qizi","9-B"],["379","Yusupov Jamşidbek Soliy öğli","9-B"],["380","Yöldoşboev Ozodbek Azamat öğli","9-B"],["381","Şamuratov Jamolbek Xurşid öğli","9-B"],["382","Şeripbaeva Dilrabo Anvar qizi","9-B"],["383","Şermatov Jöşqinbek Jasurbek öğli","9-B"],["384","Amanbayev Azizbek Nodirbek öğli","10-A"],["385","Atamurotova Farangiz Bekzod qizi","10-A"],["386","Axmedova Sevinç Atamurat qizi","10-A"],["387","Baltabayev Şoxjaxon Jasurbek öğli","10-A"],["388","Baltabayeva Şoxsanam Jasurbek qizi","10-A"],["389","Baxtiyorov Behruzbek Davronbekoviç","10-A"],["390","Jumanazarova Xusniya Temur qizi","10-A"],["391","Karimboyeva Jasmina Anvar qizi","10-A"],["392","Karimboyeva Nozima Jasur qizi","10-A"],["393","Ollomov Arslonbek Kuvondikoviç","10-A"],["394","Qadamboyeva Oynura Bahodir qizi","10-A"],["395","Qadamboyeva Xamida Ozod qizi","10-A"],["396","Rustamboyev Amirxon Ergaş öğli","10-A"],["397","Rözmatova Dilnura Dilşod qizi","10-A"],["398","Rözmatova Dinora Örinboy qizi","10-A"],["399","Rözmetova Zilola Otabek qizi","10-A"],["400","Tilloyev Jöşqinbek Öktam öğli","10-A"],["401","Voxobjonova Nozima Oybek qizi","10-A"],["402","Xudarganov Behruz Xamro öğli","10-A"],["403","Yakubova Nozima Jasurbek qizi","10-A"],["404","Yangiboyeva Farangiz Xamza qizi","10-A"],["405","Yangiboyeva Zilolaxon Tölik qizi","10-A"],["406","Yöldoşev Xasan Öktamboy öğli","10-A"],["407","Yöldoşev Xusan Öktamboy öğli","10-A"],["408","Zaripbayeva Dilrabo Dilşad qizi","10-A"],["409","Abdrimov Şoxruhbek Bekpölat öğli","10-B"],["410","Alimboyeva Sadoqat Azimbek qizi","10-B"],["411","Jumanazarova Zebuniso Beknazar qizi","10-B"],["412","Jumanazarova Şabnamoy Jonibek qizi","10-B"],["413","Madaminova Umida Alişer qizi","10-B"],["414","Mangliyeva Gulhayo Anvarovna","10-B"],["415","Mangliyeva Öğiloy Rustam qizi","10-B"],["416","Qadamboyev Şoxruhbek Muxammad öğli","10-B"],["417","Qodirov Hamrozbek Sanjarbek öğli","10-B"],["418","Rajabov Alibek Umirbek öğli","10-B"],["419","Rustamboyeva Maftuna Rasulbek qizi","10-B"],["420","Rözimboyev Feruzbek Dilmurod öğli","10-B"],["421","Rözimov Sarvar Anvar öğli","10-B"],["422","Sadullayev Dilmurod Elmurod öğli","10-B"],["423","Saparboyeva Zulayxo Mansurbek qizi","10-B"],["424","Tajimuratov Javohir Umid öğli","10-B"],["425","Xusainboyeva Ozoda Nurbek qizi","10-B"],["426","Zaripov Azizbek Xikmat öğli","10-B"],["427","Şaripboyeva Lobar Hamro qizi","10-B"],["428","Abdikarimov Mahkambek Rustam öğli","11-A"],["429","Abdikarimova Mahliyo Fayzulla qizi","11-A"],["430","Baltaboyev Asadbek Batir öğli","11-A"],["431","Baxtiyarova Gulira'no Timur qizi","11-A"],["432","Baxtiyorov Feruzbek Dilmurod öğli","11-A"],["433","Bazarbayev Zafar Farxod öğli","11-A"],["434","Gulimov Sardorbek Yöldoş öğli","11-A"],["435","Ismoilov Jalolbek Ğulom öğli","11-A"],["436","Ismoilov Zafarbek Ne'matjon öğli","11-A"],["437","Jumaboyev Saidkamol Davronbekoviç","11-A"],["438","Karimboyev Ğiyosbek Muxtorbek öğli","11-A"],["439","Karimboyeva Jayrona Anvar qizi","11-A"],["440","Karimboyeva Mahliyo Madiyor qizi","11-A"],["441","Karimova Saporgul Xursand qizi","11-A"],["442","Karimova Umida Oman qizi","11-A"],["443","Otaboyev Aslbek Oybek öğli","11-A"],["444","Otajanova Dilşoda Şerzod qizi","11-A"],["445","Raimberganov Xudoyor Qodirbergon öğli","11-A"],["446","Raimboyeva Ma'suma Hamro qizi","11-A"],["447","Rajabova Gulyor Ikrom qizi","11-A"],["448","Rajabova Maftuna Soliy qizi","11-A"],["449","Rustamova Farangiz Alişer qizi","11-A"],["450","Rözmatova Kumuş Örinboy qizi","11-A"],["451","Sobirboyeva Muştariybonu Baxtiyor qizi","11-A"],["452","Soliboyeva Muxlisa Ğulomjon qizi","11-A"],["453","Soliyboyeva Muşkulşod Umrbek qizi","11-A"],["454","Soporboyeva Gulrux Mansurbek qizi","11-A"],["455","Töliboyeva Hilola Ravşanbek qizi","11-A"],["456","Yakupbayeva Gulzoda Umidjon qizi","11-A"],["457","Yuldaşeva Şirinoy Öktamboy qizi","11-A"],["458","Öktamov Sanjar Şerzod öğli","11-A"]];
const FALLBACK_STUDENTS = FALLBACK_STUDENTS_RAW.map(([id, fio, sinf]) => ({ id, fio, sinf, holat: 'Faol' }));

const state = {
  pinInput: '',
  students: [],
  loans: [],
  selectedClass: null,
  globalSearch: '',
  classSearch: '',
  classFilter: 'all',
  activeStudent: null,
  acIndex: -1,
  acItems: []
};

const isDemoMode = () => !API_URL || API_URL === 'GOOGLE_APPS_SCRIPT_URL_BU_YERGA';

document.addEventListener('DOMContentLoaded', () => {
  initPinScreen();
  initControls();
  initBookAutocomplete();
  if (sessionStorage.getItem(AUTH_KEY)) {
    unlockApp();
  }
});

/* ---------- PIN-kod ---------- */
function initPinScreen() {
  document.querySelector('.pin-keypad').addEventListener('click', (e) => {
    const btn = e.target.closest('button');
    if (!btn) return;
    if (btn.dataset.key) appendPin(btn.dataset.key);
    else if (btn.dataset.action === 'clear') { state.pinInput = ''; renderPinDots(); }
    else if (btn.dataset.action === 'back') { state.pinInput = state.pinInput.slice(0, -1); renderPinDots(); }
  });

  document.addEventListener('keydown', (e) => {
    if (document.getElementById('pinScreen').classList.contains('hidden')) return;
    if (/^\d$/.test(e.key)) appendPin(e.key);
    else if (e.key === 'Backspace') { state.pinInput = state.pinInput.slice(0, -1); renderPinDots(); }
    else if (e.key === 'Escape') { state.pinInput = ''; renderPinDots(); }
  });
}

let pinChecking = false;

async function appendPin(digit) {
  if (pinChecking || state.pinInput.length >= PIN_LENGTH) return;
  state.pinInput += digit;
  document.getElementById('pinError').textContent = '';
  renderPinDots();

  if (state.pinInput.length === PIN_LENGTH) {
    await verifyPinOnServer(state.pinInput);
  }
}

async function verifyPinOnServer(pin) {
  if (isDemoMode()) {
    sessionStorage.setItem(AUTH_KEY, pin);
    unlockApp();
    return;
  }

  pinChecking = true;
  showLoading('PIN-kod tekşirilmoqda...');
  try {
    const res = await fetch(API_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify({ action: 'verifyPin', pin })
    });
    const data = await res.json();
    if (data && data.ok) {
      sessionStorage.setItem(AUTH_KEY, pin);
      unlockApp();
    } else {
      showPinError('PIN-kod notöğri. Qayta urinib köring.');
    }
  } catch (err) {
    showPinError('Server bilan boğlanişda xatolik. Qayta urinib köring.');
  } finally {
    pinChecking = false;
    hideLoading();
  }
}

function showPinError(msg) {
  const card = document.getElementById('pinCard');
  document.querySelectorAll('.pin-dot').forEach((d) => d.classList.add('error'));
  document.getElementById('pinError').textContent = msg;
  card.classList.remove('shake');
  void card.offsetWidth;
  card.classList.add('shake');
  setTimeout(() => { state.pinInput = ''; renderPinDots(); }, 420);
}

function renderPinDots() {
  document.querySelectorAll('.pin-dot').forEach((dot, idx) => {
    dot.classList.toggle('filled', idx < state.pinInput.length);
    dot.classList.remove('error');
  });
}

function unlockApp() {
  document.getElementById('pinScreen').classList.add('hidden');
  document.getElementById('appMain').classList.remove('hidden');
  if (isDemoMode()) document.getElementById('demoBanner').classList.remove('hidden');
  loadAllData();
}

/* ---------- Boshqaruv Hodisalari ---------- */
function initControls() {
  document.getElementById('refreshBtn').addEventListener('click', loadAllData);
  document.getElementById('lockBtn').addEventListener('click', () => {
    sessionStorage.removeItem(AUTH_KEY);
    state.pinInput = '';
    renderPinDots();
    document.getElementById('appMain').classList.add('hidden');
    document.getElementById('pinScreen').classList.remove('hidden');
  });

  const gSearch = document.getElementById('globalSearchInput');
  const gClear = document.getElementById('clearGlobalSearch');
  gSearch.addEventListener('input', () => {
    state.globalSearch = gSearch.value.trim().toLowerCase();
    gClear.classList.toggle('hidden', !state.globalSearch);
    renderFoldersOrGlobalSearch();
  });
  gClear.addEventListener('click', () => {
    gSearch.value = '';
    state.globalSearch = '';
    gClear.classList.add('hidden');
    renderFoldersOrGlobalSearch();
  });

  document.getElementById('backToFoldersBtn').addEventListener('click', () => {
    state.selectedClass = null;
    state.classSearch = '';
    state.classFilter = 'all';
    document.getElementById('classSearchInput').value = '';
    document.querySelectorAll('#classFilterPills .sub-pill').forEach((p, i) => p.classList.toggle('active', i === 0));
    document.getElementById('classDetailView').classList.add('hidden');
    document.getElementById('foldersView').classList.remove('hidden');
    renderFoldersOrGlobalSearch();
  });

  document.getElementById('classSearchInput').addEventListener('input', (e) => {
    state.classSearch = e.target.value.trim().toLowerCase();
    renderClassDetail();
  });

  document.getElementById('classFilterPills').addEventListener('click', (e) => {
    const btn = e.target.closest('.sub-pill');
    if (!btn) return;
    state.classFilter = btn.dataset.cfilter;
    document.querySelectorAll('#classFilterPills .sub-pill').forEach((p) => p.classList.toggle('active', p === btn));
    renderClassDetail();
  });

  // Borrow modal
  document.getElementById('closeBorrowModal').addEventListener('click', closeBorrowModal);
  document.getElementById('cancelBorrowBtn').addEventListener('click', closeBorrowModal);
  document.getElementById('borrowModal').addEventListener('click', (e) => {
    if (e.target.id === 'borrowModal') closeBorrowModal();
  });
  document.getElementById('dueQuickChips').addEventListener('click', (e) => {
    const btn = e.target.closest('.chip-btn');
    if (!btn) return;
    const base = document.getElementById('borrowDateInput').value || getTodayStr();
    document.getElementById('dueDateInput').value = addDaysStr(base, parseInt(btn.dataset.days, 10));
  });
  document.getElementById('borrowForm').addEventListener('submit', handleBorrowSubmit);

  // History modal
  document.getElementById('closeHistoryModal').addEventListener('click', closeHistoryModal);
  document.getElementById('historyModal').addEventListener('click', (e) => {
    if (e.target.id === 'historyModal') closeHistoryModal();
  });
  document.getElementById('historyAddBookBtn').addEventListener('click', () => {
    const st = state.activeStudent;
    closeHistoryModal();
    if (st) openBorrowModal(st);
  });
  document.getElementById('historyPrintCardBtn').addEventListener('click', () => {
    const st = state.activeStudent;
    closeHistoryModal();
    if (st) openCardModal(st);
  });

  // Card Print modal
  document.getElementById('closeCardModal').addEventListener('click', closeCardModal);
  document.getElementById('cancelCardBtn').addEventListener('click', closeCardModal);
  document.getElementById('cardModal').addEventListener('click', (e) => {
    if (e.target.id === 'cardModal') closeCardModal();
  });
  document.getElementById('doPrintCardBtn').addEventListener('click', () => {
    printSpecificModal('cardModal');
  });
}

/* ---------- Kitob Nomi Avto-taklif (Smart Autocomplete) ---------- */
function buildBookCatalog() {
  const map = new Map();
  state.loans.forEach((l) => {
    const title = String(l.kitobNomi || '').trim();
    if (!title) return;
    const key = title.toLowerCase();
    if (!map.has(key)) {
      map.set(key, { title, author: String(l.muallif || '').trim(), count: 0 });
    }
    const entry = map.get(key);
    entry.count++;
    if (!entry.author && l.muallif) entry.author = String(l.muallif).trim();
  });
  return Array.from(map.values()).sort((a, b) => b.count - a.count || a.title.localeCompare(b.title));
}

function initBookAutocomplete() {
  const input = document.getElementById('bookTitleInput');
  const box = document.getElementById('bookSuggestions');

  const updateSuggestions = () => {
    const q = input.value.trim().toLowerCase();
    const catalog = buildBookCatalog();
    const matches = q
      ? catalog.filter((b) => b.title.toLowerCase().includes(q) || b.author.toLowerCase().includes(q)).slice(0, 7)
      : catalog.slice(0, 6);

    state.acItems = matches;
    state.acIndex = -1;

    if (matches.length === 0) {
      box.classList.add('hidden');
      return;
    }

    box.innerHTML = matches.map((b, idx) => `
      <button type="button" class="autocomplete-item" data-ac-idx="${idx}" role="option">
        <div>
          <span class="autocomplete-title">${escapeHtml(b.title)}</span>
          ${b.author ? `<span class="autocomplete-author">${escapeHtml(b.author)}</span>` : ''}
        </div>
        <span class="autocomplete-cnt">${b.count} marta</span>
      </button>
    `).join('');
    box.classList.remove('hidden');

    box.querySelectorAll('.autocomplete-item').forEach((btn) => {
      btn.addEventListener('mousedown', (e) => {
        e.preventDefault();
        selectAutocomplete(parseInt(btn.dataset.acIdx, 10));
      });
    });
  };

  input.addEventListener('input', updateSuggestions);
  input.addEventListener('focus', updateSuggestions);
  input.addEventListener('blur', () => setTimeout(() => box.classList.add('hidden'), 140));

  input.addEventListener('keydown', (e) => {
    if (box.classList.contains('hidden') || state.acItems.length === 0) return;
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      state.acIndex = (state.acIndex + 1) % state.acItems.length;
      highlightAutocomplete();
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      state.acIndex = (state.acIndex - 1 + state.acItems.length) % state.acItems.length;
      highlightAutocomplete();
    } else if (e.key === 'Enter' && state.acIndex >= 0) {
      e.preventDefault();
      selectAutocomplete(state.acIndex);
    } else if (e.key === 'Escape') {
      box.classList.add('hidden');
    }
  });
}

function highlightAutocomplete() {
  document.querySelectorAll('#bookSuggestions .autocomplete-item').forEach((el, idx) => {
    el.classList.toggle('is-focused', idx === state.acIndex);
  });
}

function selectAutocomplete(idx) {
  const item = state.acItems[idx];
  if (!item) return;
  document.getElementById('bookTitleInput').value = item.title;
  if (item.author) {
    document.getElementById('bookAuthorInput').value = item.author;
  }
  document.getElementById('bookSuggestions').classList.add('hidden');
}

/* ---------- Ma'lumotlarni Yuklash ---------- */
async function loadAllData() {
  showLoading("Ma'lumotlar yuklanmoqda...");
  try {
    if (isDemoMode()) {
      state.students = FALLBACK_STUDENTS;
      state.loans = readDemoLoans();
    } else {
      const res = await fetch(`${API_URL}?action=getAll`);
      const data = await res.json();
      if (!data.ok) throw new Error(data.error || "Ma'lumotlarni yuklab bölmadi");
      state.students = data.students || [];
      state.loans = data.loans || [];
    }
    renderAll();
  } catch (err) {
    showToast(`Xatolik: ${err.message}`, 'error');
  } finally {
    hideLoading();
  }
}

function renderAll() {
  renderTopKpis();
  if (state.selectedClass) renderClassDetail();
  else renderFoldersOrGlobalSearch();
}

function renderTopKpis() {
  const today = getTodayStr();
  const classes = new Set(state.students.map((s) => s.sinf));
  const active = state.loans.filter((l) => l.holat !== 'Qaytarildi');
  const overdue = active.filter((l) => l.qaytarishMuddati && l.qaytarishMuddati < today);
  const returned = state.loans.filter((l) => l.holat === 'Qaytarildi');

  document.getElementById('topTotalStudents').textContent = state.students.length;
  document.getElementById('topTotalClasses').textContent = `${classes.size} ta sinf`;
  document.getElementById('topActiveLoans').textContent = active.length;
  document.getElementById('topOverdue').textContent = overdue.length;
  document.getElementById('topReturned').textContent = returned.length;
}

/* ---------- 1-Ko'rinish: Sinflar Papkalari ---------- */
function renderFoldersOrGlobalSearch() {
  const searchResEl = document.getElementById('globalSearchResults');
  const foldersCont = document.getElementById('foldersContainer');

  if (state.globalSearch) {
    foldersCont.classList.add('hidden');
    searchResEl.classList.remove('hidden');
    const matched = state.students.filter((s) =>
      s.fio.toLowerCase().includes(state.globalSearch) ||
      s.sinf.toLowerCase().includes(state.globalSearch)
    ).slice(0, 60);

    if (matched.length === 0) {
      searchResEl.innerHTML = `<div class="empty-state">"${escapeHtml(state.globalSearch)}" böyiça öquvçi topilmadi.</div>`;
    } else {
      searchResEl.innerHTML = matched.map((st, i) => renderStudentCardHtml(st, i + 1, true)).join('');
      bindStudentCardEvents(searchResEl);
    }
    return;
  }

  searchResEl.classList.add('hidden');
  foldersCont.classList.remove('hidden');

  const today = getTodayStr();
  const classMap = new Map();
  state.students.forEach((st) => {
    if (!classMap.has(st.sinf)) classMap.set(st.sinf, { sinf: st.sinf, count: 0, active: 0, overdue: 0, returned: 0 });
    classMap.get(st.sinf).count++;
  });

  state.loans.forEach((l) => {
    const entry = classMap.get(l.sinf);
    if (!entry) return;
    if (l.holat === 'Qaytarildi') entry.returned++;
    else {
      entry.active++;
      if (l.qaytarishMuddati && l.qaytarishMuddati < today) entry.overdue++;
    }
  });

  const sortedClasses = Array.from(classMap.values()).sort((a, b) => compareClasses(a.sinf, b.sinf));
  const grid = document.getElementById('folderGrid');
  grid.innerHTML = sortedClasses.map((c) => `
    <button type="button" class="folder-card" data-open-class="${escapeHtml(c.sinf)}">
      <div class="folder-top">
        <span class="folder-name">${escapeHtml(c.sinf)}</span>
        <span class="folder-count">${c.count} öquvçi</span>
      </div>
      <div class="folder-stats">
        <span class="badge ${c.active > 0 ? 'badge--amber' : 'badge--muted'}">Qölda: ${c.active}</span>
        ${c.overdue > 0 ? `<span class="badge badge--red">Keçikkan: ${c.overdue}</span>` : ''}
        <span class="badge badge--green">Qaytarilgan: ${c.returned}</span>
      </div>
    </button>
  `).join('');

  grid.querySelectorAll('[data-open-class]').forEach((card) => {
    card.addEventListener('click', () => openClassFolder(card.dataset.openClass));
  });
}

function openClassFolder(sinfName) {
  state.selectedClass = sinfName;
  document.getElementById('activeClassTitle').textContent = `${sinfName} sinfi`;
  document.getElementById('foldersView').classList.add('hidden');
  document.getElementById('classDetailView').classList.remove('hidden');
  renderClassDetail();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

/* ---------- 2-Ko'rinish: Sinf Ichi ---------- */
function renderClassDetail() {
  const today = getTodayStr();
  const classStudents = state.students.filter((s) => s.sinf === state.selectedClass);

  const filtered = classStudents.filter((st) => {
    if (state.classSearch && !st.fio.toLowerCase().includes(state.classSearch)) return false;
    const stLoans = getStudentLoans(st.id);
    const active = stLoans.filter((l) => l.holat !== 'Qaytarildi');
    const overdue = active.filter((l) => l.qaytarishMuddati && l.qaytarishMuddati < today);
    if (state.classFilter === 'active') return active.length > 0;
    if (state.classFilter === 'overdue') return overdue.length > 0;
    return true;
  });

  const listEl = document.getElementById('classStudentList');
  if (filtered.length === 0) {
    listEl.innerHTML = `<div class="empty-state">Tanlangan filtr böyiça öquvçilar topilmadi.</div>`;
  } else {
    listEl.innerHTML = filtered.map((st, idx) => renderStudentCardHtml(st, idx + 1, false)).join('');
    bindStudentCardEvents(listEl);
  }

  const classLoans = state.loans.filter((l) => l.sinf === state.selectedClass);
  const activeReaders = new Set(classLoans.map((l) => String(l.oquvchiId))).size;
  const activeCount = classLoans.filter((l) => l.holat !== 'Qaytarildi').length;
  const returnedCount = classLoans.filter((l) => l.holat === 'Qaytarildi').length;
  const overdueCount = classLoans.filter((l) => l.holat !== 'Qaytarildi' && l.qaytarishMuddati && l.qaytarishMuddati < today).length;
  const pct = classStudents.length > 0 ? Math.round((activeReaders / classStudents.length) * 100) : 0;

  document.getElementById('classFooterStats').innerHTML = `
    <div class="class-footer-title">${escapeHtml(state.selectedClass)} sinfi böyiça qisqaça statistika</div>
    <div class="class-footer-grid">
      <div class="cf-item"><strong>${classStudents.length}</strong><span>Öquvçilar</span></div>
      <div class="cf-item"><strong>${activeReaders} (${pct}%)</strong><span>Kitobxonlar</span></div>
      <div class="cf-item"><strong>${classLoans.length}</strong><span>Jami berilgan</span></div>
      <div class="cf-item"><strong>${activeCount}</strong><span>Hozir qölda</span></div>
      <div class="cf-item"><strong>${returnedCount}</strong><span>Qaytarilgan</span></div>
      <div class="cf-item"><strong>${overdueCount}</strong><span>Muddati ötgan</span></div>
    </div>
  `;
}

function renderStudentCardHtml(st, num, showClassTag) {
  const today = getTodayStr();
  const loans = getStudentLoans(st.id);
  const active = loans.filter((l) => l.holat !== 'Qaytarildi');
  const overdue = active.filter((l) => l.qaytarishMuddati && l.qaytarishMuddati < today);
  const returned = loans.filter((l) => l.holat === 'Qaytarildi');

  let cls = 'student-card';
  if (overdue.length > 0) cls += ' student-card--overdue';
  else if (active.length > 0) cls += ' student-card--active';
  else if (returned.length > 0) cls += ' student-card--returned';

  const badges = [];
  if (overdue.length > 0) badges.push(`<span class="badge badge--red">Muddati ötgan: ${overdue.length}</span>`);
  if (active.length > 0) badges.push(`<span class="badge badge--amber">Qölda (${active.length}): ${escapeHtml(active[0].kitobNomi)}</span>`);
  if (returned.length > 0) badges.push(`<span class="badge badge--green">Qaytarilgan: ${returned.length}</span>`);
  if (loans.length === 0) badges.push(`<span class="badge badge--muted">Hali kitob olmagan</span>`);

  return `
    <article class="${cls}">
      <div class="student-info">
        <div class="student-num">${num}</div>
        <div style="min-width:0; flex:1;">
          <div class="student-name">
            ${escapeHtml(st.fio)}
            ${showClassTag ? `<span class="student-class-tag">${escapeHtml(st.sinf)}</span>` : ''}
          </div>
          <div class="badges-row">${badges.join('')}</div>
        </div>
      </div>

      <div class="student-actions">
        <button type="button" class="act-btn act-btn--borrow" data-borrow="${escapeHtml(st.id)}">+ Kitob beriş</button>
        <button type="button" class="act-btn act-btn--history" data-history="${escapeHtml(st.id)}">
          Oldi-berdi${active.length > 0 ? ` (${active.length})` : ''}
        </button>
        <button type="button" class="act-btn act-btn--print" data-card="${escapeHtml(st.id)}">🖨 Kartoçka</button>
      </div>
    </article>
  `;
}

function bindStudentCardEvents(container) {
  container.querySelectorAll('[data-borrow]').forEach((b) => {
    b.addEventListener('click', () => { const st = findStudent(b.dataset.borrow); if (st) openBorrowModal(st); });
  });
  container.querySelectorAll('[data-history]').forEach((b) => {
    b.addEventListener('click', () => { const st = findStudent(b.dataset.history); if (st) openHistoryModal(st); });
  });
  container.querySelectorAll('[data-card]').forEach((b) => {
    b.addEventListener('click', () => { const st = findStudent(b.dataset.card); if (st) openCardModal(st); });
  });
}

/* ---------- MODAL 1: Kitob Berish ---------- */
function openBorrowModal(st) {
  state.activeStudent = st;
  const today = getTodayStr();
  document.getElementById('borrowModalSub').textContent = `${st.fio} • ${st.sinf} sinfi`;
  document.getElementById('bookTitleInput').value = '';
  document.getElementById('bookAuthorInput').value = '';
  document.getElementById('borrowDateInput').value = today;
  document.getElementById('dueDateInput').value = addDaysStr(today, 14);
  document.getElementById('borrowNoteInput').value = '';
  document.getElementById('bookSuggestions').classList.add('hidden');
  document.getElementById('borrowModal').classList.remove('hidden');
  setTimeout(() => document.getElementById('bookTitleInput').focus(), 80);
}

function closeBorrowModal() {
  document.getElementById('borrowModal').classList.add('hidden');
  document.getElementById('bookSuggestions').classList.add('hidden');
}

async function handleBorrowSubmit(e) {
  e.preventDefault();
  const st = state.activeStudent;
  if (!st) return;

  const payload = {
    action: 'borrow',
    oquvchiId: st.id,
    fio: st.fio,
    sinf: st.sinf,
    kitobNomi: document.getElementById('bookTitleInput').value.trim(),
    muallif: document.getElementById('bookAuthorInput').value.trim(),
    olinganSana: document.getElementById('borrowDateInput').value,
    qaytarishMuddati: document.getElementById('dueDateInput').value,
    izoh: document.getElementById('borrowNoteInput').value.trim()
  };

  const res = await postApi(payload, 'Kitob rasmiylaştirilmoqda...');
  if (res && res.ok) {
    state.loans.unshift(res.loan);
    closeBorrowModal();
    renderAll();
    showToast(`"${payload.kitobNomi}" kitobi berildi!`, 'success');
  }
}

/* ---------- MODAL 2: Oldi-berdi Tarixi ---------- */
function openHistoryModal(st) {
  state.activeStudent = st;
  document.getElementById('historyModalTitle').textContent = st.fio;
  document.getElementById('historyModalSub').textContent = `${st.sinf} sinfi • Kitob oldi-berdi tarixi`;
  renderHistoryModalBody();
  document.getElementById('historyModal').classList.remove('hidden');
}

function renderHistoryModalBody() {
  const st = state.activeStudent;
  if (!st) return;
  const today = getTodayStr();
  const loans = getStudentLoans(st.id).sort((a, b) => (b.olinganSana || '').localeCompare(a.olinganSana || ''));
  const body = document.getElementById('historyModalBody');

  if (loans.length === 0) {
    body.innerHTML = `<div class="empty-state">Uşbu öquvçi hali kutubxonadan kitob olmagan.</div>`;
    return;
  }

  body.innerHTML = loans.map((l) => {
    const isRet = l.holat === 'Qaytarildi';
    const isOver = !isRet && l.qaytarishMuddati && l.qaytarishMuddati < today;
    const statusBadge = isRet
      ? `<span class="badge badge--green">✓ Qaytarildi (${escapeHtml(l.qaytarilganSana)})</span>`
      : isOver
        ? `<span class="badge badge--red">Muddati ötgan</span>`
        : `<span class="badge badge--amber">Qölda</span>`;

    return `
      <div class="loan-item">
        <div class="loan-item-top">
          <div>
            <div class="loan-book">${escapeHtml(l.kitobNomi)}</div>
            ${l.muallif ? `<div class="brand-sub">Muallif: ${escapeHtml(l.muallif)}</div>` : ''}
          </div>
          ${statusBadge}
        </div>
        <div class="loan-dates">
          Olingan: <strong>${escapeHtml(l.olinganSana || '—')}</strong> •
          Muddat: <strong>${escapeHtml(l.qaytarishMuddati || '—')}</strong>
          ${l.izoh ? ` • Izoh: ${escapeHtml(l.izoh)}` : ''}
        </div>
        <div class="loan-actions">
          ${!isRet ? `<button type="button" class="btn-xs btn-xs--green" data-return-loan="${escapeHtml(l.id)}">✓ Qaytarildi deb belgilaş</button>` : ''}
          <button type="button" class="btn-xs btn-xs--red" data-delete-loan="${escapeHtml(l.id)}">Öçiriş</button>
        </div>
      </div>
    `;
  }).join('');

  body.querySelectorAll('[data-return-loan]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const res = await postApi({
        action: 'return',
        loanId: btn.dataset.returnLoan,
        qaytarilganSana: getTodayStr()
      }, 'Qaytariş saqlanmoqda...');
      if (res && res.ok) {
        const idx = state.loans.findIndex((x) => String(x.id) === String(res.loan.id));
        if (idx >= 0) state.loans[idx] = res.loan;
        renderHistoryModalBody();
        renderAll();
        showToast('Kitob qaytarildi deb belgilandi!', 'success');
      }
    });
  });

  body.querySelectorAll('[data-delete-loan]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      if (!confirm("Uşbu yozuvni öçirişga işonçingiz komilmi?")) return;
      const res = await postApi({ action: 'deleteLoan', loanId: btn.dataset.deleteLoan }, 'Öçirilmoqda...');
      if (res && res.ok) {
        state.loans = state.loans.filter((x) => String(x.id) !== String(btn.dataset.deleteLoan));
        renderHistoryModalBody();
        renderAll();
        showToast("Yozuv öçirildi.", 'info');
      }
    });
  });
}

function closeHistoryModal() { document.getElementById('historyModal').classList.add('hidden'); }

/* ---------- MODAL 3: Kitobxon Kartochkasi (Faqat Kutubxonachi!) ---------- */
function openCardModal(st) {
  state.activeStudent = st;
  const loans = getStudentLoans(st.id).sort((a, b) => (a.olinganSana || '').localeCompare(b.olinganSana || ''));
  const returned = loans.filter((l) => l.holat === 'Qaytarildi').length;
  const active = loans.length - returned;

  const rowsHtml = loans.map((l, idx) => `
    <tr>
      <td>${idx + 1}</td>
      <td><strong>${escapeHtml(l.kitobNomi)}</strong>${l.muallif ? `<br><small>${escapeHtml(l.muallif)}</small>` : ''}</td>
      <td>${escapeHtml(l.olinganSana || '—')}</td>
      <td>${escapeHtml(l.qaytarishMuddati || '—')}</td>
      <td>${l.holat === 'Qaytarildi' ? escapeHtml(l.qaytarilganSana) : 'Qölda'}</td>
      <td></td>
    </tr>
  `).join('');

  const blankRows = Array.from({ length: Math.max(4, 10 - loans.length) }, (_, i) => `
    <tr><td>${loans.length + i + 1}</td><td>&nbsp;</td><td>&nbsp;</td><td>&nbsp;</td><td>&nbsp;</td><td>&nbsp;</td></tr>
  `).join('');

  document.getElementById('printCardArea').innerHTML = `
    <div class="card-sheet">
      <div class="card-sheet-head">
        <div class="card-sheet-school">YANGIBOZOR TUMAN MAKTABGAÇA VA MAKTAB TA'LIMI BÖLIMIGA QARAŞLI<br>26-SON UMUMIY ÖRTA TA'LIM MAKTABI KUTUBXONASI</div>
        <div class="card-sheet-addr">Yangibozor tumani, Manğitlar MFY, Begovottli köçasi, 22-uy • Tel: +998 77-040-09-78</div>
        <div class="card-sheet-title">KITOBXON KARTOÇKASI (FORMULYAR)</div>
      </div>

      <div class="card-meta-grid">
        <div><strong>F.I.Ş.:</strong> ${escapeHtml(st.fio)}</div>
        <div><strong>Sinfi:</strong> ${escapeHtml(st.sinf)}</div>
        <div><strong>Kitobxon ID:</strong> №${escapeHtml(st.id)}</div>
        <div><strong>Sana:</strong> ${getTodayStr()}</div>
        <div><strong>Jami olgan kitoblari:</strong> ${loans.length} ta</div>
        <div><strong>Qaytarilgan / Qölda:</strong> ${returned} / ${active}</div>
      </div>

      <table class="card-print-table">
        <thead>
          <tr>
            <th style="width:32px;">№</th>
            <th>Kitob nomi va muallifi</th>
            <th style="width:88px;">Olingan</th>
            <th style="width:88px;">Muddat</th>
            <th style="width:88px;">Qaytarilgan</th>
            <th style="width:68px;">Imzo</th>
          </tr>
        </thead>
        <tbody>${rowsHtml}${blankRows}</tbody>
      </table>

      <div class="card-sheet-sign">
        <div>Kutubxonaçi: <strong>${LIBRARIAN_NAME}</strong> ______________</div>
        <div>Öquvçi imzosi: ____________________</div>
      </div>
    </div>
  `;

  document.getElementById('cardModal').classList.remove('hidden');
}

function closeCardModal() { document.getElementById('cardModal').classList.add('hidden'); }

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

/* ---------- POST API & Demo Store ---------- */
async function postApi(payload, loadingMsg) {
  showLoading(loadingMsg || 'Saqlanmoqda...');
  try {
    if (isDemoMode()) {
      const loans = readDemoLoans();
      if (payload.action === 'borrow') {
        const newLoan = {
          id: String(Date.now()),
          oquvchiId: payload.oquvchiId,
          fio: payload.fio,
          sinf: payload.sinf,
          kitobNomi: payload.kitobNomi,
          muallif: payload.muallif || '',
          olinganSana: payload.olinganSana,
          qaytarishMuddati: payload.qaytarishMuddati,
          qaytarilganSana: '',
          holat: 'Olingan',
          izoh: payload.izoh || '',
          yangilanganVaqt: new Date().toISOString()
        };
        loans.push(newLoan);
        localStorage.setItem(DEMO_LOANS_KEY, JSON.stringify(loans));
        return { ok: true, loan: newLoan };
      }
      if (payload.action === 'return') {
        const target = loans.find((x) => String(x.id) === String(payload.loanId));
        if (target) {
          target.holat = 'Qaytarildi';
          target.qaytarilganSana = payload.qaytarilganSana;
          localStorage.setItem(DEMO_LOANS_KEY, JSON.stringify(loans));
          return { ok: true, loan: target };
        }
      }
      if (payload.action === 'deleteLoan') {
        const next = loans.filter((x) => String(x.id) !== String(payload.loanId));
        localStorage.setItem(DEMO_LOANS_KEY, JSON.stringify(next));
        return { ok: true, deletedId: payload.loanId };
      }
      return { ok: false, error: 'Amal bajarilmadi' };
    }

    const securedPayload = { ...payload, pin: sessionStorage.getItem(AUTH_KEY) || '' };
    const res = await fetch(API_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify(securedPayload)
    });
    const data = await res.json();
    if (!data.ok) {
      if (data.authError) {
        sessionStorage.removeItem(AUTH_KEY);
        state.pinInput = '';
        renderPinDots();
        document.getElementById('appMain').classList.add('hidden');
        document.getElementById('pinScreen').classList.remove('hidden');
      }
      throw new Error(data.error || 'Saqlaşda xatolik');
    }
    return data;
  } catch (err) {
    showToast(`Xatolik: ${err.message}`, 'error');
    return null;
  } finally {
    hideLoading();
  }
}

/* ---------- Yordamchilar ---------- */
function readDemoLoans() { try { return JSON.parse(localStorage.getItem(DEMO_LOANS_KEY) || '[]'); } catch (_) { return []; } }
function findStudent(id) { return state.students.find((s) => String(s.id) === String(id)); }
function getStudentLoans(studentId) { return state.loans.filter((l) => String(l.oquvchiId) === String(studentId)); }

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

function addDaysStr(isoDate, days) {
  const [y, m, d] = isoDate.split('-').map(Number);
  const dt = new Date(y, m - 1, d + days);
  return `${dt.getFullYear()}-${String(dt.getMonth() + 1).padStart(2, '0')}-${String(dt.getDate()).padStart(2, '0')}`;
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
