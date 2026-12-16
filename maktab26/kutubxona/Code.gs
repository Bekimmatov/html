/**
 * Yangibozor tumani 26-son umumiy örta ta'lim maktabi kutubxonasi
 * Google Apps Script — Backend API
 *
 * Varaqlar (Sheets):
 * 1. Oquvchilar:     ID | FIO | Sinf | Holat
 * 2. Kitob_harakati: ID | Oquvchi_ID | FIO | Sinf | Kitob_nomi | Muallif |
 *                    Olingan_sana | Qaytarish_muddati | Qaytarilgan_sana |
 *                    Holat | Izoh | Yangilangan_vaqt
 */

var SHEET_STUDENTS = 'Oquvchilar';
var SHEET_LOANS = 'Kitob_harakati';

var STUDENT_HEADERS = ['ID', 'FIO', 'Sinf', 'Holat'];
var LOAN_HEADERS = [
  'ID',
  'Oquvchi_ID',
  'FIO',
  'Sinf',
  'Kitob_nomi',
  'Muallif',
  'Olingan_sana',
  'Qaytarish_muddati',
  'Qaytarilgan_sana',
  'Holat',
  'Izoh',
  'Yangilangan_vaqt'
];

// Excel fayldan olingan 458 nafar faol öquvçi (19 ta sinf): [ID, FIO, Sinf]
var INITIAL_STUDENTS = [["1","Amatov Umrbek Odilbek Öğili","1-A"],["2","Aminov Şahzod Tölqinoviç","1-A"],["3","Anatoliyev Mustafo Sanjarbek öğli","1-A"],["4","Baxromov Aslbek Ötkiroviç","1-A"],["5","Baxromova Malak Xursandbek qizi","1-A"],["6","Ikromova Munira Quvondiq qizi","1-A"],["7","Jumanazarova Marjona Boğibek qizi","1-A"],["8","Karimboyev Bunyodbek Anvar öğli","1-A"],["9","Kuranbayeva Lobar Umid qizi","1-A"],["10","Matnazarov Asrorbek Zakir öğli","1-A"],["11","Matyokubov Şoxjahon Muslimbek öğli","1-A"],["12","Maxsadbayeva Lolaxon Xursandbek qizi","1-A"],["13","Nazarboyeva Zilolaxon Maxkamboy qizi","1-A"],["14","Olimboyev Mustafo Xursand öğli","1-A"],["15","Olimov Usmon Jaloliddin öğli","1-A"],["16","Oybekova Mehriniso Akmal qizi","1-A"],["17","Pulatbayeva Barçinoy Xursandbek qizi","1-A"],["18","Pölatova Asaloy Ne'matjon qizi","1-A"],["19","Riyimboyeva Sohiba Sarvar qizi","1-A"],["20","Sardarova Muştariy Sanjar qizi","1-A"],["21","Xabibullayev Mustafo Xasanboy öğli","1-A"],["22","Ğayratova Malika Bekzodovna","1-A"],["23","Şokirov Fozilbek Hasan öğli","1-A"],["24","Şokirova Bibixonim Husan qizi","1-A"],["25","Şuxratova Muştariy Quvandiq qizi","1-A"],["26","Adilbekova Zilola Töli qizi","1-B"],["27","Aleksandrova Nozima Anvarbek qizi","1-B"],["28","Baxtiyorov Şamşod Behzod öğli","1-B"],["29","Davlatboyev Bobur Izzatbek öğli","1-B"],["30","Davronbekova Gulsevar Izzatbek qizi","1-B"],["31","Gulimov Oğabek Maşiripboy öğli","1-B"],["32","Ismailov Ixlosbek Ilhom öğli","1-B"],["33","Jumanazarov Zokir Şokir öğli","1-B"],["34","Kadambayev Mardonbek Utkir öğli","1-B"],["35","Komilova Mohidil Javlanbek qizi","1-B"],["36","Kuranbayev Şahriyor Marks öğli","1-B"],["37","Madaminova Şohzoda Mardonbek qizi","1-B"],["38","Maratov Ibratbek Izzatbek öğli","1-B"],["39","Murodova Kamola Jonibek qizi","1-B"],["40","Narmatova Gulçiroy Zakir qizi","1-B"],["41","Normatova Malak Zairjon qizi","1-B"],["42","Raxmonova Zuhra Sardor qizi","1-B"],["43","Rustamova Şaydo Farxod qizi","1-B"],["44","Urozmetova Farangiz Bektemirovna","1-B"],["45","Yusupboyeva Sabina Tursunboy qizi","1-B"],["46","Şonazarov Jahongir Jasurbek öğli","1-B"],["47","Abdullayeva Aziza Şerzod qizi","2-A"],["48","Anvarova Afruzaxon Furqat qizi","2-A"],["49","Bahodirov Jöşqinbek Hurmat öğli","2-A"],["50","Baxtiyarova Tajigul Marks qizi","2-A"],["51","Baxtiyorov Egambergan Azizbek öğli","2-A"],["52","Berdiyev Fozilbek Maxmudbek öğli","2-A"],["53","Davlatova Nigina Rişad qizi","2-A"],["54","Erkabayeva Muştariy Ravşanbek qizi","2-A"],["55","Farxodov Şohruzbek Şohzodbek öğli","2-A"],["56","Haydarova Gulsevar Erkin qizi","2-A"],["57","Ismoilova Asaloy Ilhombek qizi","2-A"],["58","Mangliyev Fayzbek Rustam Oğli","2-A"],["59","Muratova Kumuş Bahodir qizi","2-A"],["60","Olimboyeva Çarosxon Xursand qizi","2-A"],["61","Ollayarov Muhammadali Navrözbek öğli","2-A"],["62","Tajibayeva Nigina Hamra qizi","2-A"],["63","Tursinova Nafisaxon Ozodboy qizi","2-A"],["64","Uktamov Javohir Baxodir öğli","2-A"],["65","Urazbayeva Dilnura Siroj qizi","2-A"],["66","Xasanova Munisa San'at qizi","2-A"],["67","Xaytboyev Diyorbek Behzod öğli","2-A"],["68","Yuldaşev Boburşox Azizbek öğli","2-A"],["69","Zaripbayev Amirxon Ulugbek öğli","2-A"],["70","Ğayratov Amirxon Bekzodoviç","2-A"],["71","Şanazarov Muhammad Xamdam öğli","2-A"],["72","Açilova Maftuna Ilxam qizi","2-B"],["73","Bekçonov Umrbek Doniyorbek öğli","2-B"],["74","Davronbekov Arslonbek Ruslan öğli","2-B"],["75","Farxodov Jasurbek Farrux öğli","2-B"],["76","Gulimov Alibek Rinat öğli","2-B"],["77","Kuranbayeva Feruza Qudrat qizi","2-B"],["78","Muradov Abrorbek Jahongir öğli","2-B"],["79","Ozodov Asadbek Boğibek öğli","2-B"],["80","Quronboyeva Asaloy Bekmurod qizi","2-B"],["81","Raxmanov Alibek Alişer öğli","2-B"],["82","Saparbayev Kamol Raximboy öğli","2-B"],["83","Sapayeva Sabina Otabek qizi","2-B"],["84","Xaytboyeva Binafşa Boğibek qizi","2-B"],["85","Yakubbayev Jasurbek Xamidjan öğli","2-B"],["86","Yakubova Şakarjon Xursandbek qizi","2-B"],["87","Yusupova Gulçiroy Jasurbek qizi","2-B"],["88","Yusupova Çaros Azizbek qizi","2-B"],["89","Yöldoşova Madina Sunnatulla qizi","2-B"],["90","Anatoliyeva E'zoza Siroj qizi","3-A"],["91","Azodbayeva Asaloy Azamat qizi","3-A"],["92","Bekberganov Komronbek Doniyorbek öğli","3-A"],["93","Bekberganova Muxlisa Elyorbek qizi","3-A"],["94","Jumanazarov Şoxjahon Temur öğli","3-A"],["95","Jumanazarova Marvarid Jasurbek qizi","3-A"],["96","Kuranbayeva Dilnura Dilşad qizi","3-A"],["97","Murodov Elnur Bexzod öğli","3-A"],["98","Narmatov Ibrohim Xamdam öğli","3-A"],["99","Olimbayev Şohruh Azamat öğli","3-A"],["100","Otabekova Şahrizoda Sarvarbek qizi","3-A"],["101","Ozodova Malika Rustambek qizi","3-A"],["102","Qodirberganov Muhammad Jalol öğli","3-A"],["103","Romanberganov Oybek Odamboyeviç","3-A"],["104","Rustamova Madina Islombek qizi","3-A"],["105","Ruzimov Diyorbek Rustam öğli","3-A"],["106","Ruzmatova Öğiloy Oybek qizi","3-A"],["107","Uluğbekov Şerzodbek Jasurbek öğli","3-A"],["108","Vaxabjanov Xojibek Maxmud öğli","3-A"],["109","Şeripboyeva Jasmina Izzatbek qizi","3-A"],["110","Şonazarova Diana Jasurbek qizi","3-A"],["111","Aleksandrov Nodirbek Anvarbek öğli","3-B"],["112","Amatova Gavhar Odilbek qizi","3-B"],["113","Artikova Şabnam Zafarbek qizi","3-B"],["114","Bekberganova Aziza Umidbek qizi","3-B"],["115","Beknazarov Şohruzbek Azizbek öğli","3-B"],["116","Beknazarova Husniya Ergaşbek qizi","3-B"],["117","Erkabayeva Parizoda Ravşanbek qizi","3-B"],["118","Ilhamov In'omjon Izzat öğli","3-B"],["119","Komiljonov Otabek Ruslonbek öğli","3-B"],["120","Madirimova Şodiyona Jasur qizi","3-B"],["121","Maxsudova Begoyim Şarofbek qizi","3-B"],["122","Murodov Musobek Jonibek öğli","3-B"],["123","Muxammatsapayeva Malika Madraxim qizi","3-B"],["124","Otaboyev Mehrojbek Sirojbek öğli","3-B"],["125","Oçilov Sobirjon Ikrom öğli","3-B"],["126","Pölatova Nozima Ne'matjon qizi","3-B"],["127","Rustambayeva Lola Ergaşovna","3-B"],["128","Samandarova Sabina Kalandar qizi","3-B"],["129","Sodulloyeva Elnura Elmurod qizi","3-B"],["130","Tajiboyev Amirbek Jörabek Oviç","3-B"],["131","Uktambayev Hasanboy Nurddin öğli","3-B"],["132","Uktambayev Husanboy Nurddin öğli","3-B"],["133","Yuldaşova Sojida Behzod qizi","3-B"],["134","Yöldoşbayev Amirbek Azamat öğli","3-B"],["135","Zokirova Zarina Zokir qizi","3-B"],["136","Abdikarimov Abrorbek Fayzulla öğli","4-A"],["137","Abdikarimova Husnora Rustam qizi","4-A"],["138","Anatolyeva Adiba Siroj qizi","4-A"],["139","Baxodirov Xurşidbek Xursand öğli","4-A"],["140","Baxtiyarov Islombek Raşid öğli","4-A"],["141","Baxtiyorova Şahzoda Baxrom qizi","4-A"],["142","Bozarboyev Samandar Sardor öğli","4-A"],["143","Farxodov Umidjon Farrux öğli","4-A"],["144","Farxodova Malika Qahromon qizi","4-A"],["145","Ilhomov Mira'zam Sardoroviç","4-A"],["146","Jumaniyozov Otabek Oğabek öğli","4-A"],["147","Kadambayeva Madina Utkir qizi","4-A"],["148","Karimov Jahongir Azamat öğli","4-A"],["149","Komilov Javohir Javlanbek öğli","4-A"],["150","Kurbanboyeva Guli Azamat qizi","4-A"],["151","Maxsadbayev Ruslan Xursandbek öğli","4-A"],["152","Narimanova Şaydo Temurbek qizi","4-A"],["153","Otaboyeva Zilola Jörabek qizi","4-A"],["154","Oybekov Lazizbek Akmal öğli","4-A"],["155","Qadambayeva Farida Muxammad qizi","4-A"],["156","Tursinova Munisaxon Ozodboy qizi","4-A"],["157","Yakubova Osiyo Ğayrat qizi","4-A"],["158","Yuldoşov Elnur Bekpölat öğli","4-A"],["159","Yusupova Umida Oybek qizi","4-A"],["160","Şeripbayev Şohzod Şokir öğli","4-A"],["161","Aminov Javohir Muzaffar öğli","4-B"],["162","Atadjanov Xursandbek Baxrom öğli","4-B"],["163","Baxtiyarov Mardonbek Davronbek öğli","4-B"],["164","Baxtiyorova Samira Azizbek qizi","4-B"],["165","Berdiyev Asadbek Davlatoviç","4-B"],["166","Davlatboyev Behruzbek Izzatbek öğli","4-B"],["167","Davronbekova Gulzoda Ruslan qizi","4-B"],["168","Gulimova Zarina Rinat qizi","4-B"],["169","Jumanazarov Adhambek Boğibek öğli","4-B"],["170","Jumanov Ibroximjon Juman öğli","4-B"],["171","Karimbayeva Şirin San'at qizi","4-B"],["172","Kurbanov Zafarbek Yusup öğli","4-B"],["173","Madirimov Ruslan Bahodir öğli","4-B"],["174","Maxsudova Guloyim Şerzod qizi","4-B"],["175","Muxammatsapayev Şohruh Madraxim öğli","4-B"],["176","Normatov Abrorbek Zairjon öğli","4-B"],["177","Quronboyev Asilbek Bekmurod öğli","4-B"],["178","Rustamov Afruz Alişer öğli","4-B"],["179","Ruzimov Ruslanbek Ravşanbek öğli","4-B"],["180","Sabirov Uluğbek Sabir öğli","4-B"],["181","Saliyeva Ruhşona Ravşanbek qizi","4-B"],["182","Saparbayeva Barçinoy Şerali qizi","4-B"],["183","Sobirova Sarvinoz Şokir qizi","4-B"],["184","Yakupbayeva Şahnoza Umidjan qizi","4-B"],["185","Zaripbayeva Aziza Ulugbek qizi","4-B"],["186","Amanbayeva Şohzoda Nodirbek qizi","5-A"],["187","Aminov Akbar Maksudoviç","5-A"],["188","Aminov Şohruhxon Tölqinovicn","5-A"],["189","Baxadirova Zilola Jahongir qizi","5-A"],["190","Baxtiyorov Sulaymon Doniyoroviç","5-A"],["191","Muratov Sulaymon Şerzod öğli","5-A"],["192","Rajabova Şaydo Muxtorovna","5-A"],["193","Raximbayev Yöldoş Elmurod öğli","5-A"],["194","Riyimboyeva Nasiba Sarvar qizi","5-A"],["195","Rustamov Abror Anvar öğli","5-A"],["196","Saparbayev Hamza Hamdam öğli","5-A"],["197","Sultanov Şohjahon Tuyçibek öğli","5-A"],["198","Tajibayeva Sabina Hamra qizi","5-A"],["199","Töliboyev Ahror Ğulomjon öğli","5-A"],["200","Xaytbayeva Maftuna Azamat qizi","5-A"],["201","Xusainbayeva Xonzoda Nurbek qizi","5-A"],["202","Yangibayev Fayzbek Xamza öğli","5-A"],["203","Yuldaşev Xamroz Xamdam öğli","5-A"],["204","Yusupov Amirxon Odilbek öğli","5-A"],["205","Zaripbayev Uluğbek Dilşad öğli","5-A"],["206","Örazbayev Dilbek Siroj öğli","5-A"],["207","Adilbekov Şohruzbek Zohid öğli","5-B"],["208","Aleksandrov Asadbek Anvarbek öğli","5-B"],["209","Alimbayev Yunusbek Akmal öğli","5-B"],["210","Anatoliyeva Umida Sanjarbek qizi","5-B"],["211","Baxtiyorov Behruzbek Ildam öğli","5-B"],["212","Berdiyev Timur Davlatoviç","5-B"],["213","Jumanazarova Sabina Jasurbek qizi","5-B"],["214","Komilova Munojat Bektemir qizi","5-B"],["215","Kuranbayev Behruzbek Marks öğli","5-B"],["216","Maqsudova Mohira Azizbek qizi","5-B"],["217","Rajabboyev Arslonbek Bekmurod öğli","5-B"],["218","Tulibayev Nurbek Ravşanbek öğli","5-B"],["219","Yakubov Saidjon Jasurbek öğli","5-B"],["220","Yuldaşev Diyorbek Qahramon öğli","5-B"],["221","Yusupbayeva Sojida Muxtorbek qizi","5-B"],["222","Öktamov Mirjalol Ozod öğli","5-B"],["223","Şaripbayeva Mahliyo Quvondiq qizi","5-B"],["224","Alimbayeva Feruzaxon Azimbek qizi","6-A"],["225","Aminov Sulaymon Muzaffar öğli","6-A"],["226","Artikova Mehribon Umid qizi","6-A"],["227","Atanazarov Sarvarbek Javlan öğli","6-A"],["228","Axmedov Aslbek Eldor öğli","6-A"],["229","Açilova Şaydo Ilxam qizi","6-A"],["230","Baxtiyorova Sarvinoz Umar qizi","6-A"],["231","Bazarbayev Bexruzbek Anvar öğli","6-A"],["232","Davlatova Regina Rişad qizi","6-A"],["233","Farxodov Feruzbek Obidjon öğli","6-A"],["234","Ilhomova Oynura Sardorovna","6-A"],["235","Karimova Çaros Xursand qizi","6-A"],["236","Madaminov Boburbak Alişer öğli","6-A"],["237","Madaminova Begoyim Şanazar qizi","6-A"],["238","Muradova Sevinçoy Jahongir qizi","6-A"],["239","Otabayeva Husniya Gulamjan qizi","6-A"],["240","Pölatbayev Pölatjon Xursandbek öğli","6-A"],["241","Rajapov Akbar Omonboy öğli","6-A"],["242","Raximberganov Boburjon Xusan öğli","6-A"],["243","Raxmonov Feruzbek Sardor öğli","6-A"],["244","Rustamova Sevinçoy Bahrom qizi","6-A"],["245","Tajibayeva Durdona Kenjaboy qizi","6-A"],["246","Tulibayev Mannonbek Farruxbek","6-A"],["247","Tölibayev Bunyodbek Faxriddin öğli","6-A"],["248","Xujaniyazov Raxmatullo Xujaniyaz öğli","6-A"],["249","Yakubova Bekajon Jasurbek qizi","6-A"],["250","Şanazarova Munisaxon Xamdam qizi","6-A"],["251","Abdullayev Şoxzod Şerzod öğli","7-A"],["252","Allaberganova Dilnura Jamol qizi","7-A"],["253","Atabayev Ruslanbek Ramil öğli","7-A"],["254","Baxtiyorov Sarvarbek Anvarbek öğli","7-A"],["255","Baxtiyorova Bonu Davronbek qizi","7-A"],["256","Baxtiyorova Diyora Azizbek qizi","7-A"],["257","Bazarbaeva Malika Umidjon qizi","7-A"],["258","Ismoilova Sevinçoy Ğulomjon qizi","7-A"],["259","Jumabaeva Dilnura Ergaş qizi","7-A"],["260","Jumanazarov Bunyod Beknazar öğli","7-A"],["261","Kadirova Dilroz Sanjarbek qizi","7-A"],["262","Madaminova Şakarjon Ğayrat qizi","7-A"],["263","Narimanov Ilyosbek Zafar öğli","7-A"],["264","Narmatova Muslimaoy San'at qizi","7-A"],["265","Otaxonov Tohirbek Uluğbek öğli","7-A"],["266","Riyimboyev Asadbek Sarvar öğli","7-A"],["267","Rustamova Dilafruz Öktam qizi","7-A"],["268","Saparbayev Aslbek Mansurbek öğli","7-A"],["269","Xasanova Mubinabonu San'at qizi","7-A"],["270","Yangiboev Xurşidbek Xursand öğli","7-A"],["271","Yuldaşeva Kumuşoy Azizbek qizi","7-A"],["272","Zaripbayeva Zarnigor Uluğbek qizi","7-A"],["273","Öktamov Komronbek Ozod öğli","7-A"],["274","Şanazarov Jahongir Maqsud öğli","7-A"],["275","Amatova Durdona Odilbek qizi","7-B"],["276","Baxtiyorov Saidjon Ildam öğli","7-B"],["277","Beknazarova Gulinur Ğayratjon qizi","7-B"],["278","Davronbekova Dilnura Ruslan qizi","7-B"],["279","Jumanazarov Amirbek Temur öğli","7-B"],["280","Jumanazarova Nafisa Temur qizi","7-B"],["281","Jumaniyazova Nozimaxon Oybek qizi","7-B"],["282","Kuranbayev Şoxjahon Marks öğli","7-B"],["283","Matkarimova Çaros Davlatboy qizi","7-B"],["284","Matniyazova E'zoza Jahongir qizi","7-B"],["285","Narmatova Zuhra Zakir qizi","7-B"],["286","Oçilov Umruzok San'at öğli","7-B"],["287","Raximbayeva Şoxnoza Elmurod qizi","7-B"],["288","Sabirboyev Behruzbek Baxtiyor öğli","7-B"],["289","Saparbayev Jasurbek Şerali öğli","7-B"],["290","Sobirova Madina Şokir qizi","7-B"],["291","Toxirova Osiyo Bekpölat qizi","7-B"],["292","Xasanov Bunyodbek Qadamboy öğli","7-B"],["293","Xudayberganov Azimjon Ganga öğli","7-B"],["294","Xusainbaeva Şakarjon Nurbek qizi","7-B"],["295","Yakupbayeva Şoxzoda Umidjan qizi","7-B"],["296","Yuldaşev Farxod Öktamboy öğli","7-B"],["297","Yusupova Kumuşbibi Sobirjonovna","7-B"],["298","Şeripbayeva Mohunur Şokir qizi","7-B"],["299","Şermatova Asal Jasurbek qizi","7-B"],["300","Abdiraximov Şahriyor Tohir öğli","8-A"],["301","Amanboev Doniyor Otabek öğli","8-A"],["302","Amanboeva Gulyor Otabek qizi","8-A"],["303","Atamuratov Abdulaziz Bekzod öğli","8-A"],["304","Axmedova Asal Eldor qizi","8-A"],["305","Baxodirov Doniyorbek Xursand öğli","8-A"],["306","Bekberganova Nozima Umidbek qizi","8-A"],["307","Beknazarova Şaxzoda Izzat qizi","8-A"],["308","Doniyorbekov Nurbek Doniyorbek öğli","8-A"],["309","Jumabaev Xondamir Davranbek öğli","8-A"],["310","Jumabaeva Lobar Ortiqbay qizi","8-A"],["311","Karimbaeva Marjona San'at qizi","8-A"],["312","Kuranbaev Begzodbek Dilşod öğli","8-A"],["313","Matqurbanova Nafisa Uyğun qizi","8-A"],["314","Muratova Gullola Şerzod qizi","8-A"],["315","Muxammadsapaev Şoxjaxon Madraximoviç","8-A"],["316","Oçilbaev Sarvar Ğafur öğli","8-A"],["317","Qadirova Maxfuza Fayzulla qizi","8-A"],["318","Rajabboeva Azizaxon Bekmurod qizi","8-A"],["319","Ruzimbaev Artur Ğayrat öğli","8-A"],["320","Ruzimbaev Boburbek Akmal öğli","8-A"],["321","Ruzmetov Suxrob Otabek öğli","8-A"],["322","Rözimboeva Jasmina Tölqin qizi","8-A"],["323","Rözimova Malika Raximboy qizi","8-A"],["324","Sadillaeva Dilnura Elmurod qizi","8-A"],["325","Sultanov Firdavs Tuyçibek öğli","8-A"],["326","Tursinova Oydinoy Ozodboy qizi","8-A"],["327","Xajiev Sarvarbek Anvar öğli","8-A"],["328","Yuldaşev Nizomiddin Siroj öğli","8-A"],["329","Yöldoşbaev Aslbek Azamat öğli","8-A"],["330","Yöldoşeva Gulçiroy Kamol qizi","8-A"],["331","Zaripov Aslbek Azamat öğli","8-A"],["332","Şamuratov Zafarbek Zoxid öğli","8-A"],["333","Şermatov Mexrbek Ötkir öğli","8-A"],["334","Abdukarimova Gulruxsor Rustam qizi","9-A"],["335","Alimbayeva Muxlisa Azimbek qizi","9-A"],["336","Farxodova Parizod Obidjon qizi","9-A"],["337","Jumanazarova Zarnigor Qodirbergan qizi","9-A"],["338","Madrimova Dilnura Omonboy qizi","9-A"],["339","Matnazarova Durdona Jasurbek qizi","9-A"],["340","Muratova Malak Şerzod qizi","9-A"],["341","Narmatova Munisa Zakir qizi","9-A"],["342","Narmetov Şeribboy San'at öğli","9-A"],["343","Otabaev Fayzbek Gulamjan öğli","9-A"],["344","Otoboev Nurbek Oybek öğli","9-A"],["345","Oçilboyev Orif Ğulomjon öğli","9-A"],["346","Ramanova Farangiz Bekbergan qizi","9-A"],["347","Raximboyeva Gulnoza Elmurod qizi","9-A"],["348","Raxmonov Azizbek Sardor öğli","9-A"],["349","Ruzimov Rasulbek Ravşanbek öğli","9-A"],["350","Ruzmatova Nuroy Oybek qizi","9-A"],["351","Saparbayeva Sevinçoy Şerali qizi","9-A"],["352","Toxirov Jöşqinbek Bekpölat öğli","9-A"],["353","Tulibayeva Dilnoza Farrux qizi","9-A"],["354","Vaxabjanov Saloxiddin Oybek öğli","9-A"],["355","Yakubov Nusrat Ğayrat öğli","9-A"],["356","Yangibaev Xudoyşukur Tölik öğli","9-A"],["357","Yangiboyeva Sarvinoz Xamidjon qizi","9-A"],["358","Yusupov Jahongirmirzo Odilbek öğli","9-A"],["359","Yusupova Xadiça Azamat qizi","9-A"],["360","Zaripbaeva Mahliyo Umidjan qizi","9-A"],["361","Adilbekov Kutlimurod Muzaffar öğli","9-B"],["362","Adilbekova Ruzonna Zohid qizi","9-B"],["363","Alimbaev Ibrohim Akmal öğli","9-B"],["364","Atabayeva Nafosat Ramil qizi","9-B"],["365","Atanazarova Dilnura Javlan qizi","9-B"],["366","Bazarbayeva Şabnamoy Anvar qizi","9-B"],["367","Bazarboev Murodjon Umidjon öğli","9-B"],["368","Karimbaeva E'zoza Jasur qizi","9-B"],["369","Karimboeva Marvarid San'at qizi","9-B"],["370","Karimov Jöşqinbek Javlanbek öğli","9-B"],["371","Madaminov Şohrux Murodjon öğli","9-B"],["372","Rustamova Çarosxon Bahrom qizi","9-B"],["373","Ruzimbaev Fayzbek Dilmurod öğli","9-B"],["374","Sabirova Sarvinoz Elbek qizi","9-B"],["375","Xasanov Behruzbek Qadamboy öğli","9-B"],["376","Xujanapasov Azizbek Ergaş öğli","9-B"],["377","Yangibayeva Umida Umidjon qizi","9-B"],["378","Yangiboyeva Nafisaxon Xursand qizi","9-B"],["379","Yusupov Jamşidbek Soliy öğli","9-B"],["380","Yöldoşboev Ozodbek Azamat öğli","9-B"],["381","Şamuratov Jamolbek Xurşid öğli","9-B"],["382","Şeripbaeva Dilrabo Anvar qizi","9-B"],["383","Şermatov Jöşqinbek Jasurbek öğli","9-B"],["384","Amanbayev Azizbek Nodirbek öğli","10-A"],["385","Atamurotova Farangiz Bekzod qizi","10-A"],["386","Axmedova Sevinç Atamurat qizi","10-A"],["387","Baltabayev Şoxjaxon Jasurbek öğli","10-A"],["388","Baltabayeva Şoxsanam Jasurbek qizi","10-A"],["389","Baxtiyorov Behruzbek Davronbekoviç","10-A"],["390","Jumanazarova Xusniya Temur qizi","10-A"],["391","Karimboyeva Jasmina Anvar qizi","10-A"],["392","Karimboyeva Nozima Jasur qizi","10-A"],["393","Ollomov Arslonbek Kuvondikoviç","10-A"],["394","Qadamboyeva Oynura Bahodir qizi","10-A"],["395","Qadamboyeva Xamida Ozod qizi","10-A"],["396","Rustamboyev Amirxon Ergaş öğli","10-A"],["397","Rözmatova Dilnura Dilşod qizi","10-A"],["398","Rözmatova Dinora Örinboy qizi","10-A"],["399","Rözmetova Zilola Otabek qizi","10-A"],["400","Tilloyev Jöşqinbek Öktam öğli","10-A"],["401","Voxobjonova Nozima Oybek qizi","10-A"],["402","Xudarganov Behruz Xamro öğli","10-A"],["403","Yakubova Nozima Jasurbek qizi","10-A"],["404","Yangiboyeva Farangiz Xamza qizi","10-A"],["405","Yangiboyeva Zilolaxon Tölik qizi","10-A"],["406","Yöldoşev Xasan Öktamboy öğli","10-A"],["407","Yöldoşev Xusan Öktamboy öğli","10-A"],["408","Zaripbayeva Dilrabo Dilşad qizi","10-A"],["409","Abdrimov Şoxruhbek Bekpölat öğli","10-B"],["410","Alimboyeva Sadoqat Azimbek qizi","10-B"],["411","Jumanazarova Zebuniso Beknazar qizi","10-B"],["412","Jumanazarova Şabnamoy Jonibek qizi","10-B"],["413","Madaminova Umida Alişer qizi","10-B"],["414","Mangliyeva Gulhayo Anvarovna","10-B"],["415","Mangliyeva Öğiloy Rustam qizi","10-B"],["416","Qadamboyev Şoxruhbek Muxammad öğli","10-B"],["417","Qodirov Hamrozbek Sanjarbek öğli","10-B"],["418","Rajabov Alibek Umirbek öğli","10-B"],["419","Rustamboyeva Maftuna Rasulbek qizi","10-B"],["420","Rözimboyev Feruzbek Dilmurod öğli","10-B"],["421","Rözimov Sarvar Anvar öğli","10-B"],["422","Sadullayev Dilmurod Elmurod öğli","10-B"],["423","Saparboyeva Zulayxo Mansurbek qizi","10-B"],["424","Tajimuratov Javohir Umid öğli","10-B"],["425","Xusainboyeva Ozoda Nurbek qizi","10-B"],["426","Zaripov Azizbek Xikmat öğli","10-B"],["427","Şaripboyeva Lobar Hamro qizi","10-B"],["428","Abdikarimov Mahkambek Rustam öğli","11-A"],["429","Abdikarimova Mahliyo Fayzulla qizi","11-A"],["430","Baltaboyev Asadbek Batir öğli","11-A"],["431","Baxtiyarova Gulira'no Timur qizi","11-A"],["432","Baxtiyorov Feruzbek Dilmurod öğli","11-A"],["433","Bazarbayev Zafar Farxod öğli","11-A"],["434","Gulimov Sardorbek Yöldoş öğli","11-A"],["435","Ismoilov Jalolbek Ğulom öğli","11-A"],["436","Ismoilov Zafarbek Ne'matjon öğli","11-A"],["437","Jumaboyev Saidkamol Davronbekoviç","11-A"],["438","Karimboyev Ğiyosbek Muxtorbek öğli","11-A"],["439","Karimboyeva Jayrona Anvar qizi","11-A"],["440","Karimboyeva Mahliyo Madiyor qizi","11-A"],["441","Karimova Saporgul Xursand qizi","11-A"],["442","Karimova Umida Oman qizi","11-A"],["443","Otaboyev Aslbek Oybek öğli","11-A"],["444","Otajanova Dilşoda Şerzod qizi","11-A"],["445","Raimberganov Xudoyor Qodirbergon öğli","11-A"],["446","Raimboyeva Ma'suma Hamro qizi","11-A"],["447","Rajabova Gulyor Ikrom qizi","11-A"],["448","Rajabova Maftuna Soliy qizi","11-A"],["449","Rustamova Farangiz Alişer qizi","11-A"],["450","Rözmatova Kumuş Örinboy qizi","11-A"],["451","Sobirboyeva Muştariybonu Baxtiyor qizi","11-A"],["452","Soliboyeva Muxlisa Ğulomjon qizi","11-A"],["453","Soliyboyeva Muşkulşod Umrbek qizi","11-A"],["454","Soporboyeva Gulrux Mansurbek qizi","11-A"],["455","Töliboyeva Hilola Ravşanbek qizi","11-A"],["456","Yakupbayeva Gulzoda Umidjon qizi","11-A"],["457","Yuldaşeva Şirinoy Öktamboy qizi","11-A"],["458","Öktamov Sanjar Şerzod öğli","11-A"]];

function onOpen() {
  SpreadsheetApp.getUi()
    .createMenu('Kutubxona tizimi')
    .addItem('Jadvallarni yaratiş va öquvçilarni yuklaş', 'setupSheets')
    .addToUi();
}

function setupSheets() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  ensureSheets_(ss);
  SpreadsheetApp.getUi().alert('Muvaffaqiyatli! "Oquvchilar" (458 nafar) va "Kitob_harakati" varaqlari tayyor.');
}

function ensureSheets_(ss) {
  var stSheet = ss.getSheetByName(SHEET_STUDENTS);
  if (!stSheet) stSheet = ss.insertSheet(SHEET_STUDENTS);
  if (stSheet.getLastRow() === 0) {
    stSheet.getRange(1, 1, 1, STUDENT_HEADERS.length).setValues([STUDENT_HEADERS]);
    stSheet.getRange(1, 1, 1, STUDENT_HEADERS.length)
      .setFontWeight('bold')
      .setBackground('#0f766e')
      .setFontColor('#ffffff');
    stSheet.setFrozenRows(1);

    var rows = INITIAL_STUDENTS.map(function(item) {
      return [item[0], item[1], item[2], 'Faol'];
    });
    if (rows.length > 0) {
      stSheet.getRange(2, 1, rows.length, STUDENT_HEADERS.length).setValues(rows);
    }
    stSheet.setColumnWidth(1, 60);
    stSheet.setColumnWidth(2, 280);
    stSheet.setColumnWidth(3, 85);
    stSheet.setColumnWidth(4, 90);
  }

  var loanSheet = ss.getSheetByName(SHEET_LOANS);
  if (!loanSheet) loanSheet = ss.insertSheet(SHEET_LOANS);
  if (loanSheet.getLastRow() === 0) {
    loanSheet.getRange(1, 1, 1, LOAN_HEADERS.length).setValues([LOAN_HEADERS]);
    loanSheet.getRange(1, 1, 1, LOAN_HEADERS.length)
      .setFontWeight('bold')
      .setBackground('#0f766e')
      .setFontColor('#ffffff');
    loanSheet.setFrozenRows(1);
    loanSheet.getRange('G:I').setNumberFormat('@');
    loanSheet.getRange('L:L').setNumberFormat('@');
  }

  return { stSheet: stSheet, loanSheet: loanSheet };
}

function doGet(e) {
  try {
    var params = (e && e.parameter) ? e.parameter : {};
    var action = params.action || 'getAll';
    var ss = SpreadsheetApp.getActiveSpreadsheet();
    var sheets = ensureSheets_(ss);

    if (action === 'getAll') {
      return jsonResponse_({
        ok: true,
        students: readStudents_(sheets.stSheet),
        loans: readLoans_(sheets.loanSheet)
      });
    }

    return jsonResponse_({ ok: false, error: 'Noma\'lum amal: ' + action });
  } catch (err) {
    return jsonResponse_({ ok: false, error: err.message || String(err) });
  }
}

function doPost(e) {
  var lock = LockService.getScriptLock();
  try {
    lock.waitLock(15000);
    var body = (e && e.postData && e.postData.contents) ? e.postData.contents : '{}';
    var payload = JSON.parse(body);
    var action = String(payload.action || '').trim();

    var ss = SpreadsheetApp.getActiveSpreadsheet();
    var sheets = ensureSheets_(ss);

    if (action === 'borrow') return jsonResponse_(createLoan_(sheets.loanSheet, payload));
    if (action === 'return') return jsonResponse_(returnLoan_(sheets.loanSheet, payload));
    if (action === 'deleteLoan') return jsonResponse_(deleteLoan_(sheets.loanSheet, payload.loanId));
    return jsonResponse_({ ok: false, error: 'Noma\'lum POST amali: ' + action });
  } catch (err) {
    return jsonResponse_({ ok: false, error: err.message || String(err) });
  } finally {
    try { lock.releaseLock(); } catch (_) {}
  }
}

function createLoan_(loanSheet, p) {
  var bookTitle = String(p.kitobNomi || '').trim();
  if (!bookTitle) return { ok: false, error: 'Kitob nomi kiritilişi şart.' };

  var lastRow = loanSheet.getLastRow();
  var maxId = 0;
  if (lastRow >= 2) {
    var ids = loanSheet.getRange(2, 1, lastRow - 1, 1).getValues();
    for (var i = 0; i < ids.length; i++) {
      var n = parseInt(ids[i][0], 10);
      if (!isNaN(n) && n > maxId) maxId = n;
    }
  }

  var newId = String(maxId + 1);
  var nowStamp = formatDateTime_(new Date());
  var rowData = [
    newId,
    String(p.oquvchiId || '').trim(),
    String(p.fio || '').trim(),
    String(p.sinf || '').trim(),
    bookTitle,
    String(p.muallif || '').trim(),
    String(p.olinganSana || formatDate_(new Date())).trim(),
    String(p.qaytarishMuddati || '').trim(),
    '',
    'Olingan',
    String(p.izoh || '').trim(),
    nowStamp
  ];

  var target = loanSheet.getRange(lastRow + 1, 1, 1, LOAN_HEADERS.length);
  target.setNumberFormats([['@','@','@','@','@','@','@','@','@','@','@','@']]);
  target.setValues([rowData]);

  return { ok: true, loan: mapLoanRow_(rowData) };
}

function returnLoan_(loanSheet, p) {
  var loanId = String(p.loanId || '').trim();
  var lastRow = loanSheet.getLastRow();
  if (lastRow < 2) return { ok: false, error: 'Yozuv topilmadi.' };

  var values = loanSheet.getRange(2, 1, lastRow - 1, LOAN_HEADERS.length).getValues();
  for (var i = 0; i < values.length; i++) {
    if (String(values[i][0]).trim() === loanId) {
      var rowIdx = i + 2;
      values[i][8] = String(p.qaytarilganSana || formatDate_(new Date())).trim();
      values[i][9] = 'Qaytarildi';
      if (p.izoh !== undefined) values[i][10] = String(p.izoh).trim();
      values[i][11] = formatDateTime_(new Date());

      var range = loanSheet.getRange(rowIdx, 1, 1, LOAN_HEADERS.length);
      range.setNumberFormats([['@','@','@','@','@','@','@','@','@','@','@','@']]);
      range.setValues([values[i]]);
      return { ok: true, loan: mapLoanRow_(values[i]) };
    }
  }
  return { ok: false, error: 'Yozuv topilmadi.' };
}

function deleteLoan_(loanSheet, loanId) {
  var targetId = String(loanId || '').trim();
  var lastRow = loanSheet.getLastRow();
  if (lastRow < 2) return { ok: false, error: 'Yozuv topilmadi.' };
  var ids = loanSheet.getRange(2, 1, lastRow - 1, 1).getValues();
  for (var i = 0; i < ids.length; i++) {
    if (String(ids[i][0]).trim() === targetId) {
      loanSheet.deleteRow(i + 2);
      return { ok: true, deletedId: targetId };
    }
  }
  return { ok: false, error: 'Yozuv topilmadi.' };
}

function readStudents_(stSheet) {
  var lastRow = stSheet.getLastRow();
  if (lastRow < 2) return [];
  var values = stSheet.getRange(2, 1, lastRow - 1, STUDENT_HEADERS.length).getValues();
  var out = [];
  for (var i = 0; i < values.length; i++) {
    var r = values[i];
    if (!r[0] && !r[1]) continue;
    var holat = String(r[3] || 'Faol').trim();
    if (holat.toLowerCase() === 'nofaol') continue;
    out.push({ id: String(r[0]).trim(), fio: String(r[1] || '').trim(), sinf: String(r[2] || '').trim(), holat: holat });
  }
  return out;
}

function readLoans_(loanSheet) {
  var lastRow = loanSheet.getLastRow();
  if (lastRow < 2) return [];
  var values = loanSheet.getRange(2, 1, lastRow - 1, LOAN_HEADERS.length).getValues();
  var out = [];
  for (var i = 0; i < values.length; i++) {
    if (!values[i][0]) continue;
    out.push(mapLoanRow_(values[i]));
  }
  return out;
}

function mapLoanRow_(r) {
  return {
    id: String(r[0]).trim(),
    oquvchiId: String(r[1]).trim(),
    fio: String(r[2] || '').trim(),
    sinf: String(r[3] || '').trim(),
    kitobNomi: String(r[4] || '').trim(),
    muallif: String(r[5] || '').trim(),
    olinganSana: normalizeDate_(r[6]),
    qaytarishMuddati: normalizeDate_(r[7]),
    qaytarilganSana: normalizeDate_(r[8]),
    holat: String(r[9] || 'Olingan').trim(),
    izoh: String(r[10] || '').trim(),
    yangilanganVaqt: String(r[11] || '').trim()
  };
}

function normalizeDate_(val) {
  if (!val) return '';
  if (val instanceof Date) return formatDate_(val);
  return String(val).trim().slice(0, 10);
}

function formatDate_(d) {
  return Utilities.formatDate(d, Session.getScriptTimeZone(), 'yyyy-MM-dd');
}

function formatDateTime_(d) {
  return Utilities.formatDate(d, Session.getScriptTimeZone(), 'yyyy-MM-dd HH:mm:ss');
}

function jsonResponse_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}
