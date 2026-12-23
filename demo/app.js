(()=>{
'use strict';
const D={"Course":[{"title":"Grüezi mitenand","cards":[{"id":"g01","de":"Guten Tag (Sie)","zh":"Grüezi","zhSource":"https://www.zuerich.com/de/informieren-planen/nuetzliche-infos-und-services/zuerichdeutsch","be":"Grüessech","beSource":"https://www.berndeutsch.ch/words/12003","example":{"zh":"Grüezi, Frau Meier. Wie gaats Ine?","be":"Grüessech, Frou Meier. Wi geit's Öich?"}},{"id":"g02","de":"Guten Tag zusammen (Sie)","zh":"Grüezi mitenand","zhSource":"https://www.lingoda.com/blog/en/hello-in-swiss-german/","be":"Grüessech mitenang","beSource":"https://www.berndeutsch.ch/words/21783","example":{"zh":"Grüezi mitenand! Isch da na frei?","be":"Grüessech mitenang! Isch hie no frei?"}},{"id":"g05","de":"Guten Morgen","zh":"Guete Morge","zhSource":"https://www.zuerich.com/de/informieren-planen/nuetzliche-infos-und-services/zuerichdeutsch","be":"Guete Morge","beSource":"https://www.berndeutsch.ch/words/54709","example":{"zh":"Guete Morge, häsch guet gschlaafe?","be":"Guete Morge, hesch guet gschlafe?"}},{"id":"g12","de":"Danke","zh":"Merci","zhSource":"https://www.zuerich.com/de/informieren-planen/nuetzliche-infos-und-services/zuerichdeutsch","be":"Merci","beSource":"https://www.berndeutsch.ch/words/18907","example":{"zh":"Merci für de Kafi!","be":"Merci fürs Kafi!"}},{"id":"g09","de":"Tschüss (unter Freunden)","zh":"Tschau","zhSource":"https://www.lingoda.com/blog/en/hello-in-swiss-german/","be":"Tschou","beSource":"https://www.berndeutsch.ch/words/12136","example":{"zh":"Tschau, bis moorn im Büro!","be":"Tschou, bis morn im Büro!"}}]},{"title":"Unter Freunden","cards":[{"id":"g03","de":"Hallo (du)","zh":"Hoi","zhSource":"https://www.zuerich.com/de/informieren-planen/nuetzliche-infos-und-services/zuerichdeutsch","be":"Salü","beSource":"https://www.berndeutsch.ch/words/11988","example":{"zh":"Hoi, bisch au scho da?","be":"Salü, bisch ou scho hie?"}},{"id":"g04","de":"Hallo zusammen (ihr)","zh":"Hoi zäme","zhSource":"https://www.iamexpat.ch/education/education-news/14-words-and-phrases-will-make-you-sound-typische-zuricher","be":"Salü zäme","beSource":"https://www.berndeutsch.ch/words/11988","example":{"zh":"Hoi zäme, chömed er mit?","be":"Salü zäme, chömet dir mit?"}},{"id":"g20","de":"Wie geht es dir?","zh":"Wie gaats dir?","zhSource":"https://www.lingoda.com/blog/en/hello-in-swiss-german/","be":"Wi geit's?","beSource":"https://www.berndeutsch.ch/words/20832","example":{"zh":"Hoi Nora, wie gaats dir?","be":"Salü Nora, wi geit's?"}},{"id":"g22","de":"Mir geht es gut, danke.","zh":"Mir gaats guet, merci.","zhSource":"https://en.wikivoyage.org/wiki/Swiss_German_phrasebook","be":"Es geit guet, merci.","beSource":"https://learnbernese.buzzsprout.com/1082957/episodes/8922320-3b-how-are-you-a-formal-dialogue","example":{"zh":"Mir gaats guet, merci. Und sälber?","be":"Es geit guet, merci. U säuber?"}},{"id":"g23","de":"Und dir?","zh":"Und dir?","zhSource":"https://lingoda.com/blog/en/swiss-german-phrases","be":"U dir?","beSource":"https://en.wikipedia.org/wiki/Bernese_German","example":{"zh":"Mir gaats prima. Und dir?","be":"Mir geit's prima. U dir?"}}]},{"title":"In der Bäckerei","cards":[{"id":"f08","de":"Croissant","zh":"Gipfeli","zhSource":"https://de.wiktionary.org/wiki/Gipfeli","be":"ds Gipfeli","beSource":"https://www.berndeutsch.ch/words/45933","example":{"zh":"Es Gipfeli zum Mitnäh, bitte.","be":"Es Gipfeli zum Mitnäh, bitte."}},{"id":"f12","de":"einen Kaffee","zh":"en Kafi","zhSource":"https://www.srf.ch/play/tv/studio-404/video/flat-white-und-macchiato-gibt-es-bald-keinen-normalen-kaffee-mehr?urn=urn%3Asrf%3Avideo%3A9dcb0884-4b3d-4169-9b10-8e8d49a36a51","be":"es Kafi","beSource":"https://www.berndeutsch.ch/words/11627","example":{"zh":"Trinksch au en Kafi?","be":"Trinksch ou es Kafi?"}},{"id":"f16","de":"Ich hätte gern ein Croissant, bitte.","zh":"Ich hett gärn es Gipfeli, bitte.","zhSource":"https://de.wikipedia.org/wiki/Z%C3%BCrichdeutsch","be":"I hätt gärn es Gipfeli, bitte.","beSource":"https://www.berndeutsch.ch/words/11720","example":{"zh":"Ich hett gärn es Gipfeli, bitte. Und en Tee.","be":"I hätt gärn es Gipfeli, bitte. U ne Tee."}},{"id":"f17","de":"Was kostet das?","zh":"Was choscht das?","zhSource":"https://de.wikipedia.org/wiki/Z%C3%BCrichdeutsch","be":"Was choschtet das?","beSource":"https://www.berndeutsch.ch/words/21731","example":{"zh":"Was choscht das mit em Kafi zäme?","be":"Was choschtet das mit em Kafi zäme?"}},{"id":"g13","de":"Vielen Dank","zh":"Merci vilmal","zhSource":"https://en.wikipedia.org/wiki/Swiss_German","be":"Merci viumau","beSource":"https://www.berndeutsch.ch/words/18907","example":{"zh":"Merci vilmal für d Hilf!","be":"Merci viumau für d Hiuf!"}}]},{"title":"Darf ich vorstellen?","cards":[{"id":"g24","de":"Wie heisst du?","zh":"Wie häissisch?","zhSource":"https://en.wiktionary.org/wiki/heisse","be":"Wi heissisch?","beSource":"https://en.wiktionary.org/wiki/heisse","example":{"zh":"Ich bi de Tim. Wie häissisch?","be":"I bi dr Tim. Wi heissisch?"}},{"id":"g25","de":"Ich heisse Anna.","zh":"Ich häisse Anna.","zhSource":"https://en.wiktionary.org/wiki/heisse","be":"I heisse Anna.","beSource":"https://en.wiktionary.org/wiki/heisse","example":{"zh":"Ich häisse Anna. Und du?","be":"I heisse Anna. U du?"}},{"id":"g26","de":"Freut mich.","zh":"Fröit mi.","zhSource":"https://en.wikipedia.org/wiki/Zurich_German","be":"Fröit mi.","beSource":"https://www.berndeutsch.ch/words/12017","example":{"zh":"Fröit mi, dich kännezleere.","be":"Fröit mi, di kennenzlehre."}},{"id":"g27","de":"Woher kommst du?","zh":"Vo wo chunsch?","zhSource":"https://en.wiktionary.org/wiki/cho","be":"Vo wo chunnsch?","beSource":"https://www.berndeutsch.ch/words/11443","example":{"zh":"Vo wo chunsch? Au us de Stadt?","be":"Vo wo chunnsch? Ou us dr Stadt?"}},{"id":"g28","de":"Ich komme aus Deutschland.","zh":"Ich chume us Tüütschland.","zhSource":"https://en.wiktionary.org/wiki/T%C3%BC%C3%BCtschland","be":"I chume us Dütschland.","beSource":"https://www.berndeutsch.ch/words/11443","example":{"zh":"Ich chume us Tüütschland und wohne da.","be":"I chume us Dütschland u wohne hie."}}]},{"title":"Bis fünf zählen","cards":[{"id":"n01","de":"eins","zh":"äis","zhSource":"https://en.wiktionary.org/wiki/eis","be":"eis","beSource":"https://www.berndeutsch.ch/words/55928","example":{"zh":"Nimm na äis, s hät gnueg.","be":"Nimm no eis, s het gnue."}},{"id":"n02","de":"zwei","zh":"zwäi","zhSource":"https://de.wikipedia.org/wiki/Schweizerdeutsch","be":"zwöi","beSource":"https://www.berndeutsch.ch/words/13046","example":{"zh":"Mir nähmed zwäi Gipfeli.","be":"Mir nähme zwöi Gipfeli."}},{"id":"n03","de":"drei","zh":"drüü","zhSource":"https://en.wiktionary.org/wiki/dr%C3%BC%C3%BC","be":"drü","beSource":"https://www.berndeutsch.ch/words/21588","example":{"zh":"Ich ha drüü Chind.","be":"I ha drü Ching."}},{"id":"n04","de":"vier","zh":"vier","zhSource":"https://en.wiktionary.org/wiki/vier","be":"vier","beSource":"https://www.berndeutsch.ch/words/54489","example":{"zh":"Mir sind z vierte. Vier Gläser, bitte.","be":"Mir si z vierte. Vier Gläser, bitte."}},{"id":"n05","de":"fünf","zh":"föif","zhSource":"https://de.wikipedia.org/wiki/Z%C3%BCrichdeutsch","be":"füf","beSource":"https://www.berndeutsch.ch/words/45207","example":{"zh":"S sind na föif Minute.","be":"S si no füf Minute."}}]},{"title":"Bis zehn zählen","cards":[{"id":"n06","de":"sechs","zh":"sächs","zhSource":"https://en.wiktionary.org/wiki/s%C3%A4chs","be":"sächs","beSource":"https://www.berndeutsch.ch/words/57190","example":{"zh":"De Bus fahrt am sächsi. Na sächs Minute!","be":"Dr Bus fahrt am sächsi. No sächs Minute!"}},{"id":"n07","de":"sieben","zh":"sibe","zhSource":"https://en.wiktionary.org/wiki/sibe","be":"sibe","beSource":"https://www.berndeutsch.ch/words/49844","example":{"zh":"Ich bi sibe Täg i de Ferie.","be":"I bi sibe Täg i de Ferie."}},{"id":"n08","de":"acht","zh":"acht","zhSource":"https://en.wiktionary.org/wiki/acht","be":"acht","beSource":"https://www.berndeutsch.ch/words/43974","example":{"zh":"Mir bruuched acht Stüel.","be":"Mir bruuche acht Stüehl."}},{"id":"n09","de":"neun","zh":"nüün","zhSource":"https://en.wiktionary.org/wiki/n%C3%BC%C3%BCn","be":"nüün","beSource":"https://www.berndeutsch.ch/words/57188","example":{"zh":"Ich schaffe nüün Stund am Tag.","be":"I schaffe nüün Stung am Tag."}},{"id":"n10","de":"zehn","zh":"zää","zhSource":"https://en.wiktionary.org/wiki/z%C3%A4%C3%A4","be":"zäh","beSource":"https://www.berndeutsch.ch/words/57189","example":{"zh":"Das macht zää Franke.","be":"Das macht zäh Franke."}}]},{"title":"Auf dem Markt","cards":[{"id":"f06","de":"Brot","zh":"Brot","zhSource":"https://en.wiktionary.org/wiki/Brot","be":"ds Brot","beSource":"https://www.berndeutsch.ch/words/19087","example":{"zh":"Chaufsch na Brot für de Zmorge?","be":"Choufsch no Brot fürs Zmorge?"}},{"id":"f09","de":"Butter","zh":"Anke","zhSource":"https://www.zuerich.com/en/visit/zuerichdeutsch","be":"dr Anke","beSource":"https://www.berndeutsch.ch/words/12162","example":{"zh":"Wotsch Anke uf dis Brot?","be":"Wosch Anke uf dis Brot?"}},{"id":"f10","de":"Käse","zh":"Chäs","zhSource":"https://en.wiktionary.org/wiki/Ch%C3%A4%C3%A4s","be":"dr Chäs","beSource":"https://www.berndeutsch.ch/words/10925","example":{"zh":"De Chäs chunnt vo de Alp.","be":"Dr Chäs chunnt vo dr Aup."}},{"id":"f11","de":"Milch","zh":"Milch","zhSource":"https://en.wiktionary.org/wiki/Milch","be":"d Miuch","beSource":"https://www.berndeutsch.ch/words/24911","example":{"zh":"En Kafi mit Milch, bitte.","be":"Es Kafi mit Miuch, bitte."}},{"id":"f14","de":"Apfel","zh":"Öpfel","zhSource":"https://en.wiktionary.org/wiki/%C3%96pfel","be":"dr Öpfu","beSource":"https://www.berndeutsch.ch/words/42274","example":{"zh":"Ich nimm en Öpfel für underwägs.","be":"I nime ne Öpfu für ungerwägs."}}]},{"title":"Durch den Tag","cards":[{"id":"f01","de":"Frühstück","zh":"Zmorge","zhSource":"https://www.zuerich.com/en/visit/zuerichdeutsch","be":"ds Zmorge","beSource":"https://www.berndeutsch.ch/words/12286","example":{"zh":"Was gits zum Zmorge?","be":"Was git's zum Zmorge?"}},{"id":"f02","de":"Vormittagsimbiss","zh":"Znüni","zhSource":"https://www.duden.de/rechtschreibung/Znueni","be":"ds Znüni","beSource":"https://www.berndeutsch.ch/words/55405","example":{"zh":"Zum Znüni äss ich en Öpfel.","be":"Zum Znüni iss i ne Öpfu."}},{"id":"f03","de":"Mittagessen","zh":"Zmittag","zhSource":"https://de.wiktionary.org/wiki/Zmittag","be":"ds Zmittag","beSource":"https://www.berndeutsch.ch/words/12282","example":{"zh":"Chunsch zum Zmittag häi?","be":"Chunnsch zum Zmittag hei?"}},{"id":"f04","de":"Nachmittagsimbiss","zh":"Zvieri","zhSource":"https://de.wiktionary.org/wiki/Zvieri","be":"ds Zvieri","beSource":"https://www.berndeutsch.ch/words/12039","example":{"zh":"Mir träffed eus zum Zvieri.","be":"Mir träffe üs zum Zvieri."}},{"id":"f05","de":"Abendessen","zh":"Znacht","zhSource":"https://www.zuerich.com/en/visit/zuerichdeutsch","be":"ds Znacht","beSource":"https://www.berndeutsch.ch/words/12287","example":{"zh":"Was chochemer zum Znacht?","be":"Was choche mer zum Znacht?"}}]},{"title":"Im Restaurant","karten":["e080","e081","f22","f23","e084"],"regal":["f13","f19","f24"]},{"title":"Unterwegs","karten":["t01","e091","e092","e093","t05"],"regal":["t02","t03","t04"]},{"title":"Am Bahnhof","karten":["e100","t12","e102","e103","t16"],"regal":["t06","t14","t15"]},{"title":"Die Uhr im Blick","karten":["e110","e111","n14","n15","e114"],"regal":["n11","n12","n16"]},{"title":"Den Weg finden","karten":["e120","t08","t09","e123","e124"],"regal":["t07","t10","t11"]},{"title":"Auf dem Heimweg","karten":["t20","e131","e132","e133","t24"],"regal":["t21","t22","t23"]},{"title":"Wie viel?","karten":["e140","e141","e142","f30","f25"],"regal":["s22","s23","s24"]},{"title":"Wann denn?","karten":["e150","e151","s27","s28","e154"],"regal":["s25","s26","s30"]},{"title":"Das Wetter","karten":["e160","e161","e162","e163","e164"],"regal":["s02","s03","s04","s19","s20"]},{"title":"Im Freundeskreis","karten":["e170","e171","e172","e173","e174"],"regal":["s10","s11","s12","s13","s14"]},{"title":"Bei der Familie","karten":["e180","e181","e182","e183","e184"],"regal":["s15","s16","s17","s18","g30"]},{"title":"In der Küche","karten":["e190","e191","e192","e193","e194"],"regal":["f07","f15","f27","f28","f29"]},{"title":"Noch einmal, bitte","karten":["e200","e201","e202","e203","e204"],"regal":["u02","u03","u06","u07","u08"]},{"title":"Am Abend","karten":["e210","e211","e212","e213","e214"],"regal":["g06","g07","g08","g10","g11"]},{"title":"Höflich fragen","karten":["e220","e221","e222","e223","e224"],"regal":["g21","g16","g17","g14","g15"]},{"title":"Am Gipfel","karten":["e230","e231","e232","e233","e234"],"regal":["g18","g19","u10","t25","f20"]}],"Scenes":[{"level":"A1","zh":"«Grüezi mitenand!»\n«Guete Morge!»","be":"«Grüessech mitenang!»\n«Guete Morge!»","sources":[],"de":["Am Morgen","Wen begrüsst die erste Person?","Mehrere Leute","Nur einen Mann","Nur eine Frau"]},{"level":"A1","zh":"«Hoi, Luca! Wie gaats dir?»\n«Mir gaats guet, merci. Und dir?»","be":"«Salü, Luca! Wi geit’s?»\n«Es geit guet, merci. U dir?»","sources":[],"de":["Unter Freunden","Wie geht es Luca?","Gut","Nicht so gut","Er sagt es nicht"]},{"level":"A1","zh":"«Ich hett gärn es Gipfeli, bitte.»\n«Und en Kafi?»\n«Näi, merci.»","be":"«I hätt gärn es Gipfeli, bitte.»\n«U es Kafi?»\n«Nei, merci.»","sources":[],"de":["In der Bäckerei","Was bestellt die Kundin?","Nur ein Croissant","Nur einen Kaffee","Ein Croissant und einen Kaffee"]},{"level":"A1","zh":"«Wie häissisch?»\n«Ich häisse Anna.»\n«Fröit mi. Vo wo chunsch?»\n«Ich chume us Tüütschland.»","be":"«Wi heissisch?»\n«I heisse Anna.»\n«Fröit mi. Vo wo chunnsch?»\n«I chume us Dütschland.»","sources":[],"de":["Die erste Begegnung","Woher kommt Anna?","Aus Deutschland","Aus der Schweiz","Aus Österreich"]},{"level":"A2","zh":"«Drüü Gipfeli?»\n«Näi, föif, bitte.»","be":"«Drü Gipfeli?»\n«Nei, füf, bitte.»","sources":[],"de":["Fürs Frühstück","Wie viele Croissants kommen in die Tüte?","5","3","4"]},{"level":"A2","zh":"«Sächs, nüün, acht?»\n«Näi, sächs, acht, nüün.»","be":"«Sächs, nüün, acht?»\n«Nei, sächs, acht, nüün.»","sources":[],"de":["Am Zahlenschloss","Welcher Code stimmt?","689","698","869"]},{"level":"A2","zh":"«Ich hett gärn Brot und Chäs.»\n«Und Anke?»\n«Näi, merci.»","be":"«I hätt gärn Brot u Chäs.»\n«U Anke?»\n«Nei, merci.»","sources":[],"de":["Auf dem Markt","Was möchte der Kunde nicht kaufen?","Butter","Brot","Käse"]},{"level":"A2","zh":"«Es Gipfeli zum Znüni?»\n«Näi, zum Zvieri.»","be":"«Es Gipfeli zum Znüni?»\n«Nei, zum Zvieri.»","sources":[],"de":["Eine kleine Pause","Wann gibt es das Croissant?","Am Nachmittag","Am Vormittag","Zum Abendessen"]},{"level":"B1","titel":"Im Restaurant","fragen":4},{"level":"B1","titel":"Am Bahnhof","fragen":4},{"level":"B1","titel":"Auf dem Heimweg","fragen":4},{"level":"B1","titel":"Kaffeepause","fragen":4},{"level":"B2","titel":"Am Brunnen","fragen":4},{"level":"B2","titel":"Nach Einbruch der Dunkelheit","fragen":4},{"level":"B2","titel":"Wohnungsbesichtigung","fragen":4},{"level":"B2","titel":"Im Verein","fragen":4},{"level":"C1","titel":"Auf dem Balkon","fragen":4},{"level":"C1","titel":"Unter Freunden","fragen":4},{"level":"C1","titel":"Die Wahl","fragen":4},{"level":"C1","titel":"Büroküche","fragen":4},{"level":"C2","titel":"Die Einladung","fragen":4},{"level":"C2","titel":"Die Festrede","fragen":4},{"level":"C2","titel":"Am Marktstand","fragen":4},{"level":"C2","titel":"Sitzungsprotokoll","fragen":4}],"Encounters":[{"goal":"Begrüsse die ganze Gruppe höflich. Nimm ein Gipfeli und bedanke dich.","tip":"«mitenand» und «mitenang» beziehen alle ein. Unter Freunden reicht auch «zäme».","name":"Mia","icon":"sunrise","turns":[{"partner":{"zh":"Guete Morge!","be":"Guete Morge!"},"answer":{"zh":"Grüezi mitenand!","be":"Grüessech mitenang!"},"other":{"zh":"Tschau!","be":"Tschou!"},"repair":{"zh":"Mir sind z dritt.","be":"Mir si z dritt."}},{"partner":{"zh":"Es Gipfeli für Si?","be":"Es Gipfeli für Euch?"},"answer":{"zh":"Ja, merci.","be":"Ja, merci."},"other":{"zh":"Näi, merci.","be":"Nei, merci."},"repair":{"zh":"Also käis?","be":"Auso keis?"}},{"partner":{"zh":"Da, bitte schön.","be":"Da, bitte schön."},"answer":{"zh":"Merci vilmal!","be":"Merci viumau!"},"other":{"zh":"Guete Morge!","be":"Guete Morge!"},"repair":{"zh":"Mir händ eus scho begrüesst.","be":"Mir hei üs scho begrüesst."}}],"end":{"zh":"En schöne Tag na!","be":"E schöne Tag no!"}},{"goal":"Dir geht es gut. Frag zurück und sag für heute Abend zu.","tip":"«Und dir?» wird in Bern kurz zu «U dir?». Beides gibt die Frage zurück.","name":"Luca","icon":"hand.wave","turns":[{"partner":{"zh":"Hoi, wie gaats dir?","be":"Salü, wi geit’s?"},"answer":{"zh":"Mir gaats guet, merci.","be":"Es geit guet, merci."},"other":{"zh":"Ich häisse Anna.","be":"I heisse Anna."},"repair":{"zh":"Ich weiss doch, wie du häissisch.","be":"I weiss doch, wi du heissisch."}},{"partner":{"zh":"Das fröit mi.","be":"Das fröit mi."},"answer":{"zh":"Und dir?","be":"U dir?"},"other":{"zh":"Bis spööter!","be":"Bis spöter!"},"repair":{"zh":"Muesch scho wiiter?","be":"Muesch scho wyter?"}},{"partner":{"zh":"Au guet. Bis am Abig?","be":"Ou guet. Bis am Aabe?"},"answer":{"zh":"Ja, bis spööter!","be":"Ja, bis spöter!"},"other":{"zh":"Näi, guet Nacht.","be":"Nei, guet Nacht."},"repair":{"zh":"Chunsch nöd?","be":"Chunnsch nid?"}}],"end":{"zh":"Bis dänn!","be":"Bis de!"}},{"goal":"Bestell ein Gipfeli und einen Kaffee. Frag nach dem Preis.","tip":"Hör beim Kaffee auf den Artikel. In Zürich bestellst du hier «en Kafi», in Bern «es Kafi».","name":"Nina","icon":"cup.and.saucer","turns":[{"partner":{"zh":"Grüezi. Was hetted Si gärn?","be":"Grüessech. Was hättet Dihr gärn?"},"answer":{"zh":"Es Gipfeli, bitte.","be":"Es Gipfeli, bitte."},"other":{"zh":"Es Brot, bitte.","be":"Es Brot, bitte."},"repair":{"zh":"Es ganzes Brot?","be":"Es ganzes Brot?"}},{"partner":{"zh":"Und öppis zum Trinke?","be":"U öppis zum Trinke?"},"answer":{"zh":"En Kafi, bitte.","be":"Es Kafi, bitte."},"other":{"zh":"Es Wasser, bitte.","be":"Es Wasser, bitte."},"repair":{"zh":"Lieber Wasser als Kafi?","be":"Lieber Wasser aus Kafi?"}},{"partner":{"zh":"Suscht na öppis?","be":"Süsch no öppis?"},"answer":{"zh":"Näi, merci. Was choscht das?","be":"Nei, merci. Was choschtet das?"},"other":{"zh":"Ja, na es Gipfeli.","be":"Ja, no es Gipfeli."},"repair":{"zh":"Also zwäi zäme?","be":"Auso zwöi zäme?"}}],"end":{"zh":"Sächs Franke, bitte.","be":"Sächs Franke, bitte."}},{"goal":"Du spielst Anna aus Deutschland. Stell dich Noah vor.","tip":"«Vo wo» fragt nach dem Ort. Mit «us» nennst du deine Herkunft.","name":"Noah","icon":"person.2","turns":[{"partner":{"zh":"Hoi! Wie häissisch?","be":"Salü! Wi heissisch?"},"answer":{"zh":"Ich häisse Anna.","be":"I heisse Anna."},"other":{"zh":"Ich häisse Nina.","be":"I heisse Nina."},"repair":{"zh":"Nina oder Anna?","be":"Nina oder Anna?"}},{"partner":{"zh":"Vo wo chunsch?","be":"Vo wo chunnsch?"},"answer":{"zh":"Ich chume us Tüütschland.","be":"I chume us Dütschland."},"other":{"zh":"Ich chume us de Schwiiz.","be":"I chume us dr Schwiiz."},"repair":{"zh":"Bisch da ufgwachse?","be":"Bisch hie ufgwachse?"}},{"partner":{"zh":"Ich bi de Noah.","be":"I bi dr Noah."},"answer":{"zh":"Fröit mi!","be":"Fröit mi!"},"other":{"zh":"Guet Nacht!","be":"Guet Nacht!"},"repair":{"zh":"Wotsch scho gah?","be":"Wosch scho gah?"}}],"end":{"zh":"Mich au, Anna!","be":"Mi ou, Anna!"}},{"goal":"Kauf fünf Gipfeli in zwei Tüten. Drei kommen in die erste.","tip":"Von fünf bleiben nach drei noch zwei. Achte auf «föif» in Zürich und «füf» in Bern.","name":"Lina","icon":"basket","turns":[{"partner":{"zh":"Wie vil Gipfeli?","be":"Wi viu Gipfeli?"},"answer":{"zh":"Föif, bitte.","be":"Füf, bitte."},"other":{"zh":"Drüü, bitte.","be":"Drü, bitte."},"repair":{"zh":"Längt das für föif Lüüt?","be":"Längt das für füf Lüt?"}},{"partner":{"zh":"Alli i eim Sack?","be":"Aui i eim Sack?"},"answer":{"zh":"Näi, i zwäi, bitte.","be":"Nei, i zwöi, bitte."},"other":{"zh":"Ja, alli zäme.","be":"Ja, aui zäme."},"repair":{"zh":"Nume äin Sack?","be":"Nume ei Sack?"}},{"partner":{"zh":"Drüü i de erscht?","be":"Drü i dr erscht?"},"answer":{"zh":"Ja, und zwäi i de ander.","be":"Ja, u zwöi i dr anger."},"other":{"zh":"Ja, und vier i de ander.","be":"Ja, u vier i dr anger."},"repair":{"zh":"Das git sibe.","be":"Das git sibe."}}],"end":{"zh":"Da sind beid Säck.","be":"Da si beidi Säck."}},{"goal":"Hilf Sam, das Schloss mit dem Code 689 zu öffnen.","tip":"«Nüün» ist die Neun. Beim Zahlenschloss zählt die Reihenfolge.","name":"Sam","icon":"lock","turns":[{"partner":{"zh":"Was isch die erscht Zahl?","be":"Was isch di erschti Zau?"},"answer":{"zh":"Sächs.","be":"Sächs."},"other":{"zh":"Sibe.","be":"Sibe."},"repair":{"zh":"De Code gaat nöd uf.","be":"Dr Code geit nid uf."}},{"partner":{"zh":"Und dänn nüün?","be":"U de nüün?"},"answer":{"zh":"Näi, acht.","be":"Nei, acht."},"other":{"zh":"Ja, nüün.","be":"Ja, nüün."},"repair":{"zh":"Bisch sicher?","be":"Bisch sicher?"}},{"partner":{"zh":"Und am Schluss?","be":"U am Schluss?"},"answer":{"zh":"Nüün.","be":"Nüün."},"other":{"zh":"Zää.","be":"Zäh."},"repair":{"zh":"Nume äi Ziffere!","be":"Nume ei Ziffere!"}}],"end":{"zh":"Jetzt isch es offe!","be":"Itz isch es offe!"}},{"goal":"Hol Brot, Käse und zwei Äpfel. Lass die Butter weg.","tip":"«Anke» ist Butter. «Dezue» oder «derzue» fragt nach einer Zugabe.","name":"Liv","icon":"carrot","turns":[{"partner":{"zh":"Was hetted Si gärn?","be":"Was hättet Dihr gärn?"},"answer":{"zh":"Brot und Chäs.","be":"Brot u Chäs."},"other":{"zh":"Milch und Anke.","be":"Miuch u Anke."},"repair":{"zh":"Kei Brot?","be":"Keis Brot?"}},{"partner":{"zh":"Na Anke dezue?","be":"No Anke derzue?"},"answer":{"zh":"Näi, merci.","be":"Nei, merci."},"other":{"zh":"Ja, gärn.","be":"Ja, gärn."},"repair":{"zh":"Na es Stück Anke?","be":"No es Stück Anke?"}},{"partner":{"zh":"Wie vil Öpfel?","be":"Wi viu Öpfu?"},"answer":{"zh":"Zwäi, bitte.","be":"Zwöi, bitte."},"other":{"zh":"Föif, bitte.","be":"Füf, bitte."},"repair":{"zh":"E ganze Sack?","be":"E ganze Sack?"}}],"end":{"zh":"Merci und en schöne Tag!","be":"Merci u e schöne Tag!"}},{"goal":"Triff Lea am Nachmittag. Sie soll ein Gipfeli mitbringen.","tip":"«Znüni» ist die Pause am Vormittag. «Zvieri» passt zum Nachmittag.","name":"Lea","icon":"clock","turns":[{"partner":{"zh":"Sölled mer vor em Zmittag abmache?","be":"Söue mer vor em Zmittag abmache?"},"answer":{"zh":"Lieber nach em Zmittag.","be":"Lieber nach em Zmittag."},"other":{"zh":"Ja, zum Znüni.","be":"Ja, zum Znüni."},"repair":{"zh":"Scho am Morge?","be":"Scho am Morge?"}},{"partner":{"zh":"Zum Znacht?","be":"Zum Znacht?"},"answer":{"zh":"Näi, zum Zvieri.","be":"Nei, zum Zvieri."},"other":{"zh":"Ja, am Abig.","be":"Ja, am Aabe."},"repair":{"zh":"So spaat?","be":"So spät?"}},{"partner":{"zh":"Und was söll ich mitbringe?","be":"U was söu i mitbringe?"},"answer":{"zh":"Es Gipfeli, bitte.","be":"Es Gipfeli, bitte."},"other":{"zh":"Nüüt, merci.","be":"Nüt, merci."},"repair":{"zh":"Würkli gar nüüt?","be":"Würklech gar nüt?"}}],"end":{"zh":"Abgmacht, bis am Namittag!","be":"Abgmacht, bis am Namittag!"}},{"name":"Joël","icon":"fork.knife","runden":3},{"name":"Sina","icon":"tram","runden":3},{"name":"Levin","icon":"bus","runden":3},{"name":"Aline","icon":"clock","runden":3},{"name":"Liv","icon":"signpost.right","runden":3},{"name":"Elin","icon":"bicycle","runden":3},{"name":"Lea","icon":"house","runden":3},{"name":"Nina","icon":"key","runden":3},{"name":"Lara","icon":"cloud.rain","runden":3},{"name":"Nico","icon":"shippingbox","runden":3},{"name":"Sina","icon":"person.3","runden":3},{"name":"Elin","icon":"cup.and.saucer","runden":3},{"name":"Tom","icon":"fork.knife","runden":3},{"name":"Mia","icon":"mic","runden":3},{"name":"Joël","icon":"leaf","runden":3},{"name":"Lina","icon":"doc.text","runden":3}],"Speaking":[{"chapter":0,"id":"door","skill":"greet","turns":[{"prompt":{"zh":"Guete Morge! Chömed Si au zum Zmorge?","be":"Guete Morge! Chömet Dihr ou zum Zmorge?"},"example":{"zh":"Grüezi mitenand! Ja, gärn.","be":"Grüessech mitenang! Ja, gärn."},"directions":{"de":"Begrüsse alle und sag zu."}},{"prompt":{"zh":"Wo möchted Si sitze?","be":"Wo möchtet Dihr sitze?"},"example":{"zh":"Da am Fänschter, bitte.","be":"Hie am Fänschter, bitte."},"directions":{"de":"Sag, wo du sitzen möchtest."}}]},{"chapter":1,"id":"lake","skill":"invite","turns":[{"prompt":{"zh":"Hoi! Häsch hüt Abig Ziit?","be":"Salü! Hesch hütt am Aabe Zyt?"},"example":{"zh":"Ja, was machemer?","be":"Ja, was mache mer?"},"directions":{"de":"Antworte und frag nach dem Plan."}},{"prompt":{"zh":"Chunsch mit a See?","be":"Chunnsch mit a See?"},"example":{"zh":"Ja, gärn. Wänn träffemer eus?","be":"Ja, gärn. Wänn träffe mer üs?"},"directions":{"de":"Sag zu und frag nach der Zeit."}}]},{"chapter":2,"id":"roll","skill":"shop","turns":[{"prompt":{"zh":"S letschte Gipfeli isch wäg. Wär es Brötli au rächt?","be":"Ds letschte Gipfeli isch wäg. Wär es Brötli ou rächt?"},"example":{"zh":"Ja, es Brötli und en Kafi, bitte.","be":"Ja, es Brötli u es Kafi, bitte."},"directions":{"de":"Bestelle etwas anderes und ein Getränk."}},{"prompt":{"zh":"Zum Mitnäh?","be":"Zum Mitnäh?"},"example":{"zh":"Näi, ich bliib da. Was machts?","be":"Nei, i blybe hie. Was macht’s?"},"directions":{"de":"Sag, ob du bleibst, und frag nach dem Preis."}}]},{"chapter":3,"id":"neighbour","skill":"introduce","turns":[{"prompt":{"zh":"Hoi, ich bi de Noah. Wie häissisch du?","be":"Salü, i bi dr Noah. Wi heissisch du?"},"example":{"zh":"Hoi, ich bi d Sara.","be":"Salü, i bi d Sara."},"directions":{"de":"Stell dich vor."}},{"prompt":{"zh":"Wo wohnsch jetzt?","be":"Wo wohnsch itz?"},"example":{"zh":"Ich wohne z Züri. Und du?","be":"I wohne z Bärn. U du?"},"directions":{"de":"Nenne einen Wohnort und frag zurück."}}]},{"chapter":4,"id":"guests","skill":"shop","turns":[{"prompt":{"zh":"Mir sind jetzt sächs. Wie vil Gipfeli bruuchemer?","be":"Mir si itz sächs. Wi viu Gipfeli bruuche mer?"},"example":{"zh":"Sächs, dänn häts für alli äis.","be":"Sächs, de het’s für aui eis."},"directions":{"de":"Schlage eine Menge vor und erkläre sie."}},{"prompt":{"zh":"Zwei sind scho uf em Tisch. Was bringsch mit?","be":"Zwöi si scho uf em Tisch. Was bringsch mit?"},"example":{"zh":"Dänn bring ich na vier mit.","be":"De bringe i no vier mit."},"directions":{"de":"Passe die Menge an."}}]},{"chapter":5,"id":"parcel","skill":"clarify","turns":[{"prompt":{"zh":"Ich ha füf drüü nüün verstande. Stimmt das?","be":"I ha füf drü nün verstande. Stimmt das?"},"example":{"zh":"Füf drüü, ja. Aber am Schluss e Sächs.","be":"Füf drü, ja. Aber am Schluss e Sächs."},"directions":{"de":"Korrigiere die letzte Ziffer auf sechs."}},{"prompt":{"zh":"Chasch de ganz Code na mal langsam säge?","be":"Chasch dr ganz Code no einisch langsam säge?"},"example":{"zh":"Klar. Füf, drüü, sächs.","be":"Klar. Füf, drü, sächs."},"directions":{"de":"Wiederhole den korrigierten Code."}}]},{"chapter":6,"id":"picnic","skill":"shop","turns":[{"prompt":{"zh":"Was fehlt eus na fürs Picknick?","be":"Was fählt üs no fürs Picknick?"},"example":{"zh":"Es Brot und es Stuck Chäs.","be":"Es Brot u nes Stück Chäs."},"directions":{"de":"Nenne zwei Dinge fürs Picknick."}},{"prompt":{"zh":"Chäs han ich scho. Öppis zum Trinke?","be":"Chäs han i scho. Öppis zum Trinke?"},"example":{"zh":"Guet, dänn nimm ich s Brot und e Fläsche Wasser.","be":"Guet, de nime i ds Brot u ne Fläsche Wasser."},"directions":{"de":"Passe den Einkauf an und ergänze ein Getränk."}}]},{"chapter":7,"id":"park","skill":"invite","turns":[{"prompt":{"zh":"Gömmer morn am Morge in Park?","be":"Göh mer morn am Morge i Park?"},"example":{"zh":"Am Morge chan ich nöd. Wie wär’s am Namittag?","be":"Am Morge chan i nid. Wi wär’s am Namittag?"},"directions":{"de":"Schlage eine andere Tageszeit vor."}},{"prompt":{"zh":"Am drüü bi de Brugg?","be":"Am drü bi dr Brügg?"},"example":{"zh":"Ja, am drüü. Ich bring öppis zum Ässe mit.","be":"Ja, am drü. I bringe öppis zum Ässe mit."},"directions":{"de":"Bestätige die Zeit und sag, was du mitbringst."}}]},{"chapter":8,"id":"bill","skill":"negotiate","runden":2},{"chapter":9,"id":"change","skill":"plan","runden":2},{"chapter":10,"id":"connection","skill":"clarify","runden":2},{"chapter":11,"id":"shift","skill":"negotiate","runden":2},{"chapter":8,"id":"kitchen","skill":"retell","runden":2},{"chapter":9,"id":"walk","skill":"retell","runden":2},{"chapter":10,"id":"phone","skill":"retell","runden":2},{"chapter":11,"id":"homeoffice","skill":"opinion","runden":2},{"chapter":8,"id":"reservation","skill":"clarify","runden":2},{"chapter":9,"id":"guest","skill":"opinion","runden":2},{"chapter":10,"id":"rent","skill":"negotiate","runden":2},{"chapter":11,"id":"team","skill":"plan","runden":2},{"chapter":12,"id":"route","skill":"clarify","runden":2},{"chapter":13,"id":"ride","skill":"negotiate","runden":2},{"chapter":14,"id":"contract","skill":"clarify","runden":2},{"chapter":15,"id":"key","skill":"plan","runden":2},{"chapter":16,"id":"irony","skill":"nuance","runden":2},{"chapter":17,"id":"apology","skill":"nuance","runden":2},{"chapter":18,"id":"board","skill":"negotiate","runden":2},{"chapter":19,"id":"hint","skill":"nuance","runden":2},{"chapter":20,"id":"invite","skill":"nuance","runden":2},{"chapter":21,"id":"speech","skill":"nuance","runden":2},{"chapter":22,"id":"farm","skill":"nuance","runden":2},{"chapter":23,"id":"minutes","skill":"nuance","runden":2}],"Mountains":[{"name":"Uetliberg","title":"Zurich (14152226179).jpg","author":"kuhnmi","url":"https://commons.wikimedia.org/wiki/File:Zurich_(14152226179).jpg","license":"CC BY 2.0","link":"https://creativecommons.org/licenses/by/2.0/","x":0.602,"y":0.425,"ratio":1.3332078313253013,"code":"A1","peak":"Uetliberg","height":871},{"name":"Rigi","title":"Rigi Fischchratten Zugersee.jpg","author":"Arkelin","url":"https://commons.wikimedia.org/wiki/File:Rigi_Fischchratten_Zugersee.jpg","license":"CC BY 4.0","link":"https://creativecommons.org/licenses/by/4.0/","x":0.577,"y":0.259,"ratio":1.4545454545454546,"code":"A2","peak":"Rigi Kulm","height":1797},{"name":"Saentis","title":"Färetmoos.jpg","author":"Plutowiki","url":"https://commons.wikimedia.org/wiki/File:F%C3%A4retmoos.jpg","license":"CC0","link":"https://creativecommons.org/publicdomain/zero/1.0/","x":0.553,"y":0.26,"ratio":0.562,"code":"B1","peak":"Säntis","height":2502},{"name":"Titlis","title":"Titlis from Brunni-Ristis.jpg","author":"Gestumblindi","url":"https://commons.wikimedia.org/wiki/File:Titlis_from_Brunni-Ristis.jpg","license":"CC BY 3.0","link":"https://creativecommons.org/licenses/by/3.0/","x":0.367,"y":0.227,"ratio":0.9959362300718975,"code":"B2","peak":"Titlis","height":3238},{"name":"Jungfrau","title":"Jungfrau (2023-07-27).jpg","author":"Arkelin","url":"https://commons.wikimedia.org/wiki/File:Jungfrau_%282023-07-27%29.jpg","license":"CC BY 4.0","link":"https://creativecommons.org/licenses/by/4.0/","x":0.583,"y":0.279,"ratio":1.4315970234688036,"code":"C1","peak":"Jungfrau","height":4158},{"name":"Peak","title":"Matterhorn sunset 2016 (Unsplash)","author":"Sam Ferrara","url":"https://commons.wikimedia.org/wiki/File:Matterhorn_sunset_2016_(Unsplash).jpg","license":"CC0","link":"https://creativecommons.org/publicdomain/zero/1.0/","x":0.41,"y":0.323,"ratio":1.5,"code":"C2","peak":"Matterhorn","height":4478}],"Photos":[{"title":"Sunset over Matterhorn","author":"Sam Ferrara","url":"https://commons.wikimedia.org/wiki/File:Sunset_over_Matterhorn_(Unsplash).jpg","license":"CC0","link":"https://creativecommons.org/publicdomain/zero/1.0/"},{"title":"Peak of the Matterhorn, seen from Zermatt, Switzerland","author":"Alps, gemeinfrei","url":"https://commons.wikimedia.org/wiki/File:Peak_of_the_Matterhorn,_seen_from_Zermatt,_Switzerland.jpg"},{"title":"Zurich city center","author":"Lovasoa","url":"https://commons.wikimedia.org/wiki/File:Zurich_city_center.jpg","license":"CC0","link":"https://creativecommons.org/publicdomain/zero/1.0/"},{"title":"Pont de l’Untertor, Berne Suisse","author":"Cactus0625","url":"https://commons.wikimedia.org/wiki/File:Pont_de_l%27Untertor%2C_Berne_Suisse.jpg","license":"CC0","link":"https://creativecommons.org/publicdomain/zero/1.0/"},{"title":"Association Coffee, London, UK","author":"Bex Walton","url":"https://commons.wikimedia.org/wiki/File:Association_Coffee,_London,_UK.jpg","license":"CC BY 2.0","link":"https://creativecommons.org/licenses/by/2.0/"}],"Everyday":[{"id":"a1-kurs","level":"A1","topic":"Neu im Kurs","task":"Stell dich vor und frag nach dem Namen deines Gegenübers.","partner":{"zh":"Hoi, ich bi de Jan. Und du?","be":"Salü, i bi dr Jan. U du?"},"reply":{"zh":"Ich bi d Mia. Wie häissisch mit Nachname?","be":"I bi d Mia. Wi heissisch mit Nachname?"},"cards":[{"id":"w-a1-kurs-01","de":"ich","zh":"ich","be":"i","example":{"zh":"Ich bi nöi da.","be":"I bi nöi hie.","de":"Ich bin neu hier."}},{"id":"w-a1-kurs-02","de":"neu","zh":"nöi","be":"nöi","example":{"zh":"Ich bi nöi da.","be":"I bi nöi hie.","de":"Ich bin neu hier."}},{"id":"w-a1-kurs-03","de":"du","zh":"du","be":"du","example":{"zh":"Bisch du au im Kurs?","be":"Bisch du ou im Kurs?","de":"Bist du auch im Kurs?"}},{"id":"w-a1-kurs-04","de":"auch","zh":"au","be":"ou","example":{"zh":"Bisch du au im Kurs?","be":"Bisch du ou im Kurs?","de":"Bist du auch im Kurs?"}},{"id":"w-a1-kurs-05","de":"der Vorname","zh":"de Vorname","be":"dr Vorname","example":{"zh":"Min Vorname isch churz.","be":"Mi Vorname isch churz.","de":"Mein Vorname ist kurz."}},{"id":"w-a1-kurs-06","de":"kurz","zh":"churz","be":"churz","example":{"zh":"Min Vorname isch churz.","be":"Mi Vorname isch churz.","de":"Mein Vorname ist kurz."}},{"id":"w-a1-kurs-07","de":"der Nachname","zh":"de Nachname","be":"dr Nachname","example":{"zh":"Chasch din Nachname buechstabiere?","be":"Chasch di Nachname buechstabiere?","de":"Kannst du deinen Nachnamen buchstabieren?"}},{"id":"w-a1-kurs-08","de":"buchstabieren","zh":"buechstabiere","be":"buechstabiere","example":{"zh":"Chasch din Nachname buechstabiere?","be":"Chasch di Nachname buechstabiere?","de":"Kannst du deinen Nachnamen buchstabieren?"}},{"id":"w-a1-kurs-09","de":"wir","zh":"mir","be":"mir","example":{"zh":"Mir sitzed zäme.","be":"Mir sitze zäme.","de":"Wir sitzen zusammen."}},{"id":"w-a1-kurs-10","de":"zusammen","zh":"zäme","be":"zäme","example":{"zh":"Mir sitzed zäme.","be":"Mir sitze zäme.","de":"Wir sitzen zusammen."}}]},{"id":"a1-wohnen","level":"A1","topic":"Wo wohnst du?","task":"Sag, wo du wohnst, und frag nach dem Wohnort der anderen Person.","partner":{"zh":"Wohnsch du au i de Stadt?","be":"Wohnsch du ou i dr Stadt?"},"reply":{"zh":"Näi, ich wohne im Dorf. Und du?","be":"Nei, i wohne im Dorf. U du?"},"cards":[{"id":"w-a1-wohnen-01","de":"wohnen","zh":"wohne","be":"wohne","example":{"zh":"Ich wohne i de Stadt.","be":"I wohne i dr Stadt.","de":"Ich wohne in der Stadt."}},{"id":"w-a1-wohnen-02","de":"die Stadt","zh":"d Stadt","be":"d Stadt","example":{"zh":"Ich wohne i de Stadt.","be":"I wohne i dr Stadt.","de":"Ich wohne in der Stadt."}},{"id":"w-a1-wohnen-03","de":"das Dorf","zh":"s Dorf","be":"ds Dorf","example":{"zh":"Üses Dorf isch chlii.","be":"Üses Dorf isch chly.","de":"Unser Dorf ist klein."}},{"id":"w-a1-wohnen-04","de":"klein","zh":"chlii","be":"chly","example":{"zh":"Üses Dorf isch chlii.","be":"Üses Dorf isch chly.","de":"Unser Dorf ist klein."}},{"id":"w-a1-wohnen-05","de":"die Schweiz","zh":"d Schwiiz","be":"d Schwyz","example":{"zh":"Ich wohne sit Mai i de Schwiiz.","be":"I wohne sit Mai i dr Schwyz.","de":"Ich wohne seit Mai in der Schweiz."}},{"id":"w-a1-wohnen-06","de":"seit","zh":"sit","be":"sit","example":{"zh":"Ich wohne sit Mai i de Schwiiz.","be":"I wohne sit Mai i dr Schwyz.","de":"Ich wohne seit Mai in der Schweiz."}},{"id":"w-a1-wohnen-07","de":"die Adresse","zh":"d Adräss","be":"d Adräss","example":{"zh":"Isch die Adräss na richtig?","be":"Isch die Adräss no richtig?","de":"Ist diese Adresse noch richtig?"}},{"id":"w-a1-wohnen-08","de":"richtig","zh":"richtig","be":"richtig","example":{"zh":"Isch die Adräss na richtig?","be":"Isch die Adräss no richtig?","de":"Ist diese Adresse noch richtig?"}},{"id":"w-a1-wohnen-09","de":"die Hausnummer","zh":"d Huusnummere","be":"d Huusnummere","example":{"zh":"Wo staat d Huusnummere?","be":"Wo steit d Huusnummere?","de":"Wo steht die Hausnummer?"}},{"id":"w-a1-wohnen-10","de":"wo","zh":"wo","be":"wo","example":{"zh":"Wo staat d Huusnummere?","be":"Wo steit d Huusnummere?","de":"Wo steht die Hausnummer?"}}]},{"id":"a1-familie","level":"A1","topic":"Das Familienfoto","task":"Stell dir ein Familienfoto vor und sag, wer die beiden Personen sind.","partner":{"zh":"Wär isch das da uf em Foti?","be":"Wär isch das hie uf em Foti?"},"reply":{"zh":"Das sind mini Eltere. Links isch min Vatter.","be":"Das si mini Eutere. Linggs isch mi Vatter."},"cards":[{"id":"w-a1-familie-01","de":"die Familie","zh":"d Familie","be":"d Familie","example":{"zh":"Da isch es Foti vo minere Familie.","be":"Hie isch es Foti vo mire Familie.","de":"Hier ist ein Foto von meiner Familie."}},{"id":"w-a1-familie-02","de":"das Foto","zh":"s Foti","be":"ds Foti","example":{"zh":"Da isch es Foti vo minere Familie.","be":"Hie isch es Foti vo mire Familie.","de":"Hier ist ein Foto von meiner Familie."}},{"id":"w-a1-familie-03","de":"die Eltern","zh":"d Eltere","be":"d Eutere","example":{"zh":"Mini Eltere sind beidi da.","be":"Mini Eutere si beidi hie.","de":"Meine Eltern sind beide hier."}},{"id":"w-a1-familie-04","de":"beide","zh":"beidi","be":"beidi","example":{"zh":"Mini Eltere sind beidi da.","be":"Mini Eutere si beidi hie.","de":"Meine Eltern sind beide hier."}},{"id":"w-a1-familie-05","de":"der Sohn","zh":"de Sohn","be":"dr Sohn","example":{"zh":"Das isch min Sohn. Er häisst Noa.","be":"Das isch mi Sohn. Är heisst Noa.","de":"Das ist mein Sohn. Er heisst Noa."}},{"id":"w-a1-familie-06","de":"er","zh":"er","be":"är","example":{"zh":"Das isch min Sohn. Er häisst Noa.","be":"Das isch mi Sohn. Är heisst Noa.","de":"Das ist mein Sohn. Er heisst Noa."}},{"id":"w-a1-familie-07","de":"die Tochter","zh":"d Tochter","be":"d Tochter","example":{"zh":"Mini Tochter? Si isch hüt vieri worde.","be":"Mini Tochter? Si isch hütt vieri worde.","de":"Meine Tochter? Sie ist heute vier geworden."}},{"id":"w-a1-familie-08","de":"sie (Einzahl)","zh":"si","be":"si","example":{"zh":"Mini Tochter? Si isch hüt vieri worde.","be":"Mini Tochter? Si isch hütt vieri worde.","de":"Meine Tochter? Sie ist heute vier geworden."}},{"id":"w-a1-familie-09","de":"die Grossmutter","zh":"s Grosi","be":"ds Grosi","example":{"zh":"S Grosi und de Grosspapi winked.","be":"Ds Grosi u dr Grossätti winke.","de":"Die Grossmutter und der Grossvater winken."}},{"id":"w-a1-familie-10","de":"der Grossvater","zh":"de Grosspapi","be":"dr Grossätti","example":{"zh":"S Grosi und de Grosspapi winked.","be":"Ds Grosi u dr Grossätti winke.","de":"Die Grossmutter und der Grossvater winken."}}]},{"id":"a1-freizeit","level":"A1","topic":"Was machst du gern?","task":"Nenne zwei Dinge, die du gern machst.","partner":{"zh":"Was machsch i dinere Freiziit?","be":"Was machsch i dire Fryzyt?"},"reply":{"zh":"Ich tanze gärn und gang gärn go schwümme.","be":"I tanze gärn u ga gärn ga schwümme."},"cards":[{"id":"w-a1-freizeit-01","de":"gern","zh":"gärn","be":"gärn","example":{"zh":"Mir läsed gärn im Zug.","be":"Mir läse gärn im Zug.","de":"Wir lesen gern im Zug."}},{"id":"w-a1-freizeit-02","de":"lesen","zh":"läse","be":"läse","example":{"zh":"Mir läsed gärn im Zug.","be":"Mir läse gärn im Zug.","de":"Wir lesen gern im Zug."}},{"id":"w-a1-freizeit-03","de":"oft","zh":"oft","be":"oft","example":{"zh":"Mir gönd oft go schwümme.","be":"Mir gö oft ga schwümme.","de":"Wir gehen oft schwimmen."}},{"id":"w-a1-freizeit-04","de":"schwimmen","zh":"schwümme","be":"schwümme","example":{"zh":"Mir gönd oft go schwümme.","be":"Mir gö oft ga schwümme.","de":"Wir gehen oft schwimmen."}},{"id":"w-a1-freizeit-05","de":"die Musik","zh":"d Musig","be":"d Musig","example":{"zh":"Ich lose am Abig Musig.","be":"I lose am Aabe Musig.","de":"Ich höre am Abend Musik."}},{"id":"w-a1-freizeit-06","de":"hören","zh":"lose","be":"lose","example":{"zh":"Ich lose am Abig Musig.","be":"I lose am Aabe Musig.","de":"Ich höre am Abend Musik."}},{"id":"w-a1-freizeit-07","de":"singen","zh":"singe","be":"singe","example":{"zh":"Singemer na es Lied?","be":"Singe mer no es Lied?","de":"Singen wir noch ein Lied?"}},{"id":"w-a1-freizeit-08","de":"das Lied","zh":"s Lied","be":"ds Lied","example":{"zh":"Singemer na es Lied?","be":"Singe mer no es Lied?","de":"Singen wir noch ein Lied?"}},{"id":"w-a1-freizeit-09","de":"tanzen","zh":"tanze","be":"tanze","example":{"zh":"Ich tanze gärn mit dir.","be":"I tanze gärn mit dir.","de":"Ich tanze gern mit dir."}},{"id":"w-a1-freizeit-10","de":"mit dir","zh":"mit dir","be":"mit dir","example":{"zh":"Ich tanze gärn mit dir.","be":"I tanze gärn mit dir.","de":"Ich tanze gern mit dir."}}]},{"id":"a1-woche","level":"A1","topic":"Die Wochentage","task":"Schlag einen freien Tag für ein Treffen vor.","partner":{"zh":"Häsch am Mäntig Ziit?","be":"Hesch am Mäntig Zyt?"},"reply":{"zh":"Am Mäntig nöd. Wie wärs am Ziischtig?","be":"Am Mäntig nid. Wi wärs am Zyschtig?"},"cards":[{"id":"w-a1-woche-01","de":"der Montag","zh":"de Mäntig","be":"dr Mäntig","example":{"zh":"Am Mäntig oder am Ziischtig?","be":"Am Mäntig oder am Zyschtig?","de":"Am Montag oder am Dienstag?"}},{"id":"w-a1-woche-02","de":"der Dienstag","zh":"de Ziischtig","be":"dr Zyschtig","example":{"zh":"Am Mäntig oder am Ziischtig?","be":"Am Mäntig oder am Zyschtig?","de":"Am Montag oder am Dienstag?"}},{"id":"w-a1-woche-03","de":"der Mittwoch","zh":"de Mittwuch","be":"dr Mittwuch","example":{"zh":"Am Mittwuch han ich frei.","be":"Am Mittwuch han i frei.","de":"Am Mittwoch habe ich frei."}},{"id":"w-a1-woche-04","de":"frei haben","zh":"frei haa","be":"frei ha","example":{"zh":"Am Mittwuch han ich frei.","be":"Am Mittwuch han i frei.","de":"Am Mittwoch habe ich frei."}},{"id":"w-a1-woche-05","de":"der Donnerstag","zh":"de Dunschtig","be":"dr Donschtig","example":{"zh":"Am Dunschtig und am Friitig schaff ich.","be":"Am Donschtig u am Frytig schaff i.","de":"Am Donnerstag und am Freitag arbeite ich."}},{"id":"w-a1-woche-06","de":"der Freitag","zh":"de Friitig","be":"dr Frytig","example":{"zh":"Am Dunschtig und am Friitig schaff ich.","be":"Am Donschtig u am Frytig schaff i.","de":"Am Donnerstag und am Freitag arbeite ich."}},{"id":"w-a1-woche-07","de":"der Samstag","zh":"de Samschtig","be":"dr Samschtig","example":{"zh":"Mir bliibed vom Samschtig bis am Sunntig.","be":"Mir blybe vom Samschtig bis am Sunntig.","de":"Wir bleiben von Samstag bis Sonntag."}},{"id":"w-a1-woche-08","de":"der Sonntag","zh":"de Sunntig","be":"dr Sunntig","example":{"zh":"Mir bliibed vom Samschtig bis am Sunntig.","be":"Mir blybe vom Samschtig bis am Sunntig.","de":"Wir bleiben von Samstag bis Sonntag."}},{"id":"w-a1-woche-09","de":"das Wochenende","zh":"s Wuchenänd","be":"ds Wuchenänd","example":{"zh":"Wänn chunsch am Wuchenänd?","be":"Wänn chunnsch am Wuchenänd?","de":"Wann kommst du am Wochenende?"}},{"id":"w-a1-woche-10","de":"wann","zh":"wänn","be":"wänn","example":{"zh":"Wänn chunsch am Wuchenänd?","be":"Wänn chunnsch am Wuchenänd?","de":"Wann kommst du am Wochenende?"}}]},{"id":"a1-elf","level":"A1","topic":"Zahlen bis neunzehn","task":"Nenne zwei benachbarte Sitzplätze.","partner":{"zh":"Weli Plätz hämmer?","be":"Weli Plätz hei mer?"},"reply":{"zh":"Mir händ Platz vierzää und föfzää.","be":"Mir hei Platz vierzäh u füfzäh."},"cards":[{"id":"w-a1-elf-01","de":"null","zh":"null","be":"null","example":{"zh":"Si händ elf zu null gwunne.","be":"Si hei euf zu null gwunne.","de":"Sie haben elf zu null gewonnen."}},{"id":"w-a1-elf-02","de":"elf","zh":"elf","be":"euf","example":{"zh":"Si händ elf zu null gwunne.","be":"Si hei euf zu null gwunne.","de":"Sie haben elf zu null gewonnen."}},{"id":"w-a1-elf-03","de":"zwölf","zh":"zwölf","be":"zwöuf","example":{"zh":"Sind mir zwölf oder drizää Lüüt?","be":"Si mir zwöuf oder drizäh Lüt?","de":"Sind wir zwölf oder dreizehn Leute?"}},{"id":"w-a1-elf-04","de":"dreizehn","zh":"drizää","be":"drizäh","example":{"zh":"Sind mir zwölf oder drizää Lüüt?","be":"Si mir zwöuf oder drizäh Lüt?","de":"Sind wir zwölf oder dreizehn Leute?"}},{"id":"w-a1-elf-05","de":"vierzehn","zh":"vierzää","be":"vierzäh","example":{"zh":"Isch das Platz vierzää oder föfzää?","be":"Isch das Platz vierzäh oder füfzäh?","de":"Ist das Platz vierzehn oder fünfzehn?"}},{"id":"w-a1-elf-06","de":"fünfzehn","zh":"föfzää","be":"füfzäh","example":{"zh":"Isch das Platz vierzää oder föfzää?","be":"Isch das Platz vierzäh oder füfzäh?","de":"Ist das Platz vierzehn oder fünfzehn?"}},{"id":"w-a1-elf-07","de":"sechzehn","zh":"sächzää","be":"sächzäh","example":{"zh":"Ich bi sächzää und du bisch sibzää.","be":"I bi sächzäh u du bisch sibzäh.","de":"Ich bin sechzehn und du bist siebzehn."}},{"id":"w-a1-elf-08","de":"siebzehn","zh":"sibzää","be":"sibzäh","example":{"zh":"Ich bi sächzää und du bisch sibzää.","be":"I bi sächzäh u du bisch sibzäh.","de":"Ich bin sechzehn und du bist siebzehn."}},{"id":"w-a1-elf-09","de":"achtzehn","zh":"achzää","be":"achzäh","example":{"zh":"D Zimmer achzää und nünzää sind obe.","be":"D Zimmer achzäh u nünzäh si obe.","de":"Die Zimmer achtzehn und neunzehn sind oben."}},{"id":"w-a1-elf-10","de":"neunzehn","zh":"nünzää","be":"nünzäh","example":{"zh":"D Zimmer achzää und nünzää sind obe.","be":"D Zimmer achzäh u nünzäh si obe.","de":"Die Zimmer achtzehn und neunzehn sind oben."}}]},{"id":"a1-franken","level":"A1","topic":"Franken und Rappen","task":"Nenne einen Preis in Franken und Rappen.","partner":{"zh":"Was choscht d Poschtcharte?","be":"Was choschtet d Poschtcharte?"},"reply":{"zh":"En Franke und föfzg Rappe.","be":"E Franke u füfzg Rappe."},"cards":[{"id":"w-a1-franken-01","de":"der Franken","zh":"de Franke","be":"dr Franke","example":{"zh":"En Franke hät hundert Rappe.","be":"E Franke het hundert Rappe.","de":"Ein Franken hat hundert Rappen."}},{"id":"w-a1-franken-02","de":"der Rappen","zh":"de Rappe","be":"dr Rappe","example":{"zh":"En Franke hät hundert Rappe.","be":"E Franke het hundert Rappe.","de":"Ein Franken hat hundert Rappen."}},{"id":"w-a1-franken-03","de":"dreissig","zh":"driissg","be":"drissg","example":{"zh":"Das choscht driissg bis vierzg Franke.","be":"Das choschtet drissg bis vierzg Franke.","de":"Das kostet dreissig bis vierzig Franken."}},{"id":"w-a1-franken-04","de":"vierzig","zh":"vierzg","be":"vierzg","example":{"zh":"Das choscht driissg bis vierzg Franke.","be":"Das choschtet drissg bis vierzg Franke.","de":"Das kostet dreissig bis vierzig Franken."}},{"id":"w-a1-franken-05","de":"fünfzig","zh":"föfzg","be":"füfzg","example":{"zh":"Ich ha föfzg Franke und bruuche sächzg.","be":"I ha füfzg Franke u bruuche sächzg.","de":"Ich habe fünfzig Franken und brauche sechzig."}},{"id":"w-a1-franken-06","de":"sechzig","zh":"sächzg","be":"sächzg","example":{"zh":"Ich ha föfzg Franke und bruuche sächzg.","be":"I ha füfzg Franke u bruuche sächzg.","de":"Ich habe fünfzig Franken und brauche sechzig."}},{"id":"w-a1-franken-07","de":"siebzig","zh":"sibezg","be":"sibezg","example":{"zh":"Ich ha sibezg Rappe, du achtzg.","be":"I ha sibezg Rappe, du achtzg.","de":"Ich habe siebzig Rappen, du achtzig."}},{"id":"w-a1-franken-08","de":"achtzig","zh":"achtzg","be":"achtzg","example":{"zh":"Ich ha sibezg Rappe, du achtzg.","be":"I ha sibezg Rappe, du achtzg.","de":"Ich habe siebzig Rappen, du achtzig."}},{"id":"w-a1-franken-09","de":"neunzig","zh":"nüünzg","be":"nünzg","example":{"zh":"Choscht dä Stuel nüünzg Franke?","be":"Choschtet dä Stueu nünzg Franke?","de":"Kostet dieser Stuhl neunzig Franken?"}},{"id":"w-a1-franken-10","de":"kosten","zh":"choschte","be":"choschte","example":{"zh":"Choscht dä Stuel nüünzg Franke?","be":"Choschtet dä Stueu nünzg Franke?","de":"Kostet dieser Stuhl neunzig Franken?"}}]},{"id":"a1-uhr","level":"A1","topic":"Wie spät ist es?","task":"Sag die Uhrzeit und wie viel Zeit noch bleibt.","partner":{"zh":"Wie spaat isch es?","be":"Was isch für Zyt?"},"reply":{"zh":"S isch föif vor achti. Mir händ na föif Minute.","be":"S isch füf vor achti. Mir hei no füf Minute."},"cards":[{"id":"w-a1-uhr-01","de":"die Uhr","zh":"d Uhr","be":"d Uhr","example":{"zh":"Mini Uhr isch staa blibe.","be":"Mini Uhr isch stah blibe.","de":"Meine Uhr ist stehen geblieben."}},{"id":"w-a1-uhr-02","de":"stehen bleiben","zh":"staa bliibe","be":"stah blybe","example":{"zh":"Mini Uhr isch staa blibe.","be":"Mini Uhr isch stah blibe.","de":"Meine Uhr ist stehen geblieben."}},{"id":"w-a1-uhr-03","de":"die Stunde","zh":"d Stund","be":"d Stung","example":{"zh":"E Stund hät sächzg Minute.","be":"E Stung het sächzg Minute.","de":"Eine Stunde hat sechzig Minuten."}},{"id":"w-a1-uhr-04","de":"die Minute","zh":"d Minute","be":"d Minute","example":{"zh":"E Stund hät sächzg Minute.","be":"E Stung het sächzg Minute.","de":"Eine Stunde hat sechzig Minuten."}},{"id":"w-a1-uhr-05","de":"um sieben Uhr","zh":"am sibni","be":"am sibni","example":{"zh":"Ich gang am Morge am sibni use.","be":"I ga am Morge am sibni use.","de":"Ich gehe morgens um sieben Uhr raus."}},{"id":"w-a1-uhr-06","de":"morgens","zh":"am Morge","be":"am Morge","example":{"zh":"Ich gang am Morge am sibni use.","be":"I ga am Morge am sibni use.","de":"Ich gehe morgens um sieben Uhr raus."}},{"id":"w-a1-uhr-07","de":"Viertel vor acht","zh":"Viertel vor achti","be":"Viertu vor achti","example":{"zh":"Isch es scho Viertel vor achti?","be":"Isch es scho Viertu vor achti?","de":"Ist es schon Viertel vor acht?"}},{"id":"w-a1-uhr-08","de":"schon","zh":"scho","be":"scho","example":{"zh":"Isch es scho Viertel vor achti?","be":"Isch es scho Viertu vor achti?","de":"Ist es schon Viertel vor acht?"}},{"id":"w-a1-uhr-09","de":"pünktlich","zh":"pünktlich","be":"pünktlech","example":{"zh":"S Ässe isch pünktlich am zwölfi parat.","be":"Ds Ässe isch pünktlech am zwöufi parat.","de":"Das Essen ist pünktlich um zwölf Uhr fertig."}},{"id":"w-a1-uhr-10","de":"um zwölf Uhr","zh":"am zwölfi","be":"am zwöufi","example":{"zh":"S Ässe isch pünktlich am zwölfi parat.","be":"Ds Ässe isch pünktlech am zwöufi parat.","de":"Das Essen ist pünktlich um zwölf Uhr fertig."}}]},{"id":"a1-januar","level":"A1","topic":"Januar bis Juni","task":"Sag, in welchem Monat du Geburtstag hast.","partner":{"zh":"Häsch du im März Geburtstag?","be":"Hesch du im März Geburtstag?"},"reply":{"zh":"Näi, ich ha im Juni Geburtstag. Und du?","be":"Nei, i ha im Juni Geburtstag. U du?"},"cards":[{"id":"w-a1-januar-01","de":"der Januar","zh":"de Januar","be":"dr Jänner","example":{"zh":"Ich ha de Winter gärn, vor allem de Januar.","be":"I ha dr Winter gärn, vor auem dr Jänner.","de":"Ich mag den Winter, vor allem den Januar."}},{"id":"w-a1-januar-02","de":"der Winter","zh":"de Winter","be":"dr Winter","example":{"zh":"Ich ha de Winter gärn, vor allem de Januar.","be":"I ha dr Winter gärn, vor auem dr Jänner.","de":"Ich mag den Winter, vor allem den Januar."}},{"id":"w-a1-januar-03","de":"der Februar","zh":"de Februar","be":"dr Februar","example":{"zh":"De Februar isch en churze Monet.","be":"Dr Februar isch e churze Monet.","de":"Der Februar ist ein kurzer Monat."}},{"id":"w-a1-januar-04","de":"der Monat","zh":"de Monet","be":"dr Monet","example":{"zh":"De Februar isch en churze Monet.","be":"Dr Februar isch e churze Monet.","de":"Der Februar ist ein kurzer Monat."}},{"id":"w-a1-januar-05","de":"der März","zh":"de März","be":"dr März","example":{"zh":"Im März fangt de Früelig aa.","be":"Im März faht dr Früehlig a.","de":"Im März beginnt der Frühling."}},{"id":"w-a1-januar-06","de":"der Frühling","zh":"de Früelig","be":"dr Früehlig","example":{"zh":"Im März fangt de Früelig aa.","be":"Im März faht dr Früehlig a.","de":"Im März beginnt der Frühling."}},{"id":"w-a1-januar-07","de":"der April","zh":"de April","be":"dr Apriu","example":{"zh":"Chunsch im April oder im Mai?","be":"Chunnsch im Apriu oder im Mai?","de":"Kommst du im April oder im Mai?"}},{"id":"w-a1-januar-08","de":"der Mai","zh":"de Mai","be":"dr Mai","example":{"zh":"Chunsch im April oder im Mai?","be":"Chunnsch im Apriu oder im Mai?","de":"Kommst du im April oder im Mai?"}},{"id":"w-a1-januar-09","de":"der Juni","zh":"de Juni","be":"dr Juni","example":{"zh":"Min Geburtstag isch im Juni.","be":"Mi Geburtstag isch im Juni.","de":"Mein Geburtstag ist im Juni."}},{"id":"w-a1-januar-10","de":"der Geburtstag","zh":"de Geburtstag","be":"dr Geburtstag","example":{"zh":"Min Geburtstag isch im Juni.","be":"Mi Geburtstag isch im Juni.","de":"Mein Geburtstag ist im Juni."}}]},{"id":"a1-juli","level":"A1","topic":"Juli bis Dezember","task":"Sag, wann du Ferien hast.","partner":{"zh":"Häsch im Summer Ferie?","be":"Hesch im Summer Ferie?"},"reply":{"zh":"Ja, im Juli. Und dänn na im Oktober.","be":"Ja, im Juli. U de no im Oktober."},"cards":[{"id":"w-a1-juli-01","de":"der Juli","zh":"de Juli","be":"dr Juli","example":{"zh":"Dä Summer hämmer im Juli Ferie.","be":"Dä Summer hei mer im Juli Ferie.","de":"Diesen Sommer haben wir im Juli Ferien."}},{"id":"w-a1-juli-02","de":"der Sommer","zh":"de Summer","be":"dr Summer","example":{"zh":"Dä Summer hämmer im Juli Ferie.","be":"Dä Summer hei mer im Juli Ferie.","de":"Diesen Sommer haben wir im Juli Ferien."}},{"id":"w-a1-juli-03","de":"der August","zh":"de Auguscht","be":"dr Ouguscht","example":{"zh":"De erscht Tag vom Auguscht isch en Fiirtig.","be":"Dr erscht Tag vom Ouguscht isch e Fyrtig.","de":"Der erste Tag im August ist ein Feiertag."}},{"id":"w-a1-juli-04","de":"der erste Tag","zh":"de erscht Tag","be":"dr erscht Tag","example":{"zh":"De erscht Tag vom Auguscht isch en Fiirtig.","be":"Dr erscht Tag vom Ouguscht isch e Fyrtig.","de":"Der erste Tag im August ist ein Feiertag."}},{"id":"w-a1-juli-05","de":"der September","zh":"de Septämber","be":"dr Septämber","example":{"zh":"Im Septämber fangt de Herbscht aa.","be":"Im Septämber faht dr Herbscht a.","de":"Im September beginnt der Herbst."}},{"id":"w-a1-juli-06","de":"der Herbst","zh":"de Herbscht","be":"dr Herbscht","example":{"zh":"Im Septämber fangt de Herbscht aa.","be":"Im Septämber faht dr Herbscht a.","de":"Im September beginnt der Herbst."}},{"id":"w-a1-juli-07","de":"der Oktober","zh":"de Oktober","be":"dr Oktober","example":{"zh":"Ich bi vo Oktober bis Novämber da.","be":"I bi vo Oktober bis Novämber hie.","de":"Ich bin von Oktober bis November hier."}},{"id":"w-a1-juli-08","de":"der November","zh":"de Novämber","be":"dr Novämber","example":{"zh":"Ich bi vo Oktober bis Novämber da.","be":"I bi vo Oktober bis Novämber hie.","de":"Ich bin von Oktober bis November hier."}},{"id":"w-a1-juli-09","de":"der Dezember","zh":"de Dezämber","be":"dr Dezämber","example":{"zh":"Im Dezämber isch s Jaar fascht verbii.","be":"Im Dezämber isch ds Jahr fasch verby.","de":"Im Dezember ist das Jahr fast vorbei."}},{"id":"w-a1-juli-10","de":"das Jahr","zh":"s Jaar","be":"ds Jahr","example":{"zh":"Im Dezämber isch s Jaar fascht verbii.","be":"Im Dezämber isch ds Jahr fasch verby.","de":"Im Dezember ist das Jahr fast vorbei."}}]},{"id":"a1-termin","level":"A1","topic":"Einen Termin finden","task":"Bitte um einen Termin nach dem Mittagessen.","partner":{"zh":"Gaats am Mäntig am Vormittag?","be":"Geits am Mäntig am Vormittag?"},"reply":{"zh":"Am Namittag wär besser. Gaats am zwäi?","be":"Am Namittag wär besser. Geits am zwöi?"},"cards":[{"id":"w-a1-termin-01","de":"der Termin","zh":"de Termin","be":"dr Termin","example":{"zh":"Ich ha am Vormittag en Termin.","be":"I ha am Vormittag e Termin.","de":"Ich habe am Vormittag einen Termin."}},{"id":"w-a1-termin-02","de":"der Vormittag","zh":"de Vormittag","be":"dr Vormittag","example":{"zh":"Ich ha am Vormittag en Termin.","be":"I ha am Vormittag e Termin.","de":"Ich habe am Vormittag einen Termin."}},{"id":"w-a1-termin-03","de":"der Nachmittag","zh":"de Namittag","be":"dr Namittag","example":{"zh":"Moorn am Namittag passts mer besser.","be":"Morn am Namittag passts mer besser.","de":"Morgen Nachmittag passt es mir besser."}},{"id":"w-a1-termin-04","de":"besser","zh":"besser","be":"besser","example":{"zh":"Moorn am Namittag passts mer besser.","be":"Morn am Namittag passts mer besser.","de":"Morgen Nachmittag passt es mir besser."}},{"id":"w-a1-termin-05","de":"das Datum","zh":"s Datum","be":"ds Datum","example":{"zh":"Chasch mer s Datum ufschriibe?","be":"Chasch mer ds Datum ufschrybe?","de":"Kannst du mir das Datum aufschreiben?"}},{"id":"w-a1-termin-06","de":"aufschreiben","zh":"ufschriibe","be":"ufschrybe","example":{"zh":"Chasch mer s Datum ufschriibe?","be":"Chasch mer ds Datum ufschrybe?","de":"Kannst du mir das Datum aufschreiben?"}},{"id":"w-a1-termin-07","de":"der Kalender","zh":"de Kaländer","be":"dr Kaländer","example":{"zh":"Ich muess im Kaländer naaluege.","be":"I muess im Kaländer nacheluege.","de":"Ich muss im Kalender nachschauen."}},{"id":"w-a1-termin-08","de":"nachschauen","zh":"naaluege","be":"nacheluege","example":{"zh":"Ich muess im Kaländer naaluege.","be":"I muess im Kaländer nacheluege.","de":"Ich muss im Kalender nachschauen."}},{"id":"w-a1-termin-09","de":"übermorgen","zh":"übermoorn","be":"übermorn","example":{"zh":"Würd der übermoorn passe?","be":"Würd der übermorn passe?","de":"Würde dir übermorgen passen?"}},{"id":"w-a1-termin-10","de":"passen","zh":"passe","be":"passe","example":{"zh":"Würd der übermoorn passe?","be":"Würd der übermorn passe?","de":"Würde dir übermorgen passen?"}}]},{"id":"a1-vom-bett","level":"A1","topic":"Vom Wecker bis ins Bett","task":"Erzähl, wann du aufstehst und wann du schlafen gehst.","partner":{"zh":"Wänn staasch du uf?","be":"Wänn steisch du uf?"},"reply":{"zh":"Am sächsi. Ich gang am zääni is Bett.","be":"Am sächsi. I ga am zäni is Bett."},"cards":[{"id":"w-a1-vom-bett-01","de":"der Wecker","zh":"de Wecker","be":"dr Wecker","example":{"zh":"De Wecker lüütet am sächsi.","be":"Dr Wecker lütet am sächsi.","de":"Der Wecker klingelt um sechs."}},{"id":"w-a1-vom-bett-02","de":"klingeln","zh":"lüüte","be":"lüte","example":{"zh":"De Wecker lüütet am sächsi.","be":"Dr Wecker lütet am sächsi.","de":"Der Wecker klingelt um sechs."}},{"id":"w-a1-vom-bett-03","de":"früh","zh":"früeh","be":"früeh","example":{"zh":"Ich muess moorn früeh ufstaa.","be":"I muess morn früeh ufstah.","de":"Ich muss morgen früh aufstehen."}},{"id":"w-a1-vom-bett-04","de":"aufstehen","zh":"ufstaa","be":"ufstah","example":{"zh":"Ich muess moorn früeh ufstaa.","be":"I muess morn früeh ufstah.","de":"Ich muss morgen früh aufstehen."}},{"id":"w-a1-vom-bett-05","de":"duschen","zh":"dusche","be":"dusche","example":{"zh":"Wotsch zersch go dusche?","be":"Wosch zersch ga dusche?","de":"Willst du zuerst duschen gehen?"}},{"id":"w-a1-vom-bett-06","de":"zuerst","zh":"zersch","be":"zersch","example":{"zh":"Wotsch zersch go dusche?","be":"Wosch zersch ga dusche?","de":"Willst du zuerst duschen gehen?"}},{"id":"w-a1-vom-bett-07","de":"der Abend","zh":"de Abig","be":"dr Aabe","example":{"zh":"Am Abig bin ich müed.","be":"Am Aabe bin i müed.","de":"Am Abend bin ich müde."}},{"id":"w-a1-vom-bett-08","de":"müde","zh":"müed","be":"müed","example":{"zh":"Am Abig bin ich müed.","be":"Am Aabe bin i müed.","de":"Am Abend bin ich müde."}},{"id":"w-a1-vom-bett-09","de":"das Bett","zh":"s Bett","be":"ds Bett","example":{"zh":"Im nöie Bett schlaaf ich guet.","be":"Im nöie Bett schlaf i guet.","de":"Im neuen Bett schlafe ich gut."}},{"id":"w-a1-vom-bett-10","de":"schlafen","zh":"schlaafe","be":"schlafe","example":{"zh":"Im nöie Bett schlaaf ich guet.","be":"Im nöie Bett schlaf i guet.","de":"Im neuen Bett schlafe ich gut."}}]},{"id":"a1-laeden","level":"A1","topic":"Im Quartier einkaufen","task":"Erkläre, wo du Brot kaufst und wann der Laden zu ist.","partner":{"zh":"Wo chaufsch dis Brot?","be":"Wo choufsch dis Brot?"},"reply":{"zh":"I de Bäckerei. Si macht am sächsi zue.","be":"I dr Bäckerei. Si macht am sächsi zue."},"cards":[{"id":"w-a1-laeden-01","de":"die Bäckerei","zh":"d Bäckerei","be":"d Bäckerei","example":{"zh":"Ich chaufe s Brot i de Bäckerei.","be":"I choufe ds Brot i dr Bäckerei.","de":"Ich kaufe das Brot in der Bäckerei."}},{"id":"w-a1-laeden-02","de":"kaufen","zh":"chaufe","be":"choufe","example":{"zh":"Ich chaufe s Brot i de Bäckerei.","be":"I choufe ds Brot i dr Bäckerei.","de":"Ich kaufe das Brot in der Bäckerei."}},{"id":"w-a1-laeden-03","de":"die Metzgerei","zh":"d Metzgerei","be":"d Metzgerei","example":{"zh":"Die Wurscht isch us de Metzgerei.","be":"Die Wurscht isch us dr Metzgerei.","de":"Diese Wurst ist aus der Metzgerei."}},{"id":"w-a1-laeden-04","de":"die Wurst","zh":"d Wurscht","be":"d Wurscht","example":{"zh":"Die Wurscht isch us de Metzgerei.","be":"Die Wurscht isch us dr Metzgerei.","de":"Diese Wurst ist aus der Metzgerei."}},{"id":"w-a1-laeden-05","de":"der Kiosk","zh":"de Kiosk","be":"dr Kiosk","example":{"zh":"Am Kiosk gits d Ziitig.","be":"Am Kiosk gits d Zytig.","de":"Am Kiosk gibt es die Zeitung."}},{"id":"w-a1-laeden-06","de":"die Zeitung","zh":"d Ziitig","be":"d Zytig","example":{"zh":"Am Kiosk gits d Ziitig.","be":"Am Kiosk gits d Zytig.","de":"Am Kiosk gibt es die Zeitung."}},{"id":"w-a1-laeden-07","de":"der Laden","zh":"de Lade","be":"dr Lade","example":{"zh":"Wie lang isch de Lade offe?","be":"Wi lang isch dr Lade offe?","de":"Wie lange ist der Laden geöffnet?"}},{"id":"w-a1-laeden-08","de":"geöffnet","zh":"offe","be":"offe","example":{"zh":"Wie lang isch de Lade offe?","be":"Wi lang isch dr Lade offe?","de":"Wie lange ist der Laden geöffnet?"}},{"id":"w-a1-laeden-09","de":"der Markt","zh":"de Märt","be":"dr Märit","example":{"zh":"Mir gönd jede Samschtig uf de Märt.","be":"Mir gö jede Samschtig uf e Märit.","de":"Wir gehen jeden Samstag auf den Markt."}},{"id":"w-a1-laeden-10","de":"jeden Samstag","zh":"jede Samschtig","be":"jede Samschtig","example":{"zh":"Mir gönd jede Samschtig uf de Märt.","be":"Mir gö jede Samschtig uf e Märit.","de":"Wir gehen jeden Samstag auf den Markt."}}]},{"id":"a1-obst","level":"A1","topic":"Obst vom Markt","task":"Bestelle zwei Sorten Obst und nenne die Menge.","partner":{"zh":"Was dörfs sii?","be":"Was darfs sy?"},"reply":{"zh":"Zwäi Birre und es halbs Kilo Chriesi, bitte.","be":"Zwo Bire u es haubs Kilo Chriesi, bitte."},"cards":[{"id":"w-a1-obst-01","de":"die Birne","zh":"d Birre","be":"d Bire","example":{"zh":"Isch die Birre scho riif?","be":"Isch die Bire scho ryf?","de":"Ist diese Birne schon reif?"}},{"id":"w-a1-obst-02","de":"reif","zh":"riif","be":"ryf","example":{"zh":"Isch die Birre scho riif?","be":"Isch die Bire scho ryf?","de":"Ist diese Birne schon reif?"}},{"id":"w-a1-obst-03","de":"die Kirsche","zh":"s Chriesi","be":"ds Chriesi","example":{"zh":"Ich nimm es halbs Kilo Chriesi.","be":"I nime es haubs Kilo Chriesi.","de":"Ich nehme ein halbes Kilo Kirschen."}},{"id":"w-a1-obst-04","de":"ein halbes Kilo","zh":"es halbs Kilo","be":"es haubs Kilo","example":{"zh":"Ich nimm es halbs Kilo Chriesi.","be":"I nime es haubs Kilo Chriesi.","de":"Ich nehme ein halbes Kilo Kirschen."}},{"id":"w-a1-obst-05","de":"die Erdbeere","zh":"s Erdbeeri","be":"ds Äppeeri","example":{"zh":"Die Erdbeeri sind süess.","be":"Die Äppeeri si süess.","de":"Diese Erdbeeren sind süss."}},{"id":"w-a1-obst-06","de":"süss","zh":"süess","be":"süess","example":{"zh":"Die Erdbeeri sind süess.","be":"Die Äppeeri si süess.","de":"Diese Erdbeeren sind süss."}},{"id":"w-a1-obst-07","de":"die Banane","zh":"d Banane","be":"d Banane","example":{"zh":"Söll ich der d Banane schäle?","be":"Söu i der d Banane schäle?","de":"Soll ich dir die Banane schälen?"}},{"id":"w-a1-obst-08","de":"schälen","zh":"schäle","be":"schäle","example":{"zh":"Söll ich der d Banane schäle?","be":"Söu i der d Banane schäle?","de":"Soll ich dir die Banane schälen?"}},{"id":"w-a1-obst-09","de":"die Orange","zh":"d Orange","be":"d Orange","example":{"zh":"Ich ha Orange und Zitrone kauft.","be":"I ha Orange u Zitrone kouft.","de":"Ich habe Orangen und Zitronen gekauft."}},{"id":"w-a1-obst-10","de":"die Zitrone","zh":"d Zitrone","be":"d Zitrone","example":{"zh":"Ich ha Orange und Zitrone kauft.","be":"I ha Orange u Zitrone kouft.","de":"Ich habe Orangen und Zitronen gekauft."}}]},{"id":"a1-gemuese","level":"A1","topic":"Gemüse für den Salat","task":"Sag, was du in den Salat geben möchtest und was fehlt.","partner":{"zh":"Was bruuchemer na für de Salat?","be":"Was bruuche mer no für e Salat?"},"reply":{"zh":"Ich möcht Tomate und Gurke. D Gurke fählt na.","be":"I möcht Tomate u Gurke. D Gurke fählt no."},"cards":[{"id":"w-a1-gemuese-01","de":"das Gemüse","zh":"s Gmües","be":"ds Gmües","example":{"zh":"S Gmües isch ganz frisch.","be":"Ds Gmües isch ganz früsch.","de":"Das Gemüse ist ganz frisch."}},{"id":"w-a1-gemuese-02","de":"frisch","zh":"frisch","be":"früsch","example":{"zh":"S Gmües isch ganz frisch.","be":"Ds Gmües isch ganz früsch.","de":"Das Gemüse ist ganz frisch."}},{"id":"w-a1-gemuese-03","de":"die Karotte","zh":"s Rüebli","be":"ds Rüebli","example":{"zh":"Chasch d Rüebli au wäsche?","be":"Chasch d Rüebli ou wäsche?","de":"Kannst du die Karotten auch waschen?"}},{"id":"w-a1-gemuese-04","de":"waschen","zh":"wäsche","be":"wäsche","example":{"zh":"Chasch d Rüebli au wäsche?","be":"Chasch d Rüebli ou wäsche?","de":"Kannst du die Karotten auch waschen?"}},{"id":"w-a1-gemuese-05","de":"die Tomate","zh":"d Tomate","be":"d Tomate","example":{"zh":"Mir händ Tomate, aber kei Gurke.","be":"Mir hei Tomate, aber ke Gurke.","de":"Wir haben Tomaten, aber keine Gurke."}},{"id":"w-a1-gemuese-06","de":"die Gurke","zh":"d Gurke","be":"d Gurke","example":{"zh":"Mir händ Tomate, aber kei Gurke.","be":"Mir hei Tomate, aber ke Gurke.","de":"Wir haben Tomaten, aber keine Gurke."}},{"id":"w-a1-gemuese-07","de":"die Zwiebel","zh":"de Bölle","be":"d Zibele","example":{"zh":"Ich schniide de Bölle.","be":"I schnyde d Zibele.","de":"Ich schneide die Zwiebel."}},{"id":"w-a1-gemuese-08","de":"schneiden","zh":"schniide","be":"schnyde","example":{"zh":"Ich schniide de Bölle.","be":"I schnyde d Zibele.","de":"Ich schneide die Zwiebel."}},{"id":"w-a1-gemuese-09","de":"der Salat","zh":"de Salat","be":"dr Salat","example":{"zh":"De Salat bitte ohni Bölle.","be":"Dr Salat bitte ohni Zibele.","de":"Den Salat bitte ohne Zwiebeln."}},{"id":"w-a1-gemuese-10","de":"ohne","zh":"ohni","be":"ohni","example":{"zh":"De Salat bitte ohni Bölle.","be":"Dr Salat bitte ohni Zibele.","de":"Den Salat bitte ohne Zwiebeln."}}]},{"id":"a1-vorrat","level":"A1","topic":"Was fehlt noch?","task":"Sag, was auf die Einkaufsliste kommt.","partner":{"zh":"Was söll ich na chaufe?","be":"Was söu i no choufe?"},"reply":{"zh":"Es Päckli Riis und sächs Eier, bitte.","be":"Es Päckli Rys u sächs Eier, bitte."},"cards":[{"id":"w-a1-vorrat-01","de":"der Reis","zh":"de Riis","be":"dr Rys","example":{"zh":"Es Päckli Riis längt.","be":"Es Päckli Rys längt.","de":"Eine Packung Reis reicht."}},{"id":"w-a1-vorrat-02","de":"die Packung","zh":"s Päckli","be":"ds Päckli","example":{"zh":"Es Päckli Riis längt.","be":"Es Päckli Rys längt.","de":"Eine Packung Reis reicht."}},{"id":"w-a1-vorrat-03","de":"das Ei","zh":"s Ei","be":"ds Ei","example":{"zh":"Für de Chueche bruuch ich Eier und Määl.","be":"Für e Chueche bruuch i Eier u Mähl.","de":"Für den Kuchen brauche ich Eier und Mehl."}},{"id":"w-a1-vorrat-04","de":"das Mehl","zh":"s Määl","be":"ds Mähl","example":{"zh":"Für de Chueche bruuch ich Eier und Määl.","be":"Für e Chueche bruuch i Eier u Mähl.","de":"Für den Kuchen brauche ich Eier und Mehl."}},{"id":"w-a1-vorrat-05","de":"der Zucker","zh":"de Zucker","be":"dr Zucker","example":{"zh":"Jetzt fählt nume na de Zucker.","be":"Itz fählt nume no dr Zucker.","de":"Jetzt fehlt nur noch der Zucker."}},{"id":"w-a1-vorrat-06","de":"fehlen","zh":"fähle","be":"fähle","example":{"zh":"Jetzt fählt nume na de Zucker.","be":"Itz fählt nume no dr Zucker.","de":"Jetzt fehlt nur noch der Zucker."}},{"id":"w-a1-vorrat-07","de":"die Teigwaren","zh":"d Teigware","be":"d Teigware","example":{"zh":"Ich chaufe Teigware uf Vorrat.","be":"I choufe Teigware uf Vorrat.","de":"Ich kaufe Teigwaren auf Vorrat."}},{"id":"w-a1-vorrat-08","de":"der Vorrat","zh":"de Vorrat","be":"dr Vorrat","example":{"zh":"Ich chaufe Teigware uf Vorrat.","be":"I choufe Teigware uf Vorrat.","de":"Ich kaufe Teigwaren auf Vorrat."}},{"id":"w-a1-vorrat-09","de":"das Öl","zh":"s Öl","be":"ds Öu","example":{"zh":"Hämmer na Öl und Essig?","be":"Hei mer no Öu u Essig?","de":"Haben wir noch Öl und Essig?"}},{"id":"w-a1-vorrat-10","de":"der Essig","zh":"de Essig","be":"dr Essig","example":{"zh":"Hämmer na Öl und Essig?","be":"Hei mer no Öu u Essig?","de":"Haben wir noch Öl und Essig?"}}]},{"id":"a1-getraenke","level":"A1","topic":"Etwas zu trinken","task":"Bestelle ein Getränk und sag, wie du es möchtest.","partner":{"zh":"Was wänd Si trinke?","be":"Was weit Dihr trinke?"},"reply":{"zh":"Ich hett gärn es Mineral ohni Cholesüüri.","be":"I hätt gärn es Mineral ohni Cholesüüri."},"cards":[{"id":"w-a1-getraenke-01","de":"trinken","zh":"trinke","be":"trinke","example":{"zh":"Trinksch en Tee mit mir?","be":"Trinksch e Tee mit mir?","de":"Trinkst du einen Tee mit mir?"}},{"id":"w-a1-getraenke-02","de":"der Tee","zh":"de Tee","be":"dr Tee","example":{"zh":"Trinksch en Tee mit mir?","be":"Trinksch e Tee mit mir?","de":"Trinkst du einen Tee mit mir?"}},{"id":"w-a1-getraenke-03","de":"das Mineralwasser","zh":"s Mineral","be":"ds Mineral","example":{"zh":"Händ Si Mineral mit Cholesüüri?","be":"Heit Dihr Mineral mit Cholesüüri?","de":"Haben Sie Mineralwasser mit Kohlensäure?"}},{"id":"w-a1-getraenke-04","de":"die Kohlensäure","zh":"d Cholesüüri","be":"d Cholesüüri","example":{"zh":"Händ Si Mineral mit Cholesüüri?","be":"Heit Dihr Mineral mit Cholesüüri?","de":"Haben Sie Mineralwasser mit Kohlensäure?"}},{"id":"w-a1-getraenke-05","de":"der Apfelsaft","zh":"de Öpfelsaft","be":"dr Öpfusaft","example":{"zh":"Gisch mer es Glas Öpfelsaft?","be":"Gisch mer es Glas Öpfusaft?","de":"Gibst du mir ein Glas Apfelsaft?"}},{"id":"w-a1-getraenke-06","de":"das Glas","zh":"s Glas","be":"ds Glas","example":{"zh":"Gisch mer es Glas Öpfelsaft?","be":"Gisch mer es Glas Öpfusaft?","de":"Gibst du mir ein Glas Apfelsaft?"}},{"id":"w-a1-getraenke-07","de":"die Flasche","zh":"d Fläsche","be":"d Fläsche","example":{"zh":"D Fläsche isch läär. Hämmer na Wasser?","be":"D Fläsche isch läär. Hei mer no Wasser?","de":"Die Flasche ist leer. Haben wir noch Wasser?"}},{"id":"w-a1-getraenke-08","de":"leer","zh":"läär","be":"läär","example":{"zh":"D Fläsche isch läär. Hämmer na Wasser?","be":"D Fläsche isch läär. Hei mer no Wasser?","de":"Die Flasche ist leer. Haben wir noch Wasser?"}},{"id":"w-a1-getraenke-09","de":"der Sirup","zh":"de Sirup","be":"dr Sirup","example":{"zh":"Ich verdünne de Sirup mit Wasser.","be":"I verdünne dr Sirup mit Wasser.","de":"Ich verdünne den Sirup mit Wasser."}},{"id":"w-a1-getraenke-10","de":"verdünnen","zh":"verdünne","be":"verdünne","example":{"zh":"Ich verdünne de Sirup mit Wasser.","be":"I verdünne dr Sirup mit Wasser.","de":"Ich verdünne den Sirup mit Wasser."}}]},{"id":"a1-essen","level":"A1","topic":"Im Restaurant","task":"Bitte um die Karte und bestelle ein Gericht.","partner":{"zh":"Wüssed Si scho, was Si wänd ässe?","be":"Wüsset Dihr scho, was Dihr weit ässe?"},"reply":{"zh":"Dörf ich d Spiischarte ha? Ich nimm scho mal d Suppe.","be":"Darf i d Spyscharte ha? I nime scho mau d Suppe."},"cards":[{"id":"w-a1-essen-01","de":"die Speisekarte","zh":"d Spiischarte","be":"d Spyscharte","example":{"zh":"Chönd Si eus d Spiischarte bringe?","be":"Chöit Dihr üs d Spyscharte bringe?","de":"Können Sie uns die Speisekarte bringen?"}},{"id":"w-a1-essen-02","de":"bringen","zh":"bringe","be":"bringe","example":{"zh":"Chönd Si eus d Spiischarte bringe?","be":"Chöit Dihr üs d Spyscharte bringe?","de":"Können Sie uns die Speisekarte bringen?"}},{"id":"w-a1-essen-03","de":"die Suppe","zh":"d Suppe","be":"d Suppe","example":{"zh":"Ich bschtelle d Suppe.","be":"I bschtelle d Suppe.","de":"Ich bestelle die Suppe."}},{"id":"w-a1-essen-04","de":"bestellen","zh":"bschtelle","be":"bschtelle","example":{"zh":"Ich bschtelle d Suppe.","be":"I bschtelle d Suppe.","de":"Ich bestelle die Suppe."}},{"id":"w-a1-essen-05","de":"der Fisch","zh":"de Fisch","be":"dr Fisch","example":{"zh":"Wotsch Fisch oder Fleisch?","be":"Wosch Fisch oder Fleisch?","de":"Möchtest du Fisch oder Fleisch?"}},{"id":"w-a1-essen-06","de":"das Fleisch","zh":"s Fleisch","be":"ds Fleisch","example":{"zh":"Wotsch Fisch oder Fleisch?","be":"Wosch Fisch oder Fleisch?","de":"Möchtest du Fisch oder Fleisch?"}},{"id":"w-a1-essen-07","de":"vegetarisch","zh":"vegetarisch","be":"vegetarisch","example":{"zh":"Ich ässe vegetarisch.","be":"I isse vegetarisch.","de":"Ich esse vegetarisch."}},{"id":"w-a1-essen-08","de":"essen","zh":"ässe","be":"ässe","example":{"zh":"Ich ässe vegetarisch.","be":"I isse vegetarisch.","de":"Ich esse vegetarisch."}},{"id":"w-a1-essen-09","de":"der Nachtisch","zh":"s Dessert","be":"ds Dessert","example":{"zh":"Zum Dessert nimm ich es Glace.","be":"Zum Dessert nime i es Glace.","de":"Als Nachtisch nehme ich ein Eis."}},{"id":"w-a1-essen-10","de":"das Eis","zh":"s Glace","be":"ds Glace","example":{"zh":"Zum Dessert nimm ich es Glace.","be":"Zum Dessert nime i es Glace.","de":"Als Nachtisch nehme ich ein Eis."}}]},{"id":"a1-tisch","level":"A1","topic":"Den Tisch decken","task":"Sag, was schon auf dem Tisch liegt und was noch fehlt.","partner":{"zh":"Isch de Tisch scho deckt?","be":"Isch dr Tisch scho deckt?"},"reply":{"zh":"D Täller sind uf em Tisch. D Gable fähled na.","be":"D Täuer si uf em Tisch. D Gable fähle no."},"cards":[{"id":"w-a1-tisch-01","de":"der Tisch","zh":"de Tisch","be":"dr Tisch","example":{"zh":"Mir decked de Tisch.","be":"Mir decke dr Tisch.","de":"Wir decken den Tisch."}},{"id":"w-a1-tisch-02","de":"decken","zh":"decke","be":"decke","example":{"zh":"Mir decked de Tisch.","be":"Mir decke dr Tisch.","de":"Wir decken den Tisch."}},{"id":"w-a1-tisch-03","de":"der Teller","zh":"de Täller","be":"dr Täuer","example":{"zh":"Stell d Schüssle näbed de Täller.","be":"Steu d Schüssle näbe dr Täuer.","de":"Stell die Schüssel neben den Teller."}},{"id":"w-a1-tisch-04","de":"die Schüssel","zh":"d Schüssle","be":"d Schüssle","example":{"zh":"Stell d Schüssle näbed de Täller.","be":"Steu d Schüssle näbe dr Täuer.","de":"Stell die Schüssel neben den Teller."}},{"id":"w-a1-tisch-05","de":"das Messer","zh":"s Mässer","be":"ds Mässer","example":{"zh":"Ich bruuche na es Mässer und e Gable.","be":"I bruuche no es Mässer u ne Gable.","de":"Ich brauche noch ein Messer und eine Gabel."}},{"id":"w-a1-tisch-06","de":"die Gabel","zh":"d Gable","be":"d Gable","example":{"zh":"Ich bruuche na es Mässer und e Gable.","be":"I bruuche no es Mässer u ne Gable.","de":"Ich brauche noch ein Messer und eine Gabel."}},{"id":"w-a1-tisch-07","de":"der Löffel","zh":"de Löffel","be":"dr Löffu","example":{"zh":"De Löffel isch i de Tasse.","be":"Dr Löffu isch i dr Tasse.","de":"Der Löffel ist in der Tasse."}},{"id":"w-a1-tisch-08","de":"die Tasse","zh":"d Tasse","be":"d Tasse","example":{"zh":"De Löffel isch i de Tasse.","be":"Dr Löffu isch i dr Tasse.","de":"Der Löffel ist in der Tasse."}},{"id":"w-a1-tisch-09","de":"die Serviette","zh":"d Serviette","be":"d Serviette","example":{"zh":"Häsch e suuberi Serviette für mich?","be":"Hesch e suuberi Serviette für mi?","de":"Hast du eine saubere Serviette für mich?"}},{"id":"w-a1-tisch-10","de":"sauber","zh":"suuber","be":"suuber","example":{"zh":"Häsch e suuberi Serviette für mich?","be":"Hesch e suuberi Serviette für mi?","de":"Hast du eine saubere Serviette für mich?"}}]},{"id":"a1-abschmecken","level":"A1","topic":"Wie schmeckt es?","task":"Sag, wie das Essen schmeckt, und bitte um etwas zum Würzen.","partner":{"zh":"Wie findsch d Suppe?","be":"Wi fingsch d Suppe?"},"reply":{"zh":"Si isch guet. Häsch na es bitzeli Pfäffer?","be":"Si isch guet. Hesch no chly Pfäffer?"},"cards":[{"id":"w-a1-abschmecken-01","de":"das Salz","zh":"s Salz","be":"ds Sauz","example":{"zh":"Gisch mer s Salz und de Pfäffer?","be":"Gisch mer ds Sauz u dr Pfäffer?","de":"Gibst du mir das Salz und den Pfeffer?"}},{"id":"w-a1-abschmecken-02","de":"der Pfeffer","zh":"de Pfäffer","be":"dr Pfäffer","example":{"zh":"Gisch mer s Salz und de Pfäffer?","be":"Gisch mer ds Sauz u dr Pfäffer?","de":"Gibst du mir das Salz und den Pfeffer?"}},{"id":"w-a1-abschmecken-03","de":"sauer","zh":"suur","be":"suur","example":{"zh":"Z vil Essig macht de Salat suur.","be":"Z viu Essig macht dr Salat suur.","de":"Zu viel Essig macht den Salat sauer."}},{"id":"w-a1-abschmecken-04","de":"zu viel","zh":"z vil","be":"z viu","example":{"zh":"Z vil Essig macht de Salat suur.","be":"Z viu Essig macht dr Salat suur.","de":"Zu viel Essig macht den Salat sauer."}},{"id":"w-a1-abschmecken-05","de":"die Sauce","zh":"d Sauce","be":"d Sauce","example":{"zh":"D Sauce isch mer z scharf. Und dir?","be":"D Sauce isch mer z scharf. U dir?","de":"Die Sauce ist mir zu scharf. Und dir?"}},{"id":"w-a1-abschmecken-06","de":"scharf","zh":"scharf","be":"scharf","example":{"zh":"D Sauce isch mer z scharf. Und dir?","be":"D Sauce isch mer z scharf. U dir?","de":"Die Sauce ist mir zu scharf. Und dir?"}},{"id":"w-a1-abschmecken-07","de":"probieren","zh":"probiere","be":"probiere","example":{"zh":"Wotsch es Stück Chueche probiere?","be":"Wosch es Stück Chueche probiere?","de":"Möchtest du ein Stück Kuchen probieren?"}},{"id":"w-a1-abschmecken-08","de":"ein Stück","zh":"es Stück","be":"es Stück","example":{"zh":"Wotsch es Stück Chueche probiere?","be":"Wosch es Stück Chueche probiere?","de":"Möchtest du ein Stück Kuchen probieren?"}},{"id":"w-a1-abschmecken-09","de":"gut","zh":"guet","be":"guet","example":{"zh":"Das schmöckt würkli guet.","be":"Das schmöckt würklech guet.","de":"Das riecht wirklich gut."}},{"id":"w-a1-abschmecken-10","de":"riechen","zh":"schmöcke","be":"schmöcke","example":{"zh":"Das schmöckt würkli guet.","be":"Das schmöckt würklech guet.","de":"Das riecht wirklich gut."}}]},{"id":"a1-kleider","level":"A1","topic":"Was ziehst du an?","task":"Sag, was du draussen anziehst und was du mitnimmst.","partner":{"zh":"Was ziehsch aa? Es isch chalt dusse.","be":"Was ziehsch a? Es isch chaut dusse."},"reply":{"zh":"Ich zieh mini Jagge aa und nimm d Chappe mit.","be":"I zieh mini Jagge a u nime d Chappe mit."},"cards":[{"id":"w-a1-kleider-01","de":"die Jacke","zh":"d Jagge","be":"d Jagge","example":{"zh":"Zieh dini Jagge aa!","be":"Zieh dini Jagge a!","de":"Zieh deine Jacke an!"}},{"id":"w-a1-kleider-02","de":"anziehen","zh":"aazie","be":"azieh","example":{"zh":"Zieh dini Jagge aa!","be":"Zieh dini Jagge a!","de":"Zieh deine Jacke an!"}},{"id":"w-a1-kleider-03","de":"die Hose","zh":"d Hose","be":"d Hose","example":{"zh":"Ziehsch s Hemd zu dere Hose aa?","be":"Ziehsch ds Hemd zu dere Hose a?","de":"Ziehst du das Hemd zu dieser Hose an?"}},{"id":"w-a1-kleider-04","de":"das Hemd","zh":"s Hemd","be":"ds Hemd","example":{"zh":"Ziehsch s Hemd zu dere Hose aa?","be":"Ziehsch ds Hemd zu dere Hose a?","de":"Ziehst du das Hemd zu dieser Hose an?"}},{"id":"w-a1-kleider-05","de":"der Pullover","zh":"de Pulli","be":"dr Pulli","example":{"zh":"Min Pulli git schön warm.","be":"Mi Pulli git schön warm.","de":"Mein Pullover hält schön warm."}},{"id":"w-a1-kleider-06","de":"warm","zh":"warm","be":"warm","example":{"zh":"Min Pulli git schön warm.","be":"Mi Pulli git schön warm.","de":"Mein Pullover hält schön warm."}},{"id":"w-a1-kleider-07","de":"der Schuh","zh":"de Schueh","be":"dr Schueh","example":{"zh":"Söll ich d Schueh uuszie?","be":"Söu i d Schueh uszieh?","de":"Soll ich die Schuhe ausziehen?"}},{"id":"w-a1-kleider-08","de":"ausziehen","zh":"uuszie","be":"uszieh","example":{"zh":"Söll ich d Schueh uuszie?","be":"Söu i d Schueh uszieh?","de":"Soll ich die Schuhe ausziehen?"}},{"id":"w-a1-kleider-09","de":"die Mütze","zh":"d Chappe","be":"d Chappe","example":{"zh":"Mini Chappe und min Schal sind im Gang.","be":"Mini Chappe u mi Schau si im Gang.","de":"Meine Mütze und mein Schal sind im Flur."}},{"id":"w-a1-kleider-10","de":"der Schal","zh":"de Schal","be":"dr Schau","example":{"zh":"Mini Chappe und min Schal sind im Gang.","be":"Mini Chappe u mi Schau si im Gang.","de":"Meine Mütze und mein Schal sind im Flur."}}]},{"id":"a1-farben","level":"A1","topic":"Welche Farbe?","task":"Beschreibe deine Tasche mit zwei Farben.","partner":{"zh":"Weli Farb hät dini Täsche?","be":"Weli Farb het dini Täsche?"},"reply":{"zh":"Si isch blau und wiiss.","be":"Si isch blau u wyss."},"cards":[{"id":"w-a1-farben-01","de":"die Farbe","zh":"d Farb","be":"d Farb","example":{"zh":"Blau isch mini liebscht Farb.","be":"Blau isch mini liebschti Farb.","de":"Blau ist meine liebste Farbe."}},{"id":"w-a1-farben-02","de":"blau","zh":"blau","be":"blau","example":{"zh":"Blau isch mini liebscht Farb.","be":"Blau isch mini liebschti Farb.","de":"Blau ist meine liebste Farbe."}},{"id":"w-a1-farben-03","de":"rot","zh":"rot","be":"rot","example":{"zh":"D Schwiizer Fahne isch rot und wiiss.","be":"D Schwyzer Fahne isch rot u wyss.","de":"Die Schweizer Fahne ist rot und weiss."}},{"id":"w-a1-farben-04","de":"weiss","zh":"wiiss","be":"wyss","example":{"zh":"D Schwiizer Fahne isch rot und wiiss.","be":"D Schwyzer Fahne isch rot u wyss.","de":"Die Schweizer Fahne ist rot und weiss."}},{"id":"w-a1-farben-05","de":"grün","zh":"grüen","be":"grüen","example":{"zh":"D Birre isch na grüen, d Banane isch gälb.","be":"D Bire isch no grüen, d Banane isch gäub.","de":"Die Birne ist noch grün, die Banane ist gelb."}},{"id":"w-a1-farben-06","de":"gelb","zh":"gälb","be":"gäub","example":{"zh":"D Birre isch na grüen, d Banane isch gälb.","be":"D Bire isch no grüen, d Banane isch gäub.","de":"Die Birne ist noch grün, die Banane ist gelb."}},{"id":"w-a1-farben-07","de":"schwarz","zh":"schwarz","be":"schwarz","example":{"zh":"Sind dini Schueh schwarz oder bruun?","be":"Si dini Schueh schwarz oder bruun?","de":"Sind deine Schuhe schwarz oder braun?"}},{"id":"w-a1-farben-08","de":"braun","zh":"bruun","be":"bruun","example":{"zh":"Sind dini Schueh schwarz oder bruun?","be":"Si dini Schueh schwarz oder bruun?","de":"Sind deine Schuhe schwarz oder braun?"}},{"id":"w-a1-farben-09","de":"hell","zh":"häll","be":"häu","example":{"zh":"Dä Stoff isch da häll und deet tunkel.","be":"Dä Stoff isch hie häu u dert dunku.","de":"Dieser Stoff ist hier hell und dort dunkel."}},{"id":"w-a1-farben-10","de":"dunkel","zh":"tunkel","be":"dunku","example":{"zh":"Dä Stoff isch da häll und deet tunkel.","be":"Dä Stoff isch hie häu u dert dunku.","de":"Dieser Stoff ist hier hell und dort dunkel."}}]},{"id":"a1-anprobe","level":"A1","topic":"In der Umkleide","task":"Bitte um eine grössere Hose und frag nach dem Preis.","partner":{"zh":"Wie passt Ine die Hose?","be":"Wi passt Öich die Hose?"},"reply":{"zh":"Si isch z äng. Händ Si si grösser? Was choscht si?","be":"Si isch z äng. Heit Dihr se grösser? Was choschtet si?"},"cards":[{"id":"w-a1-anprobe-01","de":"die Grösse","zh":"d Grössi","be":"d Gröössi","example":{"zh":"Dörf ich Grössi vierzg aaprobiere?","be":"Darf i Gröössi vierzg aprobiere?","de":"Darf ich Grösse vierzig anprobieren?"}},{"id":"w-a1-anprobe-02","de":"anprobieren","zh":"aaprobiere","be":"aprobiere","example":{"zh":"Dörf ich Grössi vierzg aaprobiere?","be":"Darf i Gröössi vierzg aprobiere?","de":"Darf ich Grösse vierzig anprobieren?"}},{"id":"w-a1-anprobe-03","de":"eng","zh":"äng","be":"äng","example":{"zh":"D Jagge isch z äng. Händ Si die grösser?","be":"D Jagge isch z äng. Heit Dihr die grösser?","de":"Die Jacke ist zu eng. Haben Sie die grösser?"}},{"id":"w-a1-anprobe-04","de":"grösser","zh":"grösser","be":"grösser","example":{"zh":"D Jagge isch z äng. Händ Si die grösser?","be":"D Jagge isch z äng. Heit Dihr die grösser?","de":"Die Jacke ist zu eng. Haben Sie die grösser?"}},{"id":"w-a1-anprobe-05","de":"lang","zh":"lang","be":"lang","example":{"zh":"D Ärmel sind z lang.","be":"D Ärmu si z lang.","de":"Die Ärmel sind zu lang."}},{"id":"w-a1-anprobe-06","de":"der Ärmel","zh":"de Ärmel","be":"dr Ärmu","example":{"zh":"D Ärmel sind z lang.","be":"D Ärmu si z lang.","de":"Die Ärmel sind zu lang."}},{"id":"w-a1-anprobe-07","de":"der Preis","zh":"de Priis","be":"dr Prys","example":{"zh":"Das isch en günschtige Priis.","be":"Das isch e günschtige Prys.","de":"Das ist ein günstiger Preis."}},{"id":"w-a1-anprobe-08","de":"günstig","zh":"günschtig","be":"günschtig","example":{"zh":"Das isch en günschtige Priis.","be":"Das isch e günschtige Prys.","de":"Das ist ein günstiger Preis."}},{"id":"w-a1-anprobe-09","de":"teuer","zh":"tüür","be":"tüür","example":{"zh":"Die isch mer z tüür. Ich nimm die da.","be":"Die isch mer z tüür. I nime die hie.","de":"Die ist mir zu teuer. Ich nehme diese hier."}},{"id":"w-a1-anprobe-10","de":"nehmen","zh":"näh","be":"näh","example":{"zh":"Die isch mer z tüür. Ich nimm die da.","be":"Die isch mer z tüür. I nime die hie.","de":"Die ist mir zu teuer. Ich nehme diese hier."}}]},{"id":"a1-wohnung","level":"A1","topic":"Meine Wohnung","task":"Beschreibe deine Wohnung und nenne zwei Räume.","partner":{"zh":"Wie vill Zimmer hät dini Wohnig?","be":"Wi viu Zimmer het dini Wohnig?"},"reply":{"zh":"Zwäi. Es Wohnzimmer und es Schlaafzimmer.","be":"Zwöi. Es Wohnzimmer u nes Schlafzimmer."},"cards":[{"id":"w-a1-wohnung-01","de":"die Wohnung","zh":"d Wohnig","be":"d Wohnig","example":{"zh":"Mini Wohnig hät drüü Zimmer.","be":"Mini Wohnig het drü Zimmer.","de":"Meine Wohnung hat drei Zimmer."}},{"id":"w-a1-wohnung-02","de":"das Zimmer","zh":"s Zimmer","be":"ds Zimmer","example":{"zh":"Mini Wohnig hät drüü Zimmer.","be":"Mini Wohnig het drü Zimmer.","de":"Meine Wohnung hat drei Zimmer."}},{"id":"w-a1-wohnung-03","de":"das Wohnzimmer","zh":"s Wohnzimmer","be":"ds Wohnzimmer","example":{"zh":"S Wohnzimmer isch schön gross.","be":"Ds Wohnzimmer isch schön gross.","de":"Das Wohnzimmer ist schön gross."}},{"id":"w-a1-wohnung-04","de":"gross","zh":"gross","be":"gross","example":{"zh":"S Wohnzimmer isch schön gross.","be":"Ds Wohnzimmer isch schön gross.","de":"Das Wohnzimmer ist schön gross."}},{"id":"w-a1-wohnung-05","de":"das Schlafzimmer","zh":"s Schlaafzimmer","be":"ds Schlafzimmer","example":{"zh":"Im Schlaafzimmer isch es ruehig.","be":"Im Schlafzimmer isch es ruehig.","de":"Im Schlafzimmer ist es ruhig."}},{"id":"w-a1-wohnung-06","de":"ruhig","zh":"ruehig","be":"ruehig","example":{"zh":"Im Schlaafzimmer isch es ruehig.","be":"Im Schlafzimmer isch es ruehig.","de":"Im Schlafzimmer ist es ruhig."}},{"id":"w-a1-wohnung-07","de":"das Badezimmer","zh":"s Bad","be":"ds Bad","example":{"zh":"Im Bad häts en grosse Spiegel.","be":"Im Bad hets e grosse Spiegu.","de":"Im Badezimmer hat es einen grossen Spiegel."}},{"id":"w-a1-wohnung-08","de":"der Spiegel","zh":"de Spiegel","be":"dr Spiegu","example":{"zh":"Im Bad häts en grosse Spiegel.","be":"Im Bad hets e grosse Spiegu.","de":"Im Badezimmer hat es einen grossen Spiegel."}},{"id":"w-a1-wohnung-09","de":"der Balkon","zh":"de Balkon","be":"dr Balkon","example":{"zh":"Vom Balkon us gseh ich de Garte.","be":"Vom Balkon us gseh i dr Garte.","de":"Vom Balkon aus sehe ich den Garten."}},{"id":"w-a1-wohnung-10","de":"der Garten","zh":"de Garte","be":"dr Garte","example":{"zh":"Vom Balkon us gseh ich de Garte.","be":"Vom Balkon us gseh i dr Garte.","de":"Vom Balkon aus sehe ich den Garten."}}]},{"id":"a1-moebel","level":"A1","topic":"Wo stehen die Möbel?","task":"Sag, wo der Stuhl steht und wo die Lampe hin soll.","partner":{"zh":"Wo söll ich d Lampe histelle?","be":"Wo söu i d Lampe härestelle?"},"reply":{"zh":"De Stuel staat am Fänschter. Stell d Lampe näbedraa.","be":"Dr Stueu steit am Fänschter. Steu d Lampe näbedra."},"cards":[{"id":"w-a1-moebel-01","de":"der Stuhl","zh":"de Stuel","be":"dr Stueu","example":{"zh":"De Stuel staat am Fänschter.","be":"Dr Stueu steit am Fänschter.","de":"Der Stuhl steht am Fenster."}},{"id":"w-a1-moebel-02","de":"das Fenster","zh":"s Fänschter","be":"ds Fänschter","example":{"zh":"De Stuel staat am Fänschter.","be":"Dr Stueu steit am Fänschter.","de":"Der Stuhl steht am Fenster."}},{"id":"w-a1-moebel-03","de":"die Lampe","zh":"d Lampe","be":"d Lampe","example":{"zh":"D Lampe isch im Zimmer näbedraa.","be":"D Lampe isch im Zimmer näbedra.","de":"Die Lampe ist im Zimmer nebenan."}},{"id":"w-a1-moebel-04","de":"nebenan","zh":"näbedraa","be":"näbedra","example":{"zh":"D Lampe isch im Zimmer näbedraa.","be":"D Lampe isch im Zimmer näbedra.","de":"Die Lampe ist im Zimmer nebenan."}},{"id":"w-a1-moebel-05","de":"das Sofa","zh":"s Sofa","be":"ds Sofa","example":{"zh":"S Sofa isch bequem.","be":"Ds Sofa isch bequäm.","de":"Das Sofa ist bequem."}},{"id":"w-a1-moebel-06","de":"bequem","zh":"bequem","be":"bequäm","example":{"zh":"S Sofa isch bequem.","be":"Ds Sofa isch bequäm.","de":"Das Sofa ist bequem."}},{"id":"w-a1-moebel-07","de":"der Schrank","zh":"de Chaschte","be":"dr Schaft","example":{"zh":"De Chaschte staat a de Wand.","be":"Dr Schaft steit a dr Wang.","de":"Der Schrank steht an der Wand."}},{"id":"w-a1-moebel-08","de":"die Wand","zh":"d Wand","be":"d Wang","example":{"zh":"De Chaschte staat a de Wand.","be":"Dr Schaft steit a dr Wang.","de":"Der Schrank steht an der Wand."}},{"id":"w-a1-moebel-09","de":"der Teppich","zh":"de Teppich","be":"dr Teppich","example":{"zh":"Uf em Bode liit en weiche Teppich.","be":"Uf em Bode ligt e weiche Teppich.","de":"Auf dem Boden liegt ein weicher Teppich."}},{"id":"w-a1-moebel-10","de":"der Boden","zh":"de Bode","be":"dr Bode","example":{"zh":"Uf em Bode liit en weiche Teppich.","be":"Uf em Bode ligt e weiche Teppich.","de":"Auf dem Boden liegt ein weicher Teppich."}}]},{"id":"a1-daheim","level":"A1","topic":"Vor der Haustür","task":"Sag, wo der Schlüssel liegt, und bitte jemanden, die Tür zu öffnen.","partner":{"zh":"Ich staa vor de Tür. Wo isch de Schlüssel?","be":"I stah vor dr Türe. Wo isch dr Schlüssu?"},"reply":{"zh":"Er liit im Briefchaschte. Machsch bitte d Tür uf?","be":"Är ligt im Briefchaschte. Machsch bitte d Türe uf?"},"cards":[{"id":"w-a1-daheim-01","de":"der Schlüssel","zh":"de Schlüssel","be":"dr Schlüssu","example":{"zh":"De Schlüssel liit im Briefchaschte.","be":"Dr Schlüssu ligt im Briefchaschte.","de":"Der Schlüssel liegt im Briefkasten."}},{"id":"w-a1-daheim-02","de":"der Briefkasten","zh":"de Briefchaschte","be":"dr Briefchaschte","example":{"zh":"De Schlüssel liit im Briefchaschte.","be":"Dr Schlüssu ligt im Briefchaschte.","de":"Der Schlüssel liegt im Briefkasten."}},{"id":"w-a1-daheim-03","de":"die Tür","zh":"d Tür","be":"d Türe","example":{"zh":"Machsch mer d Tür uf?","be":"Machsch mer d Türe uf?","de":"Öffnest du mir die Tür?"}},{"id":"w-a1-daheim-04","de":"öffnen","zh":"ufmache","be":"ufmache","example":{"zh":"Machsch mer d Tür uf?","be":"Machsch mer d Türe uf?","de":"Öffnest du mir die Tür?"}},{"id":"w-a1-daheim-05","de":"das Treppenhaus","zh":"s Stägehuus","be":"ds Stägehuus","example":{"zh":"Im Stägehuus brännt na s Liecht.","be":"Im Stägehuus brönnt no ds Liecht.","de":"Im Treppenhaus brennt noch das Licht."}},{"id":"w-a1-daheim-06","de":"das Licht","zh":"s Liecht","be":"ds Liecht","example":{"zh":"Im Stägehuus brännt na s Liecht.","be":"Im Stägehuus brönnt no ds Liecht.","de":"Im Treppenhaus brennt noch das Licht."}},{"id":"w-a1-daheim-07","de":"der Lift","zh":"de Lift","be":"dr Lift","example":{"zh":"De Lift isch scho wider kaputt.","be":"Dr Lift isch scho wider kaputt.","de":"Der Lift ist schon wieder kaputt."}},{"id":"w-a1-daheim-08","de":"kaputt","zh":"kaputt","be":"kaputt","example":{"zh":"De Lift isch scho wider kaputt.","be":"Dr Lift isch scho wider kaputt.","de":"Der Lift ist schon wieder kaputt."}},{"id":"w-a1-daheim-09","de":"das Stockwerk","zh":"de Stock","be":"dr Stock","example":{"zh":"Mir nähmed d Stäge bis i zweite Stock.","be":"Mir nähme d Stäge bis i zwöite Stock.","de":"Wir nehmen die Treppe bis in den zweiten Stock."}},{"id":"w-a1-daheim-10","de":"die Treppe","zh":"d Stäge","be":"d Stäge","example":{"zh":"Mir nähmed d Stäge bis i zweite Stock.","be":"Mir nähme d Stäge bis i zwöite Stock.","de":"Wir nehmen die Treppe bis in den zweiten Stock."}}]},{"id":"a1-suchen","level":"A1","topic":"Wo sind meine Sachen?","task":"Sag, wo du deine Tasche und dein Handy gefunden hast.","partner":{"zh":"Häsch dini Sache gfunde?","be":"Hesch dini Sache gfunge?"},"reply":{"zh":"Ja, d Täsche isch hinder de Tür gsi, s Handy uf em Sofa.","be":"Ja, d Täsche isch hinger dr Türe gsi, ds Handy uf em Sofa."},"cards":[{"id":"w-a1-suchen-01","de":"die Tasche","zh":"d Täsche","be":"d Täsche","example":{"zh":"D Täsche liit hinder de Tür.","be":"D Täsche ligt hinger dr Türe.","de":"Die Tasche liegt hinter der Tür."}},{"id":"w-a1-suchen-02","de":"hinter","zh":"hinder","be":"hinger","example":{"zh":"D Täsche liit hinder de Tür.","be":"D Täsche ligt hinger dr Türe.","de":"Die Tasche liegt hinter der Tür."}},{"id":"w-a1-suchen-03","de":"unter","zh":"under","be":"unger","example":{"zh":"Min Rucksack isch under em Tisch.","be":"Mi Rucksack isch unger em Tisch.","de":"Mein Rucksack ist unter dem Tisch."}},{"id":"w-a1-suchen-04","de":"der Rucksack","zh":"de Rucksack","be":"dr Rucksack","example":{"zh":"Min Rucksack isch under em Tisch.","be":"Mi Rucksack isch unger em Tisch.","de":"Mein Rucksack ist unter dem Tisch."}},{"id":"w-a1-suchen-05","de":"zwischen","zh":"zwüsche","be":"zwüsche","example":{"zh":"Lueg mal zwüsche de Chüssi!","be":"Lueg mau zwüsche de Chüssi!","de":"Schau mal zwischen den Kissen nach!"}},{"id":"w-a1-suchen-06","de":"das Kissen","zh":"s Chüssi","be":"ds Chüssi","example":{"zh":"Lueg mal zwüsche de Chüssi!","be":"Lueg mau zwüsche de Chüssi!","de":"Schau mal zwischen den Kissen nach!"}},{"id":"w-a1-suchen-07","de":"oben","zh":"obe","be":"obe","example":{"zh":"Bisch na obe oder scho unde?","be":"Bisch no obe oder scho unge?","de":"Bist du noch oben oder schon unten?"}},{"id":"w-a1-suchen-08","de":"unten","zh":"unde","be":"unge","example":{"zh":"Bisch na obe oder scho unde?","be":"Bisch no obe oder scho unge?","de":"Bist du noch oben oder schon unten?"}},{"id":"w-a1-suchen-09","de":"suchen","zh":"sueche","be":"sueche","example":{"zh":"Ich sueche min Schal und finde ihn nöd.","be":"I sueche mi Schau u finge ne nid.","de":"Ich suche meinen Schal und finde ihn nicht."}},{"id":"w-a1-suchen-10","de":"finden","zh":"finde","be":"finge","example":{"zh":"Ich sueche min Schal und finde ihn nöd.","be":"I sueche mi Schau u finge ne nid.","de":"Ich suche meinen Schal und finde ihn nicht."}}]},{"id":"a1-wegbeschreibung","level":"A1","topic":"Über die Brücke","task":"Erkläre den Weg vom Brunnen zur Post.","partner":{"zh":"Wie chum ich vo da uf d Poscht?","be":"Wi chume i vo hie uf d Poscht?"},"reply":{"zh":"Am Brunne verbii und über d Brügg. Deet isch d Poscht.","be":"Am Brunne verby u über d Brügg. Dert isch d Poscht."},"cards":[{"id":"w-a1-wegbeschreibung-01","de":"der Weg","zh":"de Wäg","be":"dr Wäg","example":{"zh":"Chasch mer de Wäg zeige?","be":"Chasch mer dr Wäg zeige?","de":"Kannst du mir den Weg zeigen?"}},{"id":"w-a1-wegbeschreibung-02","de":"zeigen","zh":"zeige","be":"zeige","example":{"zh":"Chasch mer de Wäg zeige?","be":"Chasch mer dr Wäg zeige?","de":"Kannst du mir den Weg zeigen?"}},{"id":"w-a1-wegbeschreibung-03","de":"die Ampel","zh":"d Ample","be":"d Ample","example":{"zh":"Bi de Ample muesch abbüge.","be":"Bi dr Ample muesch abbiege.","de":"Bei der Ampel musst du abbiegen."}},{"id":"w-a1-wegbeschreibung-04","de":"abbiegen","zh":"abbüge","be":"abbiege","example":{"zh":"Bi de Ample muesch abbüge.","be":"Bi dr Ample muesch abbiege.","de":"Bei der Ampel musst du abbiegen."}},{"id":"w-a1-wegbeschreibung-05","de":"der Brunnen","zh":"de Brunne","be":"dr Brunne","example":{"zh":"Gang am Brunne verbii.","be":"Gang am Brunne verby.","de":"Geh am Brunnen vorbei."}},{"id":"w-a1-wegbeschreibung-06","de":"vorbei","zh":"verbii","be":"verby","example":{"zh":"Gang am Brunne verbii.","be":"Gang am Brunne verby.","de":"Geh am Brunnen vorbei."}},{"id":"w-a1-wegbeschreibung-07","de":"die Brücke","zh":"d Brügg","be":"d Brügg","example":{"zh":"Müemer über d Brügg?","be":"Müesse mer über d Brügg?","de":"Müssen wir über die Brücke?"}},{"id":"w-a1-wegbeschreibung-08","de":"über","zh":"über","be":"über","example":{"zh":"Müemer über d Brügg?","be":"Müesse mer über d Brügg?","de":"Müssen wir über die Brücke?"}},{"id":"w-a1-wegbeschreibung-09","de":"die Post","zh":"d Poscht","be":"d Poscht","example":{"zh":"D Poscht isch gägenüber vo de Chile.","be":"D Poscht isch gägenüber vo dr Chiuche.","de":"Die Post ist gegenüber von der Kirche."}},{"id":"w-a1-wegbeschreibung-10","de":"gegenüber","zh":"gägenüber","be":"gägenüber","example":{"zh":"D Poscht isch gägenüber vo de Chile.","be":"D Poscht isch gägenüber vo dr Chiuche.","de":"Die Post ist gegenüber von der Kirche."}}]},{"id":"a1-haltestelle","level":"A1","topic":"An der Haltestelle","task":"Nenne die richtige Linie und sag, wo man aussteigen muss.","partner":{"zh":"Weles Tram fahrt zum Spital?","be":"Weles Tram fahrt zum Spitau?"},"reply":{"zh":"D Linie drüü. Stiig bi de nächschte Haltestell uus.","be":"D Linie drü. Styg bi dr nöchschte Hautesteu us."},"cards":[{"id":"w-a1-haltestelle-01","de":"die Haltestelle","zh":"d Haltestell","be":"d Hautesteu","example":{"zh":"D Haltestell isch ganz nööch.","be":"D Hautesteu isch ganz nöch.","de":"Die Haltestelle ist ganz nahe."}},{"id":"w-a1-haltestelle-02","de":"nahe","zh":"nööch","be":"nöch","example":{"zh":"D Haltestell isch ganz nööch.","be":"D Hautesteu isch ganz nöch.","de":"Die Haltestelle ist ganz nahe."}},{"id":"w-a1-haltestelle-03","de":"die Linie","zh":"d Linie","be":"d Linie","example":{"zh":"Fahrt d Linie vier au a See?","be":"Fahrt d Linie vier ou a See?","de":"Fährt die Linie vier auch an den See?"}},{"id":"w-a1-haltestelle-04","de":"fahren","zh":"fahre","be":"fahre","example":{"zh":"Fahrt d Linie vier au a See?","be":"Fahrt d Linie vier ou a See?","de":"Fährt die Linie vier auch an den See?"}},{"id":"w-a1-haltestelle-05","de":"einsteigen","zh":"iistiige","be":"ystyge","example":{"zh":"Mir stiiged vorne ii.","be":"Mir styge vorne y.","de":"Wir steigen vorne ein."}},{"id":"w-a1-haltestelle-06","de":"vorne","zh":"vorne","be":"vorne","example":{"zh":"Mir stiiged vorne ii.","be":"Mir styge vorne y.","de":"Wir steigen vorne ein."}},{"id":"w-a1-haltestelle-07","de":"aussteigen","zh":"uusstiige","be":"usstyge","example":{"zh":"Mir müend bim nächschte Halt uusstiige.","be":"Mir müesse bim nöchschte Haut usstyge.","de":"Wir müssen beim nächsten Halt aussteigen."}},{"id":"w-a1-haltestelle-08","de":"der nächste Halt","zh":"de nächscht Halt","be":"dr nöchscht Haut","example":{"zh":"Mir müend bim nächschte Halt uusstiige.","be":"Mir müesse bim nöchschte Haut usstyge.","de":"Wir müssen beim nächsten Halt aussteigen."}},{"id":"w-a1-haltestelle-09","de":"der Sitzplatz","zh":"de Sitzplatz","be":"dr Sitzplatz","example":{"zh":"Hinde häts na en Sitzplatz.","be":"Hinge hets no e Sitzplatz.","de":"Hinten hat es noch einen Sitzplatz."}},{"id":"w-a1-haltestelle-10","de":"hinten","zh":"hinde","be":"hinge","example":{"zh":"Hinde häts na en Sitzplatz.","be":"Hinge hets no e Sitzplatz.","de":"Hinten hat es noch einen Sitzplatz."}}]},{"id":"a1-gleis","level":"A1","topic":"Auf dem Perron","task":"Frag nach dem Gleis und danach, ob du umsteigen musst.","partner":{"zh":"Wo wänd Si hi?","be":"Wo weit Dihr häre?"},"reply":{"zh":"Uf Basel. Ab welem Gleis? Muess ich umstiige?","be":"Uf Baseu. Ab welem Gleis? Muess i umstyge?"},"cards":[{"id":"w-a1-gleis-01","de":"das Gleis","zh":"s Gleis","be":"ds Gleis","example":{"zh":"De Zug fahrt uf Gleis föif ab.","be":"Dr Zug fahrt uf Gleis füf ab.","de":"Der Zug fährt auf Gleis fünf ab."}},{"id":"w-a1-gleis-02","de":"abfahren","zh":"abfahre","be":"abfahre","example":{"zh":"De Zug fahrt uf Gleis föif ab.","be":"Dr Zug fahrt uf Gleis füf ab.","de":"Der Zug fährt auf Gleis fünf ab."}},{"id":"w-a1-gleis-03","de":"der Fahrplan","zh":"de Fahrplan","be":"dr Fahrplan","example":{"zh":"D Abfahrt staat im Fahrplan.","be":"D Abfahrt steit im Fahrplan.","de":"Die Abfahrt steht im Fahrplan."}},{"id":"w-a1-gleis-04","de":"die Abfahrt","zh":"d Abfahrt","be":"d Abfahrt","example":{"zh":"D Abfahrt staat im Fahrplan.","be":"D Abfahrt steit im Fahrplan.","de":"Die Abfahrt steht im Fahrplan."}},{"id":"w-a1-gleis-05","de":"direkt","zh":"diräkt","be":"diräkt","example":{"zh":"Fahred mir diräkt oder müemer umstiige?","be":"Fahre mir diräkt oder müesse mer umstyge?","de":"Fahren wir direkt oder müssen wir umsteigen?"}},{"id":"w-a1-gleis-06","de":"umsteigen","zh":"umstiige","be":"umstyge","example":{"zh":"Fahred mir diräkt oder müemer umstiige?","be":"Fahre mir diräkt oder müesse mer umstyge?","de":"Fahren wir direkt oder müssen wir umsteigen?"}},{"id":"w-a1-gleis-07","de":"ankommen","zh":"aacho","be":"acho","example":{"zh":"Mir chömed am Mittag aa.","be":"Mir chöme am Mittag a.","de":"Wir kommen am Mittag an."}},{"id":"w-a1-gleis-08","de":"am Mittag","zh":"am Mittag","be":"am Mittag","example":{"zh":"Mir chömed am Mittag aa.","be":"Mir chöme am Mittag a.","de":"Wir kommen am Mittag an."}},{"id":"w-a1-gleis-09","de":"der Bahnsteig","zh":"s Perron","be":"ds Perron","example":{"zh":"Ich warte uf em Perron uf dich.","be":"I warte uf em Perron uf di.","de":"Ich warte auf dem Bahnsteig auf dich."}},{"id":"w-a1-gleis-10","de":"warten","zh":"warte","be":"warte","example":{"zh":"Ich warte uf em Perron uf dich.","be":"I warte uf em Perron uf di.","de":"Ich warte auf dem Bahnsteig auf dich."}}]},{"id":"a1-schule","level":"A1","topic":"In der Schule","task":"Sag, was du mitgebracht hast, und bitte um einen Stift.","partner":{"zh":"Häsch alles fürs Schuelzimmer debii?","be":"Hesch aues fürs Schueuzimmer derby?"},"reply":{"zh":"Ich ha mis Heft. Häsch en Bleistift für mich?","be":"I ha mis Heft. Hesch e Blystift für mi?"},"cards":[{"id":"w-a1-schule-01","de":"die Schule","zh":"d Schuel","be":"d Schueu","example":{"zh":"Üsi Klass isch hüt i de Schuel.","be":"Üsi Klass isch hütt i dr Schueu.","de":"Unsere Klasse ist heute in der Schule."}},{"id":"w-a1-schule-02","de":"die Klasse","zh":"d Klass","be":"d Klass","example":{"zh":"Üsi Klass isch hüt i de Schuel.","be":"Üsi Klass isch hütt i dr Schueu.","de":"Unsere Klasse ist heute in der Schule."}},{"id":"w-a1-schule-03","de":"das Heft","zh":"s Heft","be":"ds Heft","example":{"zh":"Ich ha mis Heft, aber kein Bleistift.","be":"I ha mis Heft, aber ke Blystift.","de":"Ich habe mein Heft, aber keinen Bleistift."}},{"id":"w-a1-schule-04","de":"der Bleistift","zh":"de Bleistift","be":"dr Blystift","example":{"zh":"Ich ha mis Heft, aber kein Bleistift.","be":"I ha mis Heft, aber ke Blystift.","de":"Ich habe mein Heft, aber keinen Bleistift."}},{"id":"w-a1-schule-05","de":"das Buch","zh":"s Buech","be":"ds Buech","example":{"zh":"S Buech isch uf Siite zää offe.","be":"Ds Buech isch uf Syte zäh offe.","de":"Das Buch ist auf Seite zehn aufgeschlagen."}},{"id":"w-a1-schule-06","de":"die Seite","zh":"d Siite","be":"d Syte","example":{"zh":"S Buech isch uf Siite zää offe.","be":"Ds Buech isch uf Syte zäh offe.","de":"Das Buch ist auf Seite zehn aufgeschlagen."}},{"id":"w-a1-schule-07","de":"die Lehrerin","zh":"d Lehrerin","be":"d Lehrerin","example":{"zh":"D Lehrerin erchlärt mer d Uufgab.","be":"D Lehrerin erklärt mer d Ufgab.","de":"Die Lehrerin erklärt mir die Aufgabe."}},{"id":"w-a1-schule-08","de":"erklären","zh":"erchläre","be":"erkläre","example":{"zh":"D Lehrerin erchlärt mer d Uufgab.","be":"D Lehrerin erklärt mer d Ufgab.","de":"Die Lehrerin erklärt mir die Aufgabe."}},{"id":"w-a1-schule-09","de":"die Pause","zh":"d Pause","be":"d Pouse","example":{"zh":"I de Pause spielemer dusse.","be":"I dr Pouse spile mer dusse.","de":"In der Pause spielen wir draussen."}},{"id":"w-a1-schule-10","de":"spielen","zh":"spiele","be":"spile","example":{"zh":"I de Pause spielemer dusse.","be":"I dr Pouse spile mer dusse.","de":"In der Pause spielen wir draussen."}}]},{"id":"a1-sprache","level":"A1","topic":"Im Sprachkurs","task":"Bitte darum, ein Wort langsamer zu wiederholen.","partner":{"zh":"Häsch s Wort verstande?","be":"Hesch ds Wort verstande?"},"reply":{"zh":"Näi, chasch es na mal langsam säge?","be":"Nei, chasch es no mau langsam säge?"},"cards":[{"id":"w-a1-sprache-01","de":"die Sprache","zh":"d Spraach","be":"d Sprach","example":{"zh":"Weli Spraach wotsch leere?","be":"Weli Sprach wosch lehre?","de":"Welche Sprache willst du lernen?"}},{"id":"w-a1-sprache-02","de":"lernen","zh":"leere","be":"lehre","example":{"zh":"Weli Spraach wotsch leere?","be":"Weli Sprach wosch lehre?","de":"Welche Sprache willst du lernen?"}},{"id":"w-a1-sprache-03","de":"das Wort","zh":"s Wort","be":"ds Wort","example":{"zh":"Das Wort verstaan ich nöd.","be":"Das Wort verstah i nid.","de":"Dieses Wort verstehe ich nicht."}},{"id":"w-a1-sprache-04","de":"verstehen","zh":"verstaa","be":"verstah","example":{"zh":"Das Wort verstaan ich nöd.","be":"Das Wort verstah i nid.","de":"Dieses Wort verstehe ich nicht."}},{"id":"w-a1-sprache-05","de":"der Satz","zh":"de Satz","be":"dr Satz","example":{"zh":"Chasch de Satz widerhole?","be":"Chasch dr Satz widerhole?","de":"Kannst du den Satz wiederholen?"}},{"id":"w-a1-sprache-06","de":"wiederholen","zh":"widerhole","be":"widerhole","example":{"zh":"Chasch de Satz widerhole?","be":"Chasch dr Satz widerhole?","de":"Kannst du den Satz wiederholen?"}},{"id":"w-a1-sprache-07","de":"langsam","zh":"langsam","be":"langsam","example":{"zh":"Chönd Si bitte langsam rede?","be":"Chöit Dihr bitte langsam rede?","de":"Können Sie bitte langsam sprechen?"}},{"id":"w-a1-sprache-08","de":"sprechen","zh":"rede","be":"rede","example":{"zh":"Chönd Si bitte langsam rede?","be":"Chöit Dihr bitte langsam rede?","de":"Können Sie bitte langsam sprechen?"}},{"id":"w-a1-sprache-09","de":"laut","zh":"luut","be":"lut","example":{"zh":"Chasch de Satz luut vorläse?","be":"Chasch dr Satz lut vorläse?","de":"Kannst du den Satz laut vorlesen?"}},{"id":"w-a1-sprache-10","de":"vorlesen","zh":"vorläse","be":"vorläse","example":{"zh":"Chasch de Satz luut vorläse?","be":"Chasch dr Satz lut vorläse?","de":"Kannst du den Satz laut vorlesen?"}}]},{"id":"a1-fragen","level":"A1","topic":"Fragen stellen","task":"Frag, wer kommt und was ihr zusammen macht.","partner":{"zh":"Ich ha öppis für moorn plant.","be":"I ha öppis für morn plant."},"reply":{"zh":"Wär chunnt und was machemer?","be":"Wär chunnt u was mache mer?"},"cards":[{"id":"w-a1-fragen-01","de":"wer","zh":"wär","be":"wär","example":{"zh":"Wär chunnt moorn mit?","be":"Wär chunnt morn mit?","de":"Wer kommt morgen mit?"}},{"id":"w-a1-fragen-02","de":"mitkommen","zh":"mitcho","be":"mitcho","example":{"zh":"Wär chunnt moorn mit?","be":"Wär chunnt morn mit?","de":"Wer kommt morgen mit?"}},{"id":"w-a1-fragen-03","de":"was","zh":"was","be":"was","example":{"zh":"Was mached mir am Sunntig?","be":"Was mache mir am Sunntig?","de":"Was machen wir am Sonntag?"}},{"id":"w-a1-fragen-04","de":"machen","zh":"mache","be":"mache","example":{"zh":"Was mached mir am Sunntig?","be":"Was mache mir am Sunntig?","de":"Was machen wir am Sonntag?"}},{"id":"w-a1-fragen-05","de":"warum","zh":"warum","be":"warum","example":{"zh":"Warum chunsch nöd?","be":"Warum chunnsch nid?","de":"Warum kommst du nicht?"}},{"id":"w-a1-fragen-06","de":"nicht","zh":"nöd","be":"nid","example":{"zh":"Warum chunsch nöd?","be":"Warum chunnsch nid?","de":"Warum kommst du nicht?"}},{"id":"w-a1-fragen-07","de":"wie","zh":"wie","be":"wi","example":{"zh":"Wie häisst dä Ort?","be":"Wi heisst dä Ort?","de":"Wie heisst dieser Ort?"}},{"id":"w-a1-fragen-08","de":"heissen","zh":"häisse","be":"heisse","example":{"zh":"Wie häisst dä Ort?","be":"Wi heisst dä Ort?","de":"Wie heisst dieser Ort?"}},{"id":"w-a1-fragen-09","de":"wohin","zh":"wohi","be":"wohäre","example":{"zh":"Wohi gönd mir?","be":"Wohäre gö mir?","de":"Wohin gehen wir?"}},{"id":"w-a1-fragen-10","de":"gehen","zh":"gaa","be":"gah","example":{"zh":"Wohi gönd mir?","be":"Wohäre gö mir?","de":"Wohin gehen wir?"}}]},{"id":"a1-dinge","level":"A1","topic":"Wem gehört das?","task":"Ordne zwei Fundsachen den richtigen Personen zu.","partner":{"zh":"Isch das din Schirm?","be":"Isch das di Schirm?"},"reply":{"zh":"Ja, das isch min Schirm. Und das isch dis Buech.","be":"Ja, das isch mi Schirm. U das isch dis Buech."},"cards":[{"id":"w-a1-dinge-01","de":"mein Schirm","zh":"min Schirm","be":"mi Schirm","example":{"zh":"Da sind min Schirm und dis Buech.","be":"Hie si mi Schirm u dis Buech.","de":"Hier sind mein Schirm und dein Buch."}},{"id":"w-a1-dinge-02","de":"dein Buch","zh":"dis Buech","be":"dis Buech","example":{"zh":"Da sind min Schirm und dis Buech.","be":"Hie si mi Schirm u dis Buech.","de":"Hier sind mein Schirm und dein Buch."}},{"id":"w-a1-dinge-03","de":"seine Brille","zh":"sini Brülle","be":"sini Brülle","example":{"zh":"Sini Brülle liit näbed irer Uhr.","be":"Sini Brülle ligt näbe ihrer Uhr.","de":"Seine Brille liegt neben ihrer Uhr."}},{"id":"w-a1-dinge-04","de":"ihre Uhr","zh":"iri Uhr","be":"ihri Uhr","example":{"zh":"Sini Brülle liit näbed irer Uhr.","be":"Sini Brülle ligt näbe ihrer Uhr.","de":"Seine Brille liegt neben ihrer Uhr."}},{"id":"w-a1-dinge-05","de":"unser Nachbar","zh":"üse Naachber","be":"üse Nachber","example":{"zh":"Üse Naachber kännt eui Chatz.","be":"Üse Nachber kennt öii Chatz.","de":"Unser Nachbar kennt eure Katze."}},{"id":"w-a1-dinge-06","de":"eure Katze","zh":"eui Chatz","be":"öii Chatz","example":{"zh":"Üse Naachber kännt eui Chatz.","be":"Üse Nachber kennt öii Chatz.","de":"Unser Nachbar kennt eure Katze."}},{"id":"w-a1-dinge-07","de":"gehören","zh":"ghöre","be":"ghöre","example":{"zh":"Wäm ghört die Täsche da?","be":"Wäm ghört die Täsche hie?","de":"Wem gehört diese Tasche hier?"}},{"id":"w-a1-dinge-08","de":"wem","zh":"wäm","be":"wäm","example":{"zh":"Wäm ghört die Täsche da?","be":"Wäm ghört die Täsche hie?","de":"Wem gehört diese Tasche hier?"}},{"id":"w-a1-dinge-09","de":"mitnehmen","zh":"mitnäh","be":"mitnäh","example":{"zh":"Chasch alles mitnäh?","be":"Chasch aues mitnäh?","de":"Kannst du alles mitnehmen?"}},{"id":"w-a1-dinge-10","de":"alles","zh":"alles","be":"aues","example":{"zh":"Chasch alles mitnäh?","be":"Chasch aues mitnäh?","de":"Kannst du alles mitnehmen?"}}]},{"id":"a1-helfen","level":"A1","topic":"Für dich und für mich","task":"Biete Hilfe an und sag, was du tragen kannst.","partner":{"zh":"Hilfsch mer mit de Täsche?","be":"Hiufsch mer mit dr Täsche?"},"reply":{"zh":"Ja, ich chan si für dich träge.","be":"Ja, i cha se für di träge."},"cards":[{"id":"w-a1-helfen-01","de":"für mich","zh":"für mich","be":"für mi","example":{"zh":"Äis isch für mich und äis für dich.","be":"Eis isch für mi u eis für di.","de":"Eins ist für mich und eins für dich."}},{"id":"w-a1-helfen-02","de":"für dich","zh":"für dich","be":"für di","example":{"zh":"Äis isch für mich und äis für dich.","be":"Eis isch für mi u eis für di.","de":"Eins ist für mich und eins für dich."}},{"id":"w-a1-helfen-03","de":"helfen","zh":"hälfe","be":"häufe","example":{"zh":"Mir hälfed enand.","be":"Mir häufe enang.","de":"Wir helfen einander."}},{"id":"w-a1-helfen-04","de":"einander","zh":"enand","be":"enang","example":{"zh":"Mir hälfed enand.","be":"Mir häufe enang.","de":"Wir helfen einander."}},{"id":"w-a1-helfen-05","de":"ihr (Mehrzahl)","zh":"ihr","be":"dir","example":{"zh":"Wie lang bliibed ihr?","be":"Wi lang blybet dir?","de":"Wie lange bleibt ihr?"}},{"id":"w-a1-helfen-06","de":"bleiben","zh":"bliibe","be":"blybe","example":{"zh":"Wie lang bliibed ihr?","be":"Wi lang blybet dir?","de":"Wie lange bleibt ihr?"}},{"id":"w-a1-helfen-07","de":"bei uns","zh":"bi eus","be":"bi üs","example":{"zh":"Ässed mir bi eus oder bi eu?","be":"Ässe mir bi üs oder bi öich?","de":"Essen wir bei uns oder bei euch?"}},{"id":"w-a1-helfen-08","de":"bei euch","zh":"bi eu","be":"bi öich","example":{"zh":"Ässed mir bi eus oder bi eu?","be":"Ässe mir bi üs oder bi öich?","de":"Essen wir bei uns oder bei euch?"}},{"id":"w-a1-helfen-09","de":"tragen","zh":"träge","be":"träge","example":{"zh":"D Täsche isch z schwäär zum Träge.","be":"D Täsche isch z schwär zum Träge.","de":"Die Tasche ist zu schwer zum Tragen."}},{"id":"w-a1-helfen-10","de":"schwer","zh":"schwäär","be":"schwär","example":{"zh":"D Täsche isch z schwäär zum Träge.","be":"D Täsche isch z schwär zum Träge.","de":"Die Tasche ist zu schwer zum Tragen."}}]},{"id":"a1-paket","level":"A1","topic":"Am Postschalter","task":"Sag, was du verschicken willst, und frag nach einer Briefmarke.","partner":{"zh":"Grüezi, was cha ich für Si tue?","be":"Grüessech, was cha ni für Öich tue?"},"reply":{"zh":"Ich möcht das Paket verschicke. Händ Si au Briefmarke?","be":"I möcht das Paket verschicke. Heit Dihr ou Briefmarke?"},"cards":[{"id":"w-a1-paket-01","de":"der Brief","zh":"de Brief","be":"dr Brief","example":{"zh":"Ich schriibe em Grosi en Brief.","be":"I schrybe em Grosi e Brief.","de":"Ich schreibe der Grossmutter einen Brief."}},{"id":"w-a1-paket-02","de":"schreiben","zh":"schriibe","be":"schrybe","example":{"zh":"Ich schriibe em Grosi en Brief.","be":"I schrybe em Grosi e Brief.","de":"Ich schreibe der Grossmutter einen Brief."}},{"id":"w-a1-paket-03","de":"die Postkarte","zh":"d Poschtcharte","be":"d Poschtcharte","example":{"zh":"Uf de Poschtcharte fählt d Briefmarke.","be":"Uf dr Poschtcharte fählt d Briefmarke.","de":"Auf der Postkarte fehlt die Briefmarke."}},{"id":"w-a1-paket-04","de":"die Briefmarke","zh":"d Briefmarke","be":"d Briefmarke","example":{"zh":"Uf de Poschtcharte fählt d Briefmarke.","be":"Uf dr Poschtcharte fählt d Briefmarke.","de":"Auf der Postkarte fehlt die Briefmarke."}},{"id":"w-a1-paket-05","de":"der Umschlag","zh":"s Couvert","be":"ds Couvert","example":{"zh":"Chasch s Couvert zuechläbe?","be":"Chasch ds Couvert zuechläbe?","de":"Kannst du den Umschlag zukleben?"}},{"id":"w-a1-paket-06","de":"zukleben","zh":"zuechläbe","be":"zuechläbe","example":{"zh":"Chasch s Couvert zuechläbe?","be":"Chasch ds Couvert zuechläbe?","de":"Kannst du den Umschlag zukleben?"}},{"id":"w-a1-paket-07","de":"die Postleitzahl","zh":"d Poschtleitzahl","be":"d Poschtleitzau","example":{"zh":"Ich ha d Poschtleitzahl vergässe.","be":"I ha d Poschtleitzau vergässe.","de":"Ich habe die Postleitzahl vergessen."}},{"id":"w-a1-paket-08","de":"vergessen","zh":"vergässe","be":"vergässe","example":{"zh":"Ich ha d Poschtleitzahl vergässe.","be":"I ha d Poschtleitzau vergässe.","de":"Ich habe die Postleitzahl vergessen."}},{"id":"w-a1-paket-09","de":"das Paket","zh":"s Paket","be":"ds Paket","example":{"zh":"Ich möcht es Paket verschicke.","be":"I möcht es Paket verschicke.","de":"Ich möchte ein Paket verschicken."}},{"id":"w-a1-paket-10","de":"verschicken","zh":"verschicke","be":"verschicke","example":{"zh":"Ich möcht es Paket verschicke.","be":"I möcht es Paket verschicke.","de":"Ich möchte ein Paket verschicken."}}]},{"id":"a1-anruf","level":"A1","topic":"Ein kurzer Anruf","task":"Sag, dass du gerade keine Zeit hast, und kündige einen Rückruf an.","partner":{"zh":"Häsch grad Ziit zum Telefoniere?","be":"Hesch grad Zyt zum Telefoniere?"},"reply":{"zh":"Jetzt nöd. Ich lüüt der am Abig zrugg.","be":"Itz nid. I lüte der am Aabe zrügg."},"cards":[{"id":"w-a1-anruf-01","de":"die Telefonnummer","zh":"d Telefonnummere","be":"d Telefonnummere","example":{"zh":"Chönd Si mer Iri Telefonnummere gää?","be":"Chöit Dihr mer Öii Telefonnummere gäh?","de":"Können Sie mir Ihre Telefonnummer geben?"}},{"id":"w-a1-anruf-02","de":"geben","zh":"gää","be":"gäh","example":{"zh":"Chönd Si mer Iri Telefonnummere gää?","be":"Chöit Dihr mer Öii Telefonnummere gäh?","de":"Können Sie mir Ihre Telefonnummer geben?"}},{"id":"w-a1-anruf-03","de":"das Handy","zh":"s Handy","be":"ds Handy","example":{"zh":"Stell dis Handy bitte ab.","be":"Steu dis Handy bitte ab.","de":"Stell dein Handy bitte ab."}},{"id":"w-a1-anruf-04","de":"abstellen","zh":"abstelle","be":"abstelle","example":{"zh":"Stell dis Handy bitte ab.","be":"Steu dis Handy bitte ab.","de":"Stell dein Handy bitte ab."}},{"id":"w-a1-anruf-05","de":"anrufen","zh":"aalüüte","be":"alüte","example":{"zh":"Ich lüüt der spööter aa.","be":"I lüte der spöter a.","de":"Ich rufe dich später an."}},{"id":"w-a1-anruf-06","de":"später","zh":"spööter","be":"spöter","example":{"zh":"Ich lüüt der spööter aa.","be":"I lüte der spöter a.","de":"Ich rufe dich später an."}},{"id":"w-a1-anruf-07","de":"die Nachricht","zh":"d Nachricht","be":"d Nachricht","example":{"zh":"Ich schicke der e Nachricht.","be":"I schicke der e Nachricht.","de":"Ich schicke dir eine Nachricht."}},{"id":"w-a1-anruf-08","de":"schicken","zh":"schicke","be":"schicke","example":{"zh":"Ich schicke der e Nachricht.","be":"I schicke der e Nachricht.","de":"Ich schicke dir eine Nachricht."}},{"id":"w-a1-anruf-09","de":"zurückrufen","zh":"zrugglüüte","be":"zrügglüte","example":{"zh":"Ich lüüt der grad nachhär zrugg.","be":"I lüte der grad dernaa zrügg.","de":"Ich rufe dich gleich danach zurück."}},{"id":"w-a1-anruf-10","de":"gleich danach","zh":"grad nachhär","be":"grad dernaa","example":{"zh":"Ich lüüt der grad nachhär zrugg.","be":"I lüte der grad dernaa zrügg.","de":"Ich rufe dich gleich danach zurück."}}]},{"id":"a1-koerper","level":"A1","topic":"Von Kopf bis Fuss","task":"Stell dir vor, du zeichnest ein Gesicht. Nenne zwei Teile, die noch fehlen.","partner":{"zh":"Was fählt na uf dinere Zeichnig?","be":"Was fählt no uf dire Zeichnig?"},"reply":{"zh":"Es fählt na es Aug und es Ohr.","be":"Es fählt no es Oug u nes Ohr."},"cards":[{"id":"w-a1-koerper-01","de":"der Kopf","zh":"de Chopf","be":"dr Chopf","example":{"zh":"Ich ha es graus Haar uf em Chopf.","be":"I ha es graus Haar uf em Chopf.","de":"Ich habe ein graues Haar auf dem Kopf."}},{"id":"w-a1-koerper-02","de":"das Haar","zh":"s Haar","be":"ds Haar","example":{"zh":"Ich ha es graus Haar uf em Chopf.","be":"I ha es graus Haar uf em Chopf.","de":"Ich habe ein graues Haar auf dem Kopf."}},{"id":"w-a1-koerper-03","de":"das Auge","zh":"s Aug","be":"ds Oug","example":{"zh":"D Chatz hät grüeni Auge und schwarzi Ohre.","be":"D Chatz het grüeni Ouge u schwarzi Ohre.","de":"Die Katze hat grüne Augen und schwarze Ohren."}},{"id":"w-a1-koerper-04","de":"das Ohr","zh":"s Ohr","be":"ds Ohr","example":{"zh":"D Chatz hät grüeni Auge und schwarzi Ohre.","be":"D Chatz het grüeni Ouge u schwarzi Ohre.","de":"Die Katze hat grüne Augen und schwarze Ohren."}},{"id":"w-a1-koerper-05","de":"die Nase","zh":"d Nase","be":"d Nase","example":{"zh":"Ich zeichne d Nase und s Muul.","be":"I zeichne d Nase u ds Muul.","de":"Ich zeichne die Nase und den Mund."}},{"id":"w-a1-koerper-06","de":"der Mund","zh":"s Muul","be":"ds Muul","example":{"zh":"Ich zeichne d Nase und s Muul.","be":"I zeichne d Nase u ds Muul.","de":"Ich zeichne die Nase und den Mund."}},{"id":"w-a1-koerper-07","de":"die Hand","zh":"d Hand","be":"d Hang","example":{"zh":"A de Hand han ich föif Finger.","be":"A dr Hang han i füf Finger.","de":"An der Hand habe ich fünf Finger."}},{"id":"w-a1-koerper-08","de":"der Finger","zh":"de Finger","be":"dr Finger","example":{"zh":"A de Hand han ich föif Finger.","be":"A dr Hang han i füf Finger.","de":"An der Hand habe ich fünf Finger."}},{"id":"w-a1-koerper-09","de":"das Bein","zh":"s Bäi","be":"ds Bei","example":{"zh":"Tuet s Bäi wee oder de Fuess?","be":"Tuet ds Bei weh oder dr Fuess?","de":"Tut das Bein weh oder der Fuss?"}},{"id":"w-a1-koerper-10","de":"der Fuss","zh":"de Fuess","be":"dr Fuess","example":{"zh":"Tuet s Bäi wee oder de Fuess?","be":"Tuet ds Bei weh oder dr Fuess?","de":"Tut das Bein weh oder der Fuss?"}}]},{"id":"a1-krank","level":"A1","topic":"Heute bin ich krank","task":"Sag, wie es dir geht und warum du zu Hause bleibst.","partner":{"zh":"Chunsch hüt go schaffe?","be":"Chunnsch hütt ga schaffe?"},"reply":{"zh":"Näi, ich ha Fieber und bliibe dihäi.","be":"Nei, i ha Fieber u blybe dehei."},"cards":[{"id":"w-a1-krank-01","de":"krank","zh":"chrank","be":"chrank","example":{"zh":"Ich bi chrank und bliibe dihäi.","be":"I bi chrank u blybe dehei.","de":"Ich bin krank und bleibe zu Hause."}},{"id":"w-a1-krank-02","de":"zu Hause","zh":"dihäi","be":"dehei","example":{"zh":"Ich bi chrank und bliibe dihäi.","be":"I bi chrank u blybe dehei.","de":"Ich bin krank und bleibe zu Hause."}},{"id":"w-a1-krank-03","de":"der Husten","zh":"de Hueschte","be":"dr Hueschte","example":{"zh":"Ich ha Hueschte und Pfnüsel.","be":"I ha Hueschte u Schnupfe.","de":"Ich habe Husten und Schnupfen."}},{"id":"w-a1-krank-04","de":"der Schnupfen","zh":"de Pfnüsel","be":"dr Schnupfe","example":{"zh":"Ich ha Hueschte und Pfnüsel.","be":"I ha Hueschte u Schnupfe.","de":"Ich habe Husten und Schnupfen."}},{"id":"w-a1-krank-05","de":"das Fieber","zh":"s Fieber","be":"ds Fieber","example":{"zh":"Ich muess Fieber mässe.","be":"I muess Fieber mässe.","de":"Ich muss Fieber messen."}},{"id":"w-a1-krank-06","de":"messen","zh":"mässe","be":"mässe","example":{"zh":"Ich muess Fieber mässe.","be":"I muess Fieber mässe.","de":"Ich muss Fieber messen."}},{"id":"w-a1-krank-07","de":"der Bauch","zh":"de Buuch","be":"dr Buuch","example":{"zh":"Min Buuch tuet wee.","be":"Mi Buuch tuet weh.","de":"Mein Bauch tut weh."}},{"id":"w-a1-krank-08","de":"wehtun","zh":"wee tue","be":"weh tue","example":{"zh":"Min Buuch tuet wee.","be":"Mi Buuch tuet weh.","de":"Mein Bauch tut weh."}},{"id":"w-a1-krank-09","de":"die Kopfschmerzen","zh":"s Chopfwee","be":"ds Chopfweh","example":{"zh":"Ich ha sit geschter Chopfwee.","be":"I ha sit geschter Chopfweh.","de":"Ich habe seit gestern Kopfschmerzen."}},{"id":"w-a1-krank-10","de":"seit gestern","zh":"sit geschter","be":"sit geschter","example":{"zh":"Ich ha sit geschter Chopfwee.","be":"I ha sit geschter Chopfweh.","de":"Ich habe seit gestern Kopfschmerzen."}}]},{"id":"a1-praxis","level":"A1","topic":"In der Praxis","task":"Bitte um einen Termin und nenne den Grund dafür.","partner":{"zh":"Was fählt Ine?","be":"Was fählt Öich?"},"reply":{"zh":"Ich ha Halswee. Hät d Ärztin hüt na en Termin frei?","be":"I ha Hausweh. Het d Ärztin hütt no e Termin frei?"},"cards":[{"id":"w-a1-praxis-01","de":"die Ärztin","zh":"d Ärztin","be":"d Ärztin","example":{"zh":"D Ärztin untersucht min Hals.","be":"D Ärztin ungersuecht mi Haus.","de":"Die Ärztin untersucht meinen Hals."}},{"id":"w-a1-praxis-02","de":"untersuchen","zh":"untersueche","be":"ungersueche","example":{"zh":"D Ärztin untersucht min Hals.","be":"D Ärztin ungersuecht mi Haus.","de":"Die Ärztin untersucht meinen Hals."}},{"id":"w-a1-praxis-03","de":"die Praxis","zh":"d Praxis","be":"d Praxis","example":{"zh":"D Praxis isch am Friitig zue.","be":"D Praxis isch am Frytig zue.","de":"Die Praxis ist am Freitag geschlossen."}},{"id":"w-a1-praxis-04","de":"geschlossen","zh":"zue","be":"zue","example":{"zh":"D Praxis isch am Friitig zue.","be":"D Praxis isch am Frytig zue.","de":"Die Praxis ist am Freitag geschlossen."}},{"id":"w-a1-praxis-05","de":"die Versichertenkarte","zh":"d Chrankekassecharte","be":"d Chrankekassecharte","example":{"zh":"Händ Si d Chrankekassecharte debii?","be":"Heit Dihr d Chrankekassecharte derby?","de":"Haben Sie die Versichertenkarte dabei?"}},{"id":"w-a1-praxis-06","de":"dabeihaben","zh":"debii haa","be":"derby ha","example":{"zh":"Händ Si d Chrankekassecharte debii?","be":"Heit Dihr d Chrankekassecharte derby?","de":"Haben Sie die Versichertenkarte dabei?"}},{"id":"w-a1-praxis-07","de":"das Wartezimmer","zh":"s Wartezimmer","be":"ds Wartezimmer","example":{"zh":"Nähmed Si bitte im Wartezimmer Platz.","be":"Nähmet bitte im Wartezimmer Platz.","de":"Nehmen Sie bitte im Wartezimmer Platz."}},{"id":"w-a1-praxis-08","de":"Platz nehmen","zh":"Platz näh","be":"Platz näh","example":{"zh":"Nähmed Si bitte im Wartezimmer Platz.","be":"Nähmet bitte im Wartezimmer Platz.","de":"Nehmen Sie bitte im Wartezimmer Platz."}},{"id":"w-a1-praxis-09","de":"die Apotheke","zh":"d Apothek","be":"d Apothek","example":{"zh":"Ich gang mit em Rezäpt i d Apothek.","be":"I ga mit em Rezäpt i d Apothek.","de":"Ich gehe mit dem Rezept in die Apotheke."}},{"id":"w-a1-praxis-10","de":"das Rezept","zh":"s Rezäpt","be":"ds Rezäpt","example":{"zh":"Ich gang mit em Rezäpt i d Apothek.","be":"I ga mit em Rezäpt i d Apothek.","de":"Ich gehe mit dem Rezept in die Apotheke."}}]},{"id":"a1-wetter","level":"A1","topic":"Sonne oder Regen?","task":"Beschreibe das Wetter und sag, was du mitnimmst.","partner":{"zh":"Wie isch s Wätter bi dir?","be":"Wi isch ds Wätter bi dir?"},"reply":{"zh":"Es rägnet. Ich nimm en Schirm mit.","be":"Es rägnet. I nime e Schirm mit."},"cards":[{"id":"w-a1-wetter-01","de":"die Sonne","zh":"d Sunne","be":"d Sunne","example":{"zh":"Hüt schiint d Sunne.","be":"Hütt schynt d Sunne.","de":"Heute scheint die Sonne."}},{"id":"w-a1-wetter-02","de":"scheinen","zh":"schiine","be":"schyne","example":{"zh":"Hüt schiint d Sunne.","be":"Hütt schynt d Sunne.","de":"Heute scheint die Sonne."}},{"id":"w-a1-wetter-03","de":"die Wolke","zh":"d Wulche","be":"d Wouke","example":{"zh":"Am Himmel häts kei Wulche.","be":"Am Himu hets ke Wouke.","de":"Am Himmel hat es keine Wolken."}},{"id":"w-a1-wetter-04","de":"der Himmel","zh":"de Himmel","be":"dr Himu","example":{"zh":"Am Himmel häts kei Wulche.","be":"Am Himu hets ke Wouke.","de":"Am Himmel hat es keine Wolken."}},{"id":"w-a1-wetter-05","de":"regnen","zh":"rägne","be":"rägne","example":{"zh":"Es rägnet. Wo isch de Rägeschirm?","be":"Es rägnet. Wo isch dr Rägeschirm?","de":"Es regnet. Wo ist der Regenschirm?"}},{"id":"w-a1-wetter-06","de":"der Regenschirm","zh":"de Rägeschirm","be":"dr Rägeschirm","example":{"zh":"Es rägnet. Wo isch de Rägeschirm?","be":"Es rägnet. Wo isch dr Rägeschirm?","de":"Es regnet. Wo ist der Regenschirm?"}},{"id":"w-a1-wetter-07","de":"der Wind","zh":"de Wind","be":"dr Wind","example":{"zh":"De Wind isch da obe starch.","be":"Dr Wind isch hie obe starch.","de":"Der Wind ist hier oben stark."}},{"id":"w-a1-wetter-08","de":"stark","zh":"starch","be":"starch","example":{"zh":"De Wind isch da obe starch.","be":"Dr Wind isch hie obe starch.","de":"Der Wind ist hier oben stark."}},{"id":"w-a1-wetter-09","de":"der Schnee","zh":"de Schnee","be":"dr Schnee","example":{"zh":"Uf de Bärge liit Schnee.","be":"Uf de Bärge ligt Schnee.","de":"Auf den Bergen liegt Schnee."}},{"id":"w-a1-wetter-10","de":"liegen","zh":"lige","be":"lige","example":{"zh":"Uf de Bärge liit Schnee.","be":"Uf de Bärge ligt Schnee.","de":"Auf den Bergen liegt Schnee."}}]},{"id":"a1-ferien","level":"A1","topic":"Für die Ferien packen","task":"Sag, wohin du fährst und was du einpackst.","partner":{"zh":"Wo gasch i d Ferie?","be":"Wo geisch i d Ferie?"},"reply":{"zh":"As Meer. Ich pack mini Badehose ii.","be":"Ads Meer. I packe mini Badhose y."},"cards":[{"id":"w-a1-ferien-01","de":"die Ferien","zh":"d Ferie","be":"d Ferie","example":{"zh":"Mir fahred i de Ferie as Meer.","be":"Mir fahre i de Ferie ads Meer.","de":"Wir fahren in den Ferien ans Meer."}},{"id":"w-a1-ferien-02","de":"das Meer","zh":"s Meer","be":"ds Meer","example":{"zh":"Mir fahred i de Ferie as Meer.","be":"Mir fahre i de Ferie ads Meer.","de":"Wir fahren in den Ferien ans Meer."}},{"id":"w-a1-ferien-03","de":"der Koffer","zh":"de Koffer","be":"dr Koffer","example":{"zh":"Ich packe min Koffer.","be":"I packe mi Koffer.","de":"Ich packe meinen Koffer."}},{"id":"w-a1-ferien-04","de":"packen","zh":"packe","be":"packe","example":{"zh":"Ich packe min Koffer.","be":"I packe mi Koffer.","de":"Ich packe meinen Koffer."}},{"id":"w-a1-ferien-05","de":"der Pass","zh":"de Pass","be":"dr Pass","example":{"zh":"Isch din Pass na gültig?","be":"Isch di Pass no güutig?","de":"Ist dein Pass noch gültig?"}},{"id":"w-a1-ferien-06","de":"gültig","zh":"gültig","be":"güutig","example":{"zh":"Isch din Pass na gültig?","be":"Isch di Pass no güutig?","de":"Ist dein Pass noch gültig?"}},{"id":"w-a1-ferien-07","de":"die Badehose","zh":"d Badehose","be":"d Badhose","example":{"zh":"Häsch d Badehose iipackt?","be":"Hesch d Badhose ypackt?","de":"Hast du die Badehose eingepackt?"}},{"id":"w-a1-ferien-08","de":"einpacken","zh":"iipacke","be":"ypacke","example":{"zh":"Häsch d Badehose iipackt?","be":"Hesch d Badhose ypackt?","de":"Hast du die Badehose eingepackt?"}},{"id":"w-a1-ferien-09","de":"die Sonnenbrille","zh":"d Sunnebrülle","be":"d Sunnebrülle","example":{"zh":"Bruuchsch dini Sunnebrülle na?","be":"Bruuchsch dini Sunnebrülle no?","de":"Brauchst du deine Sonnenbrille noch?"}},{"id":"w-a1-ferien-10","de":"brauchen","zh":"bruuche","be":"bruuche","example":{"zh":"Bruuchsch dini Sunnebrülle na?","be":"Bruuchsch dini Sunnebrülle no?","de":"Brauchst du deine Sonnenbrille noch?"}}]},{"id":"a1-ausflug","level":"A1","topic":"Ein Tag am See","task":"Schlage einen Ausflug vor und sag, wo ihr essen könnt.","partner":{"zh":"Was wämmer am Sunntig mache?","be":"Was wei mer am Sunntig mache?"},"reply":{"zh":"Gömmer a See? Mir chönd am Ufer picknicke.","be":"Gö mer a See? Mir chöi am Ufer picknicke."},"cards":[{"id":"w-a1-ausflug-01","de":"der Ausflug","zh":"de Uusflug","be":"dr Usflug","example":{"zh":"Mir mached en Uusflug a See.","be":"Mir mache ne Usflug a See.","de":"Wir machen einen Ausflug an den See."}},{"id":"w-a1-ausflug-02","de":"der See","zh":"de See","be":"dr See","example":{"zh":"Mir mached en Uusflug a See.","be":"Mir mache ne Usflug a See.","de":"Wir machen einen Ausflug an den See."}},{"id":"w-a1-ausflug-03","de":"das Ufer","zh":"s Ufer","be":"ds Ufer","example":{"zh":"Am Ufer häts es Bänkli.","be":"Am Ufer hets es Bänkli.","de":"Am Ufer steht eine Sitzbank."}},{"id":"w-a1-ausflug-04","de":"die Sitzbank","zh":"s Bänkli","be":"ds Bänkli","example":{"zh":"Am Ufer häts es Bänkli.","be":"Am Ufer hets es Bänkli.","de":"Am Ufer steht eine Sitzbank."}},{"id":"w-a1-ausflug-05","de":"das Schiff","zh":"s Schiff","be":"ds Schiff","example":{"zh":"S Schiff isch na im Hafe.","be":"Ds Schiff isch no im Hafe.","de":"Das Schiff ist noch im Hafen."}},{"id":"w-a1-ausflug-06","de":"der Hafen","zh":"de Hafe","be":"dr Hafe","example":{"zh":"S Schiff isch na im Hafe.","be":"Ds Schiff isch no im Hafe.","de":"Das Schiff ist noch im Hafen."}},{"id":"w-a1-ausflug-07","de":"die Wiese","zh":"d Wise","be":"d Matte","example":{"zh":"Mir picknicked uf de Wise.","be":"Mir picknicke uf dr Matte.","de":"Wir picknicken auf der Wiese."}},{"id":"w-a1-ausflug-08","de":"picknicken","zh":"picknicke","be":"picknicke","example":{"zh":"Mir picknicked uf de Wise.","be":"Mir picknicke uf dr Matte.","de":"Wir picknicken auf der Wiese."}},{"id":"w-a1-ausflug-09","de":"der Baum","zh":"de Baum","be":"dr Boum","example":{"zh":"Dä Baum git vil Schatte.","be":"Dä Boum git viu Schatte.","de":"Dieser Baum spendet viel Schatten."}},{"id":"w-a1-ausflug-10","de":"der Schatten","zh":"de Schatte","be":"dr Schatte","example":{"zh":"Dä Baum git vil Schatte.","be":"Dä Boum git viu Schatte.","de":"Dieser Baum spendet viel Schatten."}}]},{"id":"a1-tiere","level":"A1","topic":"Auf dem Bauernhof","task":"Nenne zwei Tiere und sag, wo du sie siehst.","partner":{"zh":"Weli Tier gsehsch uf de Wise?","be":"Weli Tier gsehsch uf dr Matte?"},"reply":{"zh":"Uf de Wise gseh ich e Chue und es Ross.","be":"Uf dr Matte gseh i ne Chue u nes Ross."},"cards":[{"id":"w-a1-tiere-01","de":"die Kuh","zh":"d Chue","be":"d Chue","example":{"zh":"D Chue staat näbed em Ross.","be":"D Chue steit näbe em Ross.","de":"Die Kuh steht neben dem Pferd."}},{"id":"w-a1-tiere-02","de":"das Pferd","zh":"s Ross","be":"ds Ross","example":{"zh":"D Chue staat näbed em Ross.","be":"D Chue steit näbe em Ross.","de":"Die Kuh steht neben dem Pferd."}},{"id":"w-a1-tiere-03","de":"das Schaf","zh":"s Schaaf","be":"ds Schaf","example":{"zh":"D Geiss und s Schaaf frässed Gras.","be":"D Geiss u ds Schaf frässe Gras.","de":"Die Ziege und das Schaf fressen Gras."}},{"id":"w-a1-tiere-04","de":"die Ziege","zh":"d Geiss","be":"d Geiss","example":{"zh":"D Geiss und s Schaaf frässed Gras.","be":"D Geiss u ds Schaf frässe Gras.","de":"Die Ziege und das Schaf fressen Gras."}},{"id":"w-a1-tiere-05","de":"das Huhn","zh":"s Huehn","be":"ds Huehn","example":{"zh":"Wo hät s Huehn s Ei gleit?","be":"Wo het ds Huehn ds Ei gleit?","de":"Wo hat das Huhn das Ei gelegt?"}},{"id":"w-a1-tiere-06","de":"legen","zh":"lege","be":"lege","example":{"zh":"Wo hät s Huehn s Ei gleit?","be":"Wo het ds Huehn ds Ei gleit?","de":"Wo hat das Huhn das Ei gelegt?"}},{"id":"w-a1-tiere-07","de":"der Vogel","zh":"de Vogel","be":"dr Vogu","example":{"zh":"De Vogel flügt uf de Baum.","be":"Dr Vogu flügt uf e Boum.","de":"Der Vogel fliegt auf den Baum."}},{"id":"w-a1-tiere-08","de":"fliegen","zh":"flüüge","be":"flüge","example":{"zh":"De Vogel flügt uf de Baum.","be":"Dr Vogu flügt uf e Boum.","de":"Der Vogel fliegt auf den Baum."}},{"id":"w-a1-tiere-09","de":"das Kaninchen","zh":"s Chüngeli","be":"ds Chüngeli","example":{"zh":"S Chüngeli isch im Stall.","be":"Ds Chüngeli isch im Stau.","de":"Das Kaninchen ist im Stall."}},{"id":"w-a1-tiere-10","de":"der Stall","zh":"de Stall","be":"dr Stau","example":{"zh":"S Chüngeli isch im Stall.","be":"Ds Chüngeli isch im Stau.","de":"Das Kaninchen ist im Stall."}}]},{"id":"a1-sport","level":"A1","topic":"Auf dem Sportplatz","task":"Frag, wer mitspielt und wer den Ball mitbringt.","partner":{"zh":"Mir spieled hüt Fuessball.","be":"Mir spile hütt Fuessbau."},"reply":{"zh":"Wär spielt mit? Und wär bringt de Ball mit?","be":"Wär spilt mit? U wär bringt dr Bau mit?"},"cards":[{"id":"w-a1-sport-01","de":"der Fussball (Sport)","zh":"de Fuessball","be":"dr Fuessbau","example":{"zh":"Dörf ich bim Fuessball mitspiele?","be":"Darf i bim Fuessbau mitspile?","de":"Darf ich beim Fussball mitspielen?"}},{"id":"w-a1-sport-02","de":"mitspielen","zh":"mitspiele","be":"mitspile","example":{"zh":"Dörf ich bim Fuessball mitspiele?","be":"Darf i bim Fuessbau mitspile?","de":"Darf ich beim Fussball mitspielen?"}},{"id":"w-a1-sport-03","de":"der Ball","zh":"de Ball","be":"dr Bau","example":{"zh":"Rüer mer de Ball zue!","be":"Wirf mer dr Bau zue!","de":"Wirf mir den Ball zu!"}},{"id":"w-a1-sport-04","de":"werfen","zh":"rüere","be":"wärfe","example":{"zh":"Rüer mer de Ball zue!","be":"Wirf mer dr Bau zue!","de":"Wirf mir den Ball zu!"}},{"id":"w-a1-sport-05","de":"rennen","zh":"ränne","be":"ränne","example":{"zh":"Wie schnäll chasch ränne?","be":"Wi schnäu chasch ränne?","de":"Wie schnell kannst du rennen?"}},{"id":"w-a1-sport-06","de":"schnell","zh":"schnäll","be":"schnäu","example":{"zh":"Wie schnäll chasch ränne?","be":"Wi schnäu chasch ränne?","de":"Wie schnell kannst du rennen?"}},{"id":"w-a1-sport-07","de":"das Tor","zh":"s Tor","be":"ds Tor","example":{"zh":"Wär hät s erschte Tor gschosse?","be":"Wär het ds erschte Tor gschosse?","de":"Wer hat das erste Tor geschossen?"}},{"id":"w-a1-sport-08","de":"schiessen","zh":"schüsse","be":"schiesse","example":{"zh":"Wär hät s erschte Tor gschosse?","be":"Wär het ds erschte Tor gschosse?","de":"Wer hat das erste Tor geschossen?"}},{"id":"w-a1-sport-09","de":"die Mannschaft","zh":"d Mannschaft","be":"d Mannschaft","example":{"zh":"Üsi Mannschaft hät gwunne.","be":"Üsi Mannschaft het gwunne.","de":"Unsere Mannschaft hat gewonnen."}},{"id":"w-a1-sport-10","de":"gewinnen","zh":"gwinne","be":"gwinne","example":{"zh":"Üsi Mannschaft hät gwunne.","be":"Üsi Mannschaft het gwunne.","de":"Unsere Mannschaft hat gewonnen."}}]},{"id":"a1-bitte","level":"A1","topic":"Eine kleine Bitte","task":"Bitte um Erlaubnis, dich ans Fenster zu setzen.","partner":{"zh":"Wotsch da anehocke?","be":"Wosch hie härehocke?"},"reply":{"zh":"Dörf ich lieber ans Fänschter sitze?","be":"Darf i lieber ads Fänschter sitze?"},"cards":[{"id":"w-a1-bitte-01","de":"dürfen","zh":"dörfe","be":"dürfe","example":{"zh":"Dörf ich da sitze?","be":"Darf i hie sitze?","de":"Darf ich hier sitzen?"}},{"id":"w-a1-bitte-02","de":"sitzen","zh":"sitze","be":"sitze","example":{"zh":"Dörf ich da sitze?","be":"Darf i hie sitze?","de":"Darf ich hier sitzen?"}},{"id":"w-a1-bitte-03","de":"können","zh":"chönne","be":"chönne","example":{"zh":"Chasch s Fänschter zuemache?","be":"Chasch ds Fänschter zuemache?","de":"Kannst du das Fenster zumachen?"}},{"id":"w-a1-bitte-04","de":"zumachen","zh":"zuemache","be":"zuemache","example":{"zh":"Chasch s Fänschter zuemache?","be":"Chasch ds Fänschter zuemache?","de":"Kannst du das Fenster zumachen?"}},{"id":"w-a1-bitte-05","de":"müssen","zh":"müesse","be":"müesse","example":{"zh":"Ich muess ufs WC.","be":"I muess ufs WC.","de":"Ich muss auf die Toilette."}},{"id":"w-a1-bitte-06","de":"auf die Toilette","zh":"ufs WC","be":"ufs WC","example":{"zh":"Ich muess ufs WC.","be":"I muess ufs WC.","de":"Ich muss auf die Toilette."}},{"id":"w-a1-bitte-07","de":"sollen","zh":"sölle","be":"söue","example":{"zh":"Söll ich na en Stuel hole?","be":"Söu i no e Stueu hole?","de":"Soll ich noch einen Stuhl holen?"}},{"id":"w-a1-bitte-08","de":"holen","zh":"hole","be":"hole","example":{"zh":"Söll ich na en Stuel hole?","be":"Söu i no e Stueu hole?","de":"Soll ich noch einen Stuhl holen?"}},{"id":"w-a1-bitte-09","de":"wollen","zh":"welle","be":"wölle","example":{"zh":"Wotsch mit mir de Platz tuusche?","be":"Wosch mit mir dr Platz tuusche?","de":"Willst du mit mir den Platz tauschen?"}},{"id":"w-a1-bitte-10","de":"tauschen","zh":"tuusche","be":"tuusche","example":{"zh":"Wotsch mit mir de Platz tuusche?","be":"Wosch mit mir dr Platz tuusche?","de":"Willst du mit mir den Platz tauschen?"}}]},{"id":"a1-zusammen","level":"A1","topic":"Wer macht was?","task":"Schlag vor, wer kocht und wer Brot holt.","partner":{"zh":"Wär macht s Ässe? Wär holt Brot?","be":"Wär macht ds Ässe? Wär hout Brot?"},"reply":{"zh":"Ich choche und du holsch s Brot. Isch das guet?","be":"I choche u du housch ds Brot. Isch das guet?"},"cards":[{"id":"w-a1-zusammen-01","de":"kochen","zh":"choche","be":"choche","example":{"zh":"Ich choche hüt elläi.","be":"I choche hütt elei.","de":"Ich koche heute allein."}},{"id":"w-a1-zusammen-02","de":"allein","zh":"elläi","be":"elei","example":{"zh":"Ich choche hüt elläi.","be":"I choche hütt elei.","de":"Ich koche heute allein."}},{"id":"w-a1-zusammen-03","de":"anfangen","zh":"aafange","be":"afah","example":{"zh":"Mir fanged grad aa.","be":"Mir fah grad a.","de":"Wir fangen gleich an."}},{"id":"w-a1-zusammen-04","de":"gleich","zh":"grad","be":"grad","example":{"zh":"Mir fanged grad aa.","be":"Mir fah grad a.","de":"Wir fangen gleich an."}},{"id":"w-a1-zusammen-05","de":"aufräumen","zh":"ufruume","be":"ufrume","example":{"zh":"Ich ruume nachhär uf.","be":"I rume dernaa uf.","de":"Ich räume nachher auf."}},{"id":"w-a1-zusammen-06","de":"nachher","zh":"nachhär","be":"dernaa","example":{"zh":"Ich ruume nachhär uf.","be":"I rume dernaa uf.","de":"Ich räume nachher auf."}},{"id":"w-a1-zusammen-07","de":"abwaschen","zh":"abwäsche","be":"abwäsche","example":{"zh":"Ich wäsche ab und du tröchnisch ab.","be":"I wäsche ab u du tröchnisch ab.","de":"Ich wasche ab und du trocknest ab."}},{"id":"w-a1-zusammen-08","de":"abtrocknen","zh":"abtröchne","be":"abtröchne","example":{"zh":"Ich wäsche ab und du tröchnisch ab.","be":"I wäsche ab u du tröchnisch ab.","de":"Ich wasche ab und du trocknest ab."}},{"id":"w-a1-zusammen-09","de":"fertig","zh":"fertig","be":"fertig","example":{"zh":"Bisch bald fertig?","be":"Bisch baud fertig?","de":"Bist du bald fertig?"}},{"id":"w-a1-zusammen-10","de":"bald","zh":"bald","be":"baud","example":{"zh":"Bisch bald fertig?","be":"Bisch baud fertig?","de":"Bist du bald fertig?"}}]},{"id":"a1-laune","level":"A1","topic":"Wie fühlst du dich?","task":"Sag, wie du dich fühlst, und nenne einen Grund.","partner":{"zh":"Bisch hüt nervös?","be":"Bisch hütt nervös?"},"reply":{"zh":"Ja, ich bi nervös. Ich ha moorn e Prüefig.","be":"Ja, i bi nervös. I ha morn e Prüefig."},"cards":[{"id":"w-a1-laune-01","de":"glücklich","zh":"glücklich","be":"glücklech","example":{"zh":"Ich bi sehr glücklich da.","be":"I bi sehr glücklech hie.","de":"Ich bin sehr glücklich hier."}},{"id":"w-a1-laune-02","de":"sehr","zh":"sehr","be":"sehr","example":{"zh":"Ich bi sehr glücklich da.","be":"I bi sehr glücklech hie.","de":"Ich bin sehr glücklich hier."}},{"id":"w-a1-laune-03","de":"traurig","zh":"truurig","be":"truurig","example":{"zh":"Mängisch bin ich truurig.","be":"Mängisch bin i truurig.","de":"Manchmal bin ich traurig."}},{"id":"w-a1-laune-04","de":"manchmal","zh":"mängisch","be":"mängisch","example":{"zh":"Mängisch bin ich truurig.","be":"Mängisch bin i truurig.","de":"Manchmal bin ich traurig."}},{"id":"w-a1-laune-05","de":"nervös","zh":"nervös","be":"nervös","example":{"zh":"Vor de Prüefig bin ich nervös.","be":"Vor dr Prüefig bin i nervös.","de":"Vor der Prüfung bin ich nervös."}},{"id":"w-a1-laune-06","de":"die Prüfung","zh":"d Prüefig","be":"d Prüefig","example":{"zh":"Vor de Prüefig bin ich nervös.","be":"Vor dr Prüefig bin i nervös.","de":"Vor der Prüfung bin ich nervös."}},{"id":"w-a1-laune-07","de":"Angst haben","zh":"Angscht haa","be":"Angscht ha","example":{"zh":"Häsch Angscht im Tunkle?","be":"Hesch Angscht im Dunkle?","de":"Hast du Angst im Dunkeln?"}},{"id":"w-a1-laune-08","de":"im Dunkeln","zh":"im Tunkle","be":"im Dunkle","example":{"zh":"Häsch Angscht im Tunkle?","be":"Hesch Angscht im Dunkle?","de":"Hast du Angst im Dunkeln?"}},{"id":"w-a1-laune-09","de":"sich freuen","zh":"sich fröie","be":"sech fröie","example":{"zh":"Ich fröi mich uf din Bsuech.","be":"I fröie mi uf di Bsuech.","de":"Ich freue mich auf deinen Besuch."}},{"id":"w-a1-laune-10","de":"der Besuch","zh":"de Bsuech","be":"dr Bsuech","example":{"zh":"Ich fröi mich uf din Bsuech.","be":"I fröie mi uf di Bsuech.","de":"Ich freue mich auf deinen Besuch."}}]},{"id":"a1-fest","level":"A1","topic":"Zum Geburtstag","task":"Gratuliere und überreiche ein Geschenk.","partner":{"zh":"Schön, dass du da bisch!","be":"Schön, dass du hie bisch!"},"reply":{"zh":"Alles Gueti zum Geburtstag! Da häsch es Gschänk.","be":"Aues Guete zum Geburtstag! Hie hesch es Gschänk."},"cards":[{"id":"w-a1-fest-01","de":"gratulieren","zh":"gratuliere","be":"gratuliere","example":{"zh":"Ich gratuliere der härzlich!","be":"I gratuliere der härzlech!","de":"Ich gratuliere dir herzlich!"}},{"id":"w-a1-fest-02","de":"herzlich","zh":"härzlich","be":"härzlech","example":{"zh":"Ich gratuliere der härzlich!","be":"I gratuliere der härzlech!","de":"Ich gratuliere dir herzlich!"}},{"id":"w-a1-fest-03","de":"das Geschenk","zh":"s Gschänk","be":"ds Gschänk","example":{"zh":"Dörf ich s Gschänk uuspacke?","be":"Darf i ds Gschänk uspacke?","de":"Darf ich das Geschenk auspacken?"}},{"id":"w-a1-fest-04","de":"auspacken","zh":"uuspacke","be":"uspacke","example":{"zh":"Dörf ich s Gschänk uuspacke?","be":"Darf i ds Gschänk uspacke?","de":"Darf ich das Geschenk auspacken?"}},{"id":"w-a1-fest-05","de":"der Kuchen","zh":"de Chueche","be":"dr Chueche","example":{"zh":"Mir bached en Chueche.","be":"Mir bache ne Chueche.","de":"Wir backen einen Kuchen."}},{"id":"w-a1-fest-06","de":"backen","zh":"bache","be":"bache","example":{"zh":"Mir bached en Chueche.","be":"Mir bache ne Chueche.","de":"Wir backen einen Kuchen."}},{"id":"w-a1-fest-07","de":"die Kerze","zh":"d Cherze","be":"d Chärze","example":{"zh":"Zündsch d Cherze aa?","be":"Zündsch d Chärze a?","de":"Zündest du die Kerze an?"}},{"id":"w-a1-fest-08","de":"anzünden","zh":"aazünde","be":"azünde","example":{"zh":"Zündsch d Cherze aa?","be":"Zündsch d Chärze a?","de":"Zündest du die Kerze an?"}},{"id":"w-a1-fest-09","de":"das Fest","zh":"s Fäscht","be":"ds Fescht","example":{"zh":"Wänn gaat s Fäscht los?","be":"Wänn geit ds Fescht los?","de":"Wann geht das Fest los?"}},{"id":"w-a1-fest-10","de":"losgehen","zh":"losgaa","be":"losgah","example":{"zh":"Wänn gaat s Fäscht los?","be":"Wänn geit ds Fescht los?","de":"Wann geht das Fest los?"}}]},{"id":"a1-einladen","level":"A1","topic":"Kommst du vorbei?","task":"Nimm die Einladung an und frag, was du mitbringen kannst.","partner":{"zh":"Chunsch am Friitig zum Znacht?","be":"Chunnsch am Frytig zum Znacht?"},"reply":{"zh":"Ja, sehr gärn. Was chan ich mitbringe?","be":"Ja, sehr gärn. Was cha ni mitbringe?"},"cards":[{"id":"w-a1-einladen-01","de":"einladen","zh":"iilade","be":"ylade","example":{"zh":"Ich lade dich zum Kafi ii.","be":"I lade di zum Kafi y.","de":"Ich lade dich zum Kaffee ein."}},{"id":"w-a1-einladen-02","de":"zum Kaffee","zh":"zum Kafi","be":"zum Kafi","example":{"zh":"Ich lade dich zum Kafi ii.","be":"I lade di zum Kafi y.","de":"Ich lade dich zum Kaffee ein."}},{"id":"w-a1-einladen-03","de":"vorbeikommen","zh":"verbiicho","be":"verbycho","example":{"zh":"Chasch am Abig verbiicho?","be":"Chasch am Aabe verbycho?","de":"Kannst du am Abend vorbeikommen?"}},{"id":"w-a1-einladen-04","de":"am Abend","zh":"am Abig","be":"am Aabe","example":{"zh":"Chasch am Abig verbiicho?","be":"Chasch am Aabe verbycho?","de":"Kannst du am Abend vorbeikommen?"}},{"id":"w-a1-einladen-05","de":"die Einladung","zh":"d Iiladig","be":"d Yladig","example":{"zh":"Ich bedanke mich für d Iiladig.","be":"I bedanke mi für d Yladig.","de":"Ich bedanke mich für die Einladung."}},{"id":"w-a1-einladen-06","de":"sich bedanken","zh":"sich bedanke","be":"sech bedanke","example":{"zh":"Ich bedanke mich für d Iiladig.","be":"I bedanke mi für d Yladig.","de":"Ich bedanke mich für die Einladung."}},{"id":"w-a1-einladen-07","de":"mitbringen","zh":"mitbringe","be":"mitbringe","example":{"zh":"Ich bringe Blueme mit.","be":"I bringe Blueme mit.","de":"Ich bringe Blumen mit."}},{"id":"w-a1-einladen-08","de":"die Blume","zh":"d Blueme","be":"d Blueme","example":{"zh":"Ich bringe Blueme mit.","be":"I bringe Blueme mit.","de":"Ich bringe Blumen mit."}},{"id":"w-a1-einladen-09","de":"leider","zh":"läider","be":"leider","example":{"zh":"Ich ha läider kei Ziit.","be":"I ha leider ke Zyt.","de":"Ich habe leider keine Zeit."}},{"id":"w-a1-einladen-10","de":"keine Zeit","zh":"kei Ziit","be":"ke Zyt","example":{"zh":"Ich ha läider kei Ziit.","be":"I ha leider ke Zyt.","de":"Ich habe leider keine Zeit."}}]},{"id":"a1-sein","level":"A1","topic":"Wer ist schon da?","task":"Sag, wo du bist und wer noch unterwegs ist.","partner":{"zh":"Sind ihr scho alli da?","be":"Syt dir scho aui hie?"},"reply":{"zh":"Ich bi am Bahnhof. D Lara und de Tom sind na underwägs.","be":"I bi am Bahnhof. D Lara u dr Tom si no ungerwägs."},"cards":[{"id":"w-a1-sein-01","de":"ich bin","zh":"ich bi","be":"i bi","example":{"zh":"Ich bi obe und du bisch unde.","be":"I bi obe u du bisch unge.","de":"Ich bin oben und du bist unten."}},{"id":"w-a1-sein-02","de":"du bist","zh":"du bisch","be":"du bisch","example":{"zh":"Ich bi obe und du bisch unde.","be":"I bi obe u du bisch unge.","de":"Ich bin oben und du bist unten."}},{"id":"w-a1-sein-03","de":"er ist","zh":"er isch","be":"är isch","example":{"zh":"Er isch im Bus, si isch im Tram.","be":"Är isch im Bus, si isch im Tram.","de":"Er ist im Bus, sie ist im Tram."}},{"id":"w-a1-sein-04","de":"sie ist","zh":"si isch","be":"si isch","example":{"zh":"Er isch im Bus, si isch im Tram.","be":"Är isch im Bus, si isch im Tram.","de":"Er ist im Bus, sie ist im Tram."}},{"id":"w-a1-sein-05","de":"wir sind","zh":"mir sind","be":"mir si","example":{"zh":"Mir sind am See. Und ihr sind am Bahnhof?","be":"Mir si am See. U dir syt am Bahnhof?","de":"Wir sind am See. Und ihr seid am Bahnhof?"}},{"id":"w-a1-sein-06","de":"ihr seid","zh":"ihr sind","be":"dir syt","example":{"zh":"Mir sind am See. Und ihr sind am Bahnhof?","be":"Mir si am See. U dir syt am Bahnhof?","de":"Wir sind am See. Und ihr seid am Bahnhof?"}},{"id":"w-a1-sein-07","de":"sie sind","zh":"si sind","be":"si si","example":{"zh":"Wo sind d Chind? Si sind scho da.","be":"Wo si d Ching? Si si scho hie.","de":"Wo sind die Kinder? Sie sind schon da."}},{"id":"w-a1-sein-08","de":"schon da","zh":"scho da","be":"scho hie","example":{"zh":"Wo sind d Chind? Si sind scho da.","be":"Wo si d Ching? Si si scho hie.","de":"Wo sind die Kinder? Sie sind schon da."}},{"id":"w-a1-sein-09","de":"es ist","zh":"es isch","be":"es isch","example":{"zh":"Es isch scho spaat.","be":"Es isch scho spät.","de":"Es ist schon spät."}},{"id":"w-a1-sein-10","de":"spät","zh":"spaat","be":"spät","example":{"zh":"Es isch scho spaat.","be":"Es isch scho spät.","de":"Es ist schon spät."}}]},{"id":"a1-haben","level":"A1","topic":"Wer hat was dabei?","task":"Sag, wer die Fahrkarten und wer das Gepäck hat.","partner":{"zh":"Wär hät d Billett?","be":"Wär het d Biljee?"},"reply":{"zh":"Ich ha d Billett und du häsch s Gepäck.","be":"I ha d Biljee u du hesch ds Gepäck."},"cards":[{"id":"w-a1-haben-01","de":"ich habe","zh":"ich ha","be":"i ha","example":{"zh":"Ich ha s Brot und du häsch de Chäs.","be":"I ha ds Brot u du hesch dr Chäs.","de":"Ich habe das Brot und du hast den Käse."}},{"id":"w-a1-haben-02","de":"du hast","zh":"du häsch","be":"du hesch","example":{"zh":"Ich ha s Brot und du häsch de Chäs.","be":"I ha ds Brot u du hesch dr Chäs.","de":"Ich habe das Brot und du hast den Käse."}},{"id":"w-a1-haben-03","de":"er hat","zh":"er hät","be":"är het","example":{"zh":"Er hät en Koffer, si hät e Täsche.","be":"Är het e Koffer, si het e Täsche.","de":"Er hat einen Koffer, sie hat eine Tasche."}},{"id":"w-a1-haben-04","de":"sie hat","zh":"si hät","be":"si het","example":{"zh":"Er hät en Koffer, si hät e Täsche.","be":"Är het e Koffer, si het e Täsche.","de":"Er hat einen Koffer, sie hat eine Tasche."}},{"id":"w-a1-haben-05","de":"wir haben","zh":"mir händ","be":"mir hei","example":{"zh":"Mir händ Ferie und ihr händ Schuel.","be":"Mir hei Ferie u dir heit Schueu.","de":"Wir haben Ferien und ihr habt Schule."}},{"id":"w-a1-haben-06","de":"ihr habt","zh":"ihr händ","be":"dir heit","example":{"zh":"Mir händ Ferie und ihr händ Schuel.","be":"Mir hei Ferie u dir heit Schueu.","de":"Wir haben Ferien und ihr habt Schule."}},{"id":"w-a1-haben-07","de":"sie haben","zh":"si händ","be":"si hei","example":{"zh":"Si händ gnueg Ziit zum Umstiige.","be":"Si hei gnue Zyt zum Umstyge.","de":"Sie haben genug Zeit zum Umsteigen."}},{"id":"w-a1-haben-08","de":"genug","zh":"gnueg","be":"gnue","example":{"zh":"Si händ gnueg Ziit zum Umstiige.","be":"Si hei gnue Zyt zum Umstyge.","de":"Sie haben genug Zeit zum Umsteigen."}},{"id":"w-a1-haben-09","de":"sein","zh":"sii","be":"sy","example":{"zh":"Mir wänd früeh da sii und gnueg Ziit haa.","be":"Mir wei früeh hie sy u gnue Zyt ha.","de":"Wir wollen früh hier sein und genug Zeit haben."}},{"id":"w-a1-haben-10","de":"haben","zh":"haa","be":"ha","example":{"zh":"Mir wänd früeh da sii und gnueg Ziit haa.","be":"Mir wei früeh hie sy u gnue Zyt ha.","de":"Wir wollen früh hier sein und genug Zeit haben."}}]},{"id":"a1-zweistellig","level":"A1","topic":"Zweistellige Zahlen","task":"Frag, ob du in Zimmer 21 oder 22 musst.","partner":{"zh":"D Zimmer sind im zweite Stock.","be":"D Zimmer si im zwöite Stock."},"reply":{"zh":"Muess ich is Zimmer äinezwänzg oder zwäiezwänzg?","be":"Muess i is Zimmer einezwänzg oder zwöiezwänzg?"},"cards":[{"id":"w-a1-zweistellig-01","de":"einundzwanzig","zh":"äinezwänzg","be":"einezwänzg","example":{"zh":"Ich ha Zimmer äinezwänzg, du zwäiezwänzg.","be":"I ha Zimmer einezwänzg, du zwöiezwänzg.","de":"Ich habe Zimmer einundzwanzig, du zweiundzwanzig."}},{"id":"w-a1-zweistellig-02","de":"zweiundzwanzig","zh":"zwäiezwänzg","be":"zwöiezwänzg","example":{"zh":"Ich ha Zimmer äinezwänzg, du zwäiezwänzg.","be":"I ha Zimmer einezwänzg, du zwöiezwänzg.","de":"Ich habe Zimmer einundzwanzig, du zweiundzwanzig."}},{"id":"w-a1-zweistellig-03","de":"dreiundzwanzig","zh":"drüüezwänzg","be":"drüezwänzg","example":{"zh":"Mir läsed Siite drüüezwänzg und vierezwänzg.","be":"Mir läse Syte drüezwänzg u vierezwänzg.","de":"Wir lesen Seite dreiundzwanzig und vierundzwanzig."}},{"id":"w-a1-zweistellig-04","de":"vierundzwanzig","zh":"vierezwänzg","be":"vierezwänzg","example":{"zh":"Mir läsed Siite drüüezwänzg und vierezwänzg.","be":"Mir läse Syte drüezwänzg u vierezwänzg.","de":"Wir lesen Seite dreiundzwanzig und vierundzwanzig."}},{"id":"w-a1-zweistellig-05","de":"fünfundzwanzig","zh":"föifezwänzg","be":"füfezwänzg","example":{"zh":"De Schal choscht föifezwänzg, de Pulli föifedriissg Franke.","be":"Dr Schau choschtet füfezwänzg, dr Pulli füfedrissg Franke.","de":"Der Schal kostet fünfundzwanzig, der Pullover fünfunddreissig Franken."}},{"id":"w-a1-zweistellig-06","de":"fünfunddreissig","zh":"föifedriissg","be":"füfedrissg","example":{"zh":"De Schal choscht föifezwänzg, de Pulli föifedriissg Franke.","be":"Dr Schau choschtet füfezwänzg, dr Pulli füfedrissg Franke.","de":"Der Schal kostet fünfundzwanzig, der Pullover fünfunddreissig Franken."}},{"id":"w-a1-zweistellig-07","de":"einundvierzig","zh":"äinevierzg","be":"einevierzg","example":{"zh":"Ich ha Schuehgrössi äinevierzg oder zwäievierzg.","be":"I ha Schuehgröössi einevierzg oder zwöievierzg.","de":"Ich habe Schuhgrösse einundvierzig oder zweiundvierzig."}},{"id":"w-a1-zweistellig-08","de":"zweiundvierzig","zh":"zwäievierzg","be":"zwöievierzg","example":{"zh":"Ich ha Schuehgrössi äinevierzg oder zwäievierzg.","be":"I ha Schuehgröössi einevierzg oder zwöievierzg.","de":"Ich habe Schuhgrösse einundvierzig oder zweiundvierzig."}},{"id":"w-a1-zweistellig-09","de":"achtundneunzig","zh":"achtenüünzg","be":"achtenünzg","example":{"zh":"Isch das Huus Nummere achtenüünzg oder nüünenüünzg?","be":"Isch das Huus Nummere achtenünzg oder nünenünzg?","de":"Ist das Haus Nummer achtundneunzig oder neunundneunzig?"}},{"id":"w-a1-zweistellig-10","de":"neunundneunzig","zh":"nüünenüünzg","be":"nünenünzg","example":{"zh":"Isch das Huus Nummere achtenüünzg oder nüünenüünzg?","be":"Isch das Huus Nummere achtenünzg oder nünenünzg?","de":"Ist das Haus Nummer achtundneunzig oder neunundneunzig?"}}]},{"id":"a1-verlaufen","level":"A1","topic":"Ich finde den Weg nicht","task":"Bitte um Hilfe und frag nach dem Weg zum Spital.","partner":{"zh":"Sueched Si öppis?","be":"Suechet Dihr öppis?"},"reply":{"zh":"Ich ha mich verlaufe. Chönd Si mer hälfe? Wo isch s Spital?","be":"I ha mi verloufe. Chöit Dihr mer häufe? Wo isch ds Spitau?"},"cards":[{"id":"w-a1-verlaufen-01","de":"sich verlaufen","zh":"sich verlaufe","be":"sech verloufe","example":{"zh":"Mir händ eus im Wald verlaufe.","be":"Mir hei üs im Waud verloufe.","de":"Wir haben uns im Wald verlaufen."}},{"id":"w-a1-verlaufen-02","de":"im Wald","zh":"im Wald","be":"im Waud","example":{"zh":"Mir händ eus im Wald verlaufe.","be":"Mir hei üs im Waud verloufe.","de":"Wir haben uns im Wald verlaufen."}},{"id":"w-a1-verlaufen-03","de":"die Hilfe","zh":"d Hilf","be":"d Hiuf","example":{"zh":"Ich bruuche dringend Hilf.","be":"I bruuche dringend Hiuf.","de":"Ich brauche dringend Hilfe."}},{"id":"w-a1-verlaufen-04","de":"dringend","zh":"dringend","be":"dringend","example":{"zh":"Ich bruuche dringend Hilf.","be":"I bruuche dringend Hiuf.","de":"Ich brauche dringend Hilfe."}},{"id":"w-a1-verlaufen-05","de":"jemand","zh":"öpper","be":"öpper","example":{"zh":"Kännt sich da öpper uus?","be":"Kennt sech hie öpper us?","de":"Kennt sich hier jemand aus?"}},{"id":"w-a1-verlaufen-06","de":"sich auskennen","zh":"sich uuskänne","be":"sech uskenne","example":{"zh":"Kännt sich da öpper uus?","be":"Kennt sech hie öpper us?","de":"Kennt sich hier jemand aus?"}},{"id":"w-a1-verlaufen-07","de":"das Spital","zh":"s Spital","be":"ds Spitau","example":{"zh":"I weli Richtig gaats zum Spital?","be":"I weli Richtig geits zum Spitau?","de":"In welche Richtung geht es zum Spital?"}},{"id":"w-a1-verlaufen-08","de":"in welche Richtung","zh":"i weli Richtig","be":"i weli Richtig","example":{"zh":"I weli Richtig gaats zum Spital?","be":"I weli Richtig geits zum Spitau?","de":"In welche Richtung geht es zum Spital?"}},{"id":"w-a1-verlaufen-09","de":"begleiten","zh":"begleite","be":"begleite","example":{"zh":"Chönd Si mich bis deet ane begleite?","be":"Chöit Dihr mi bis dert häre begleite?","de":"Können Sie mich bis dorthin begleiten?"}},{"id":"w-a1-verlaufen-10","de":"bis dorthin","zh":"bis deet ane","be":"bis dert häre","example":{"zh":"Chönd Si mich bis deet ane begleite?","be":"Chöit Dihr mi bis dert häre begleite?","de":"Können Sie mich bis dorthin begleiten?"}}]},{"id":"a2-nachbarn","level":"A2","topic":"Neu im Quartier","task":"Stell dich einer Nachbarin vor und erzähl, wann du eingezogen bist.","partner":{"zh":"Grüezi, sind Si nöi im Huus?","be":"Grüessech, syt Dihr nöi im Huus?"},"reply":{"zh":"Ja, ich bi de Leo. Ich bi geschter iizoge.","be":"Ja, i bi dr Leo. I bi geschter yzoge."},"cards":[{"id":"w-a2-nachbarn-01","de":"das Quartier","zh":"s Quartier","be":"ds Quartier","example":{"zh":"Ich möcht s Quartier känneleere.","be":"I möcht ds Quartier kennelehre.","de":"Ich möchte das Quartier kennenlernen."}},{"id":"w-a2-nachbarn-02","de":"kennenlernen","zh":"känneleere","be":"kennelehre","example":{"zh":"Ich möcht s Quartier känneleere.","be":"I möcht ds Quartier kennelehre.","de":"Ich möchte das Quartier kennenlernen."}},{"id":"w-a2-nachbarn-03","de":"die Nachbarin","zh":"d Naachbere","be":"d Nachbere","example":{"zh":"Ich stelle mich de Naachbere vor.","be":"I steue mi dr Nachbere vor.","de":"Ich stelle mich der Nachbarin vor."}},{"id":"w-a2-nachbarn-04","de":"sich vorstellen","zh":"sich vorstelle","be":"sech vorstelle","example":{"zh":"Ich stelle mich de Naachbere vor.","be":"I steue mi dr Nachbere vor.","de":"Ich stelle mich der Nachbarin vor."}},{"id":"w-a2-nachbarn-05","de":"gestern","zh":"geschter","be":"geschter","example":{"zh":"Mir sind geschter iizoge.","be":"Mir si geschter yzoge.","de":"Wir sind gestern eingezogen."}},{"id":"w-a2-nachbarn-06","de":"einziehen","zh":"iizie","be":"yzieh","example":{"zh":"Mir sind geschter iizoge.","be":"Mir si geschter yzoge.","de":"Wir sind gestern eingezogen."}},{"id":"w-a2-nachbarn-07","de":"im Erdgeschoss","zh":"im Erdgeschoss","be":"im Ärdgschoss","example":{"zh":"Mir wohned im Erdgeschoss, schräg gägenüber.","be":"Mir wohne im Ärdgschoss, schräg gägenüber.","de":"Wir wohnen im Erdgeschoss, schräg gegenüber."}},{"id":"w-a2-nachbarn-08","de":"schräg gegenüber","zh":"schräg gägenüber","be":"schräg gägenüber","example":{"zh":"Mir wohned im Erdgeschoss, schräg gägenüber.","be":"Mir wohne im Ärdgschoss, schräg gägenüber.","de":"Wir wohnen im Erdgeschoss, schräg gegenüber."}},{"id":"w-a2-nachbarn-09","de":"sich duzen","zh":"sich duze","be":"sech duze","example":{"zh":"Wämmer eus duze? Vo mir uus gärn.","be":"Wei mer üs duze? Vo mir us gärn.","de":"Wollen wir uns duzen? Von mir aus gerne."}},{"id":"w-a2-nachbarn-10","de":"von mir aus gerne","zh":"vo mir uus gärn","be":"vo mir us gärn","example":{"zh":"Wämmer eus duze? Vo mir uus gärn.","be":"Wei mer üs duze? Vo mir us gärn.","de":"Wollen wir uns duzen? Von mir aus gerne."}}]},{"id":"a2-inserat","level":"A2","topic":"Eine Wohnung anschauen","task":"Frag, ob die Wohnung noch frei ist und wann du sie anschauen kannst.","partner":{"zh":"Grüezi, Si lüüted wäge de Wohnig aa?","be":"Grüessech, Dihr lütet wäge dr Wohnig a?"},"reply":{"zh":"Ja, isch si na frei? Wänn chönnt ich si aaluege?","be":"Ja, isch si no frei? Wänn chönnt i se aluege?"},"cards":[{"id":"w-a2-inserat-01","de":"das Inserat","zh":"s Inserat","be":"ds Inserat","example":{"zh":"Ich ha s Inserat im Tram entdeckt.","be":"I ha ds Inserat im Tram entdeckt.","de":"Ich habe das Inserat im Tram entdeckt."}},{"id":"w-a2-inserat-02","de":"entdecken","zh":"entdecke","be":"entdecke","example":{"zh":"Ich ha s Inserat im Tram entdeckt.","be":"I ha ds Inserat im Tram entdeckt.","de":"Ich habe das Inserat im Tram entdeckt."}},{"id":"w-a2-inserat-03","de":"noch frei","zh":"na frei","be":"no frei","example":{"zh":"Isch d Wohnig na frei? Ja, ab sofort.","be":"Isch d Wohnig no frei? Ja, ab sofort.","de":"Ist die Wohnung noch frei? Ja, ab sofort."}},{"id":"w-a2-inserat-04","de":"ab sofort","zh":"ab sofort","be":"ab sofort","example":{"zh":"Isch d Wohnig na frei? Ja, ab sofort.","be":"Isch d Wohnig no frei? Ja, ab sofort.","de":"Ist die Wohnung noch frei? Ja, ab sofort."}},{"id":"w-a2-inserat-05","de":"anschauen","zh":"aaluege","be":"aluege","example":{"zh":"Ich würd si am liebschte hüt aaluege.","be":"I würd se am liebschte hütt aluege.","de":"Ich würde sie am liebsten heute anschauen."}},{"id":"w-a2-inserat-06","de":"am liebsten","zh":"am liebschte","be":"am liebschte","example":{"zh":"Ich würd si am liebschte hüt aaluege.","be":"I würd se am liebschte hütt aluege.","de":"Ich würde sie am liebsten heute anschauen."}},{"id":"w-a2-inserat-07","de":"die Miete","zh":"d Mieti","be":"d Mieti","example":{"zh":"Wie höch isch d Mieti pro Monet?","be":"Wi höch isch d Mieti pro Monet?","de":"Wie hoch ist die Miete pro Monat?"}},{"id":"w-a2-inserat-08","de":"pro Monat","zh":"pro Monet","be":"pro Monet","example":{"zh":"Wie höch isch d Mieti pro Monet?","be":"Wi höch isch d Mieti pro Monet?","de":"Wie hoch ist die Miete pro Monat?"}},{"id":"w-a2-inserat-09","de":"die Haustiere","zh":"d Huustier","be":"d Huustier","example":{"zh":"Sind Huustier erlaubt?","be":"Si Huustier erloubt?","de":"Sind Haustiere erlaubt?"}},{"id":"w-a2-inserat-10","de":"erlaubt","zh":"erlaubt","be":"erloubt","example":{"zh":"Sind Huustier erlaubt?","be":"Si Huustier erloubt?","de":"Sind Haustiere erlaubt?"}}]},{"id":"a2-wg","level":"A2","topic":"Ein Zimmer in einer WG","task":"Frag, welche Räume ihr teilt und ob das Zimmer möbliert ist.","partner":{"zh":"Was wotsch na wüsse über d WG?","be":"Was wosch no wüsse über d WG?"},"reply":{"zh":"Weli Rüüm teilemer? Isch s Zimmer möbliert?","be":"Weli Rüüm teile mer? Isch ds Zimmer möbliert?"},"cards":[{"id":"w-a2-wg-01","de":"die Wohngemeinschaft","zh":"d WG","be":"d WG","example":{"zh":"Mir wohned z dritte i de WG.","be":"Mir wohne z dritte i dr WG.","de":"Wir wohnen zu dritt in der Wohngemeinschaft."}},{"id":"w-a2-wg-02","de":"zu dritt","zh":"z dritte","be":"z dritte","example":{"zh":"Mir wohned z dritte i de WG.","be":"Mir wohne z dritte i dr WG.","de":"Wir wohnen zu dritt in der Wohngemeinschaft."}},{"id":"w-a2-wg-03","de":"die Mitbewohnerin","zh":"d Mitbewohnerin","be":"d Mitbewohnerin","example":{"zh":"Mini Mitbewohnerin zieht us de Wohnig uus.","be":"Mini Mitbewohnerin zieht us dr Wohnig us.","de":"Meine Mitbewohnerin zieht aus der Wohnung aus."}},{"id":"w-a2-wg-04","de":"aus der Wohnung ausziehen","zh":"us de Wohnig uuszie","be":"us dr Wohnig uszieh","example":{"zh":"Mini Mitbewohnerin zieht us de Wohnig uus.","be":"Mini Mitbewohnerin zieht us dr Wohnig us.","de":"Meine Mitbewohnerin zieht aus der Wohnung aus."}},{"id":"w-a2-wg-05","de":"sich etwas teilen","zh":"sich öppis teile","be":"sech öppis teile","example":{"zh":"Mir teiled eus s Arbetszimmer.","be":"Mir teile üs ds Arbeitszimmer.","de":"Wir teilen uns das Arbeitszimmer."}},{"id":"w-a2-wg-06","de":"das Arbeitszimmer","zh":"s Arbetszimmer","be":"ds Arbeitszimmer","example":{"zh":"Mir teiled eus s Arbetszimmer.","be":"Mir teile üs ds Arbeitszimmer.","de":"Wir teilen uns das Arbeitszimmer."}},{"id":"w-a2-wg-07","de":"möbliert","zh":"möbliert","be":"möbliert","example":{"zh":"S Zimmer isch möbliert, aber d Matratze fählt.","be":"Ds Zimmer isch möbliert, aber d Matratze fählt.","de":"Das Zimmer ist möbliert, aber die Matratze fehlt."}},{"id":"w-a2-wg-08","de":"die Matratze","zh":"d Matratze","be":"d Matratze","example":{"zh":"S Zimmer isch möbliert, aber d Matratze fählt.","be":"Ds Zimmer isch möbliert, aber d Matratze fählt.","de":"Das Zimmer ist möbliert, aber die Matratze fehlt."}},{"id":"w-a2-wg-09","de":"abwechselnd","zh":"abwechsligswiis","be":"abwechsligswys","example":{"zh":"Mir putzed s Bad abwechsligswiis.","be":"Mir putze ds Bad abwechsligswys.","de":"Wir putzen das Bad abwechselnd."}},{"id":"w-a2-wg-10","de":"putzen","zh":"putze","be":"putze","example":{"zh":"Mir putzed s Bad abwechsligswiis.","be":"Mir putze ds Bad abwechsligswys.","de":"Wir putzen das Bad abwechselnd."}}]},{"id":"a2-zuegeln","level":"A2","topic":"Der Umzug","task":"Bitte jemanden, dir am Umzugstag mit den Kisten zu helfen.","partner":{"zh":"Wänn zügled ihr?","be":"Wänn züglet dir?"},"reply":{"zh":"Am Samschtig. Chasch mer hälfe, d Chischte z träge?","be":"Am Samschtig. Chasch mer häufe, d Chischte z träge?"},"cards":[{"id":"w-a2-zuegeln-01","de":"umziehen","zh":"zügle","be":"zügle","example":{"zh":"Mir zügled nächscht Wuche.","be":"Mir zügle nöchschti Wuche.","de":"Wir ziehen nächste Woche um."}},{"id":"w-a2-zuegeln-02","de":"nächste Woche","zh":"nächscht Wuche","be":"nöchschti Wuche","example":{"zh":"Mir zügled nächscht Wuche.","be":"Mir zügle nöchschti Wuche.","de":"Wir ziehen nächste Woche um."}},{"id":"w-a2-zuegeln-03","de":"die Kiste","zh":"d Chischte","be":"d Chischte","example":{"zh":"Ich schriibe d Chischte mit «Bad» aa.","be":"I schrybe d Chischte mit «Bad» a.","de":"Ich beschrifte die Kiste mit «Bad»."}},{"id":"w-a2-zuegeln-04","de":"beschriften","zh":"aaschriibe","be":"aschrybe","example":{"zh":"Ich schriibe d Chischte mit «Bad» aa.","be":"I schrybe d Chischte mit «Bad» a.","de":"Ich beschrifte die Kiste mit «Bad»."}},{"id":"w-a2-zuegeln-05","de":"der Lieferwagen","zh":"de Lieferwage","be":"dr Lieferwage","example":{"zh":"Chömer en Lieferwage miete?","be":"Chöi mer e Lieferwage miete?","de":"Können wir einen Lieferwagen mieten?"}},{"id":"w-a2-zuegeln-06","de":"mieten","zh":"miete","be":"miete","example":{"zh":"Chömer en Lieferwage miete?","be":"Chöi mer e Lieferwage miete?","de":"Können wir einen Lieferwagen mieten?"}},{"id":"w-a2-zuegeln-07","de":"die Möbel","zh":"d Möbel","be":"d Möbu","example":{"zh":"Mir laded d Möbel is Auto ii.","be":"Mir lade d Möbu is Outo y.","de":"Wir laden die Möbel ins Auto ein."}},{"id":"w-a2-zuegeln-08","de":"ins Auto einladen","zh":"is Auto iilade","be":"is Outo ylade","example":{"zh":"Mir laded d Möbel is Auto ii.","be":"Mir lade d Möbu is Outo y.","de":"Wir laden die Möbel ins Auto ein."}},{"id":"w-a2-zuegeln-09","de":"ausladen","zh":"uuslade","be":"uslade","example":{"zh":"Chömer vor em Iigang uuslade?","be":"Chöi mer vor em Ygang uslade?","de":"Können wir vor dem Eingang ausladen?"}},{"id":"w-a2-zuegeln-10","de":"vor dem Eingang","zh":"vor em Iigang","be":"vor em Ygang","example":{"zh":"Chömer vor em Iigang uuslade?","be":"Chöi mer vor em Ygang uslade?","de":"Können wir vor dem Eingang ausladen?"}}]},{"id":"a2-gemeinde","level":"A2","topic":"Auf der Gemeinde","task":"Sag, dass du neu im Ort bist, und frag nach dem richtigen Schalter.","partner":{"zh":"Was cha ich für Si tue?","be":"Was cha ni für Öich tue?"},"reply":{"zh":"Ich bi nöi da und möcht mich aamälde. A wele Schalter muess ich?","be":"I bi nöi hie u möcht mi amälde. A wele Schauter muess i?"},"cards":[{"id":"w-a2-gemeinde-01","de":"die Gemeinde","zh":"d Gmäind","be":"d Gmeind","example":{"zh":"Ich mälde mich bi de Gmäind aa.","be":"I mälde mi bi dr Gmeind a.","de":"Ich melde mich bei der Gemeinde an."}},{"id":"w-a2-gemeinde-02","de":"sich anmelden","zh":"sich aamälde","be":"sech amälde","example":{"zh":"Ich mälde mich bi de Gmäind aa.","be":"I mälde mi bi dr Gmeind a.","de":"Ich melde mich bei der Gemeinde an."}},{"id":"w-a2-gemeinde-03","de":"der Schalter","zh":"de Schalter","be":"dr Schauter","example":{"zh":"Vor em Schalter zieh ich e Nummere.","be":"Vor em Schauter zieh i e Nummere.","de":"Vor dem Schalter ziehe ich eine Nummer."}},{"id":"w-a2-gemeinde-04","de":"eine Nummer ziehen","zh":"e Nummere zie","be":"e Nummere zieh","example":{"zh":"Vor em Schalter zieh ich e Nummere.","be":"Vor em Schauter zieh i e Nummere.","de":"Vor dem Schalter ziehe ich eine Nummer."}},{"id":"w-a2-gemeinde-05","de":"der Ausweis","zh":"de Uuswiis","be":"dr Uswys","example":{"zh":"Wo muess ich min Uuswiis vorwiise?","be":"Wo muess i mi Uswys vorwyse?","de":"Wo muss ich meinen Ausweis vorweisen?"}},{"id":"w-a2-gemeinde-06","de":"vorweisen","zh":"vorwiise","be":"vorwyse","example":{"zh":"Wo muess ich min Uuswiis vorwiise?","be":"Wo muess i mi Uswys vorwyse?","de":"Wo muss ich meinen Ausweis vorweisen?"}},{"id":"w-a2-gemeinde-07","de":"der Wohnort","zh":"de Wohnort","be":"dr Wohnort","example":{"zh":"Min Wohnort isch bis jetzt Züri gsi.","be":"Mi Wohnort isch bis itz Züri gsi.","de":"Mein Wohnort war bisher Zürich."}},{"id":"w-a2-gemeinde-08","de":"bisher","zh":"bis jetzt","be":"bis itz","example":{"zh":"Min Wohnort isch bis jetzt Züri gsi.","be":"Mi Wohnort isch bis itz Züri gsi.","de":"Mein Wohnort war bisher Zürich."}},{"id":"w-a2-gemeinde-09","de":"die Bestätigung","zh":"d Bestätigung","be":"d Bestätigung","example":{"zh":"Überchum ich d Bestätigung sofort?","be":"Überchume i d Bestätigung sofort?","de":"Bekomme ich die Bestätigung sofort?"}},{"id":"w-a2-gemeinde-10","de":"sofort","zh":"sofort","be":"sofort","example":{"zh":"Überchum ich d Bestätigung sofort?","be":"Überchume i d Bestätigung sofort?","de":"Bekomme ich die Bestätigung sofort?"}}]},{"id":"a2-formular","level":"A2","topic":"Ein Formular ausfüllen","task":"Frag, wo du dein Geburtsdatum eintragen und unterschreiben sollst.","partner":{"zh":"Isch s Formular so klar für Si?","be":"Isch ds Formular so klar für Öich?"},"reply":{"zh":"Wo chunnt s Geburtsdatum ane? Und wo söll ich underschriibe?","be":"Wo chunnt ds Geburtsdatum häre? U wo söu i ungerschrybe?"},"cards":[{"id":"w-a2-formular-01","de":"das Formular","zh":"s Formular","be":"ds Formular","example":{"zh":"Ich fülle s Formular da uus.","be":"I füue ds Formular hie us.","de":"Ich fülle das Formular hier aus."}},{"id":"w-a2-formular-02","de":"ausfüllen","zh":"uusfülle","be":"usfülle","example":{"zh":"Ich fülle s Formular da uus.","be":"I füue ds Formular hie us.","de":"Ich fülle das Formular hier aus."}},{"id":"w-a2-formular-03","de":"das Feld","zh":"s Fäld","be":"ds Fäud","example":{"zh":"Isch das s Fäld fürs Geburtsdatum?","be":"Isch das ds Fäud fürs Geburtsdatum?","de":"Ist das das Feld fürs Geburtsdatum?"}},{"id":"w-a2-formular-04","de":"das Geburtsdatum","zh":"s Geburtsdatum","be":"ds Geburtsdatum","example":{"zh":"Isch das s Fäld fürs Geburtsdatum?","be":"Isch das ds Fäud fürs Geburtsdatum?","de":"Ist das das Feld fürs Geburtsdatum?"}},{"id":"w-a2-formular-05","de":"die Staatsangehörigkeit","zh":"d Nationalität","be":"d Nationalität","example":{"zh":"Wo gib ich mini Nationalität aa?","be":"Wo gib i mini Nationalität a?","de":"Wo gebe ich meine Staatsangehörigkeit an?"}},{"id":"w-a2-formular-06","de":"angeben","zh":"aagää","be":"agäh","example":{"zh":"Wo gib ich mini Nationalität aa?","be":"Wo gib i mini Nationalität a?","de":"Wo gebe ich meine Staatsangehörigkeit an?"}},{"id":"w-a2-formular-07","de":"ankreuzen","zh":"aachrüüzle","be":"achrüzle","example":{"zh":"Ich chrüüzle «ledig» aa.","be":"I chrüzle «ledig» a.","de":"Ich kreuze «ledig» an."}},{"id":"w-a2-formular-08","de":"ledig","zh":"ledig","be":"ledig","example":{"zh":"Ich chrüüzle «ledig» aa.","be":"I chrüzle «ledig» a.","de":"Ich kreuze «ledig» an."}},{"id":"w-a2-formular-09","de":"unterschreiben","zh":"underschriibe","be":"ungerschrybe","example":{"zh":"Am Schluss underschriib ich.","be":"Am Schluss ungerschrybe i.","de":"Am Schluss unterschreibe ich."}},{"id":"w-a2-formular-10","de":"am Schluss","zh":"am Schluss","be":"am Schluss","example":{"zh":"Am Schluss underschriib ich.","be":"Am Schluss ungerschrybe i.","de":"Am Schluss unterschreibe ich."}}]},{"id":"a2-bank","level":"A2","topic":"Ein Konto eröffnen","task":"Sag, was du auf der Bank erledigen willst, und frag nach den Kosten.","partner":{"zh":"Was für es Konto wänd Si?","be":"Was für nes Konto weit Dihr?"},"reply":{"zh":"Es Konto für min Lohn. Was choscht das im Jaar?","be":"Es Konto für mi Lohn. Was choschtet das im Jahr?"},"cards":[{"id":"w-a2-bank-01","de":"die Bank","zh":"d Bank","be":"d Bank","example":{"zh":"Ich möcht bi dere Bank es Konto uftue.","be":"I möcht bi dere Bank es Konto uftue.","de":"Ich möchte bei dieser Bank ein Konto eröffnen."}},{"id":"w-a2-bank-02","de":"ein Konto eröffnen","zh":"es Konto uftue","be":"es Konto uftue","example":{"zh":"Ich möcht bi dere Bank es Konto uftue.","be":"I möcht bi dere Bank es Konto uftue.","de":"Ich möchte bei dieser Bank ein Konto eröffnen."}},{"id":"w-a2-bank-03","de":"der Lohn","zh":"de Lohn","be":"dr Lohn","example":{"zh":"De Lohn chunnt Ändi Monet.","be":"Dr Lohn chunnt Ändi Monet.","de":"Der Lohn kommt Ende Monat."}},{"id":"w-a2-bank-04","de":"Ende Monat","zh":"Ändi Monet","be":"Ändi Monet","example":{"zh":"De Lohn chunnt Ändi Monet.","be":"Dr Lohn chunnt Ändi Monet.","de":"Der Lohn kommt Ende Monat."}},{"id":"w-a2-bank-05","de":"die Bankkarte","zh":"d Bankcharte","be":"d Bankcharte","example":{"zh":"D Bankcharte chunnt moorn mit em Brief.","be":"D Bankcharte chunnt morn mit em Brief.","de":"Die Bankkarte kommt morgen per Brief."}},{"id":"w-a2-bank-06","de":"per Brief","zh":"mit em Brief","be":"mit em Brief","example":{"zh":"D Bankcharte chunnt moorn mit em Brief.","be":"D Bankcharte chunnt morn mit em Brief.","de":"Die Bankkarte kommt morgen per Brief."}},{"id":"w-a2-bank-07","de":"die Gebühr","zh":"d Gebühr","be":"d Gebühr","example":{"zh":"Muess mer die Gebühr jährlich zale?","be":"Muess me die Gebühr jährlech zale?","de":"Muss man diese Gebühr jährlich zahlen?"}},{"id":"w-a2-bank-08","de":"jährlich","zh":"jährlich","be":"jährlech","example":{"zh":"Muess mer die Gebühr jährlich zale?","be":"Muess me die Gebühr jährlech zale?","de":"Muss man diese Gebühr jährlich zahlen?"}},{"id":"w-a2-bank-09","de":"der Betrag","zh":"de Betrag","be":"dr Betrag","example":{"zh":"Ich überwiise de Betrag moorn.","be":"I überwyse dr Betrag morn.","de":"Ich überweise den Betrag morgen."}},{"id":"w-a2-bank-10","de":"überweisen","zh":"überwiise","be":"überwyse","example":{"zh":"Ich überwiise de Betrag moorn.","be":"I überwyse dr Betrag morn.","de":"Ich überweise den Betrag morgen."}}]},{"id":"a2-bargeld","level":"A2","topic":"Geld abheben","task":"Frag nach dem nächsten Geldautomaten und sag, wie viel du brauchst.","partner":{"zh":"Suechsch da öppis?","be":"Suechsch hie öppis?"},"reply":{"zh":"Wo isch de nächscht Bancomat? Ich bruuche föfzg Franke.","be":"Wo isch dr nöchscht Bancomat? I bruuche füfzg Franke."},"cards":[{"id":"w-a2-bargeld-01","de":"der Geldautomat","zh":"de Bancomat","be":"dr Bancomat","example":{"zh":"Ich hebe am Bancomat Gäld ab.","be":"I hebe am Bancomat Gäud ab.","de":"Ich hebe am Geldautomaten Geld ab."}},{"id":"w-a2-bargeld-02","de":"Geld abheben","zh":"Gäld abhebe","be":"Gäud abhebe","example":{"zh":"Ich hebe am Bancomat Gäld ab.","be":"I hebe am Bancomat Gäud ab.","de":"Ich hebe am Geldautomaten Geld ab."}},{"id":"w-a2-bargeld-03","de":"das Bargeld","zh":"s Bargäld","be":"ds Bargäud","example":{"zh":"Ich ha zur Sicherheit Bargäld debii.","be":"I ha zur Sicherheit Bargäud derby.","de":"Ich habe zur Sicherheit Bargeld dabei."}},{"id":"w-a2-bargeld-04","de":"zur Sicherheit","zh":"zur Sicherheit","be":"zur Sicherheit","example":{"zh":"Ich ha zur Sicherheit Bargäld debii.","be":"I ha zur Sicherheit Bargäud derby.","de":"Ich habe zur Sicherheit Bargeld dabei."}},{"id":"w-a2-bargeld-05","de":"die Banknote","zh":"d Note","be":"d Note","example":{"zh":"Chönd Si mer die Note wächsle?","be":"Chöit Dihr mer die Note wächsle?","de":"Können Sie mir diese Banknote wechseln?"}},{"id":"w-a2-bargeld-06","de":"wechseln","zh":"wächsle","be":"wächsle","example":{"zh":"Chönd Si mer die Note wächsle?","be":"Chöit Dihr mer die Note wächsle?","de":"Können Sie mir diese Banknote wechseln?"}},{"id":"w-a2-bargeld-07","de":"das Kleingeld","zh":"s Münz","be":"ds Münz","example":{"zh":"Häsch na Münz im Portemonnaie?","be":"Hesch no Münz im Portmonnee?","de":"Hast du noch Kleingeld im Geldbeutel?"}},{"id":"w-a2-bargeld-08","de":"der Geldbeutel","zh":"s Portemonnaie","be":"ds Portmonnee","example":{"zh":"Häsch na Münz im Portemonnaie?","be":"Hesch no Münz im Portmonnee?","de":"Hast du noch Kleingeld im Geldbeutel?"}},{"id":"w-a2-bargeld-09","de":"der Beleg","zh":"de Beleg","be":"dr Beleg","example":{"zh":"Ich drucke de Beleg uus.","be":"I drucke dr Beleg us.","de":"Ich drucke den Beleg aus."}},{"id":"w-a2-bargeld-10","de":"ausdrucken","zh":"uusdrucke","be":"usdrucke","example":{"zh":"Ich drucke de Beleg uus.","be":"I drucke dr Beleg us.","de":"Ich drucke den Beleg aus."}}]},{"id":"a2-rechnung","level":"A2","topic":"Eine Rechnung prüfen","task":"Frag, für welchen Monat die Rechnung ist und wann du zahlen musst.","partner":{"zh":"Händ Si e Frag zur Rächnig?","be":"Heit Dihr e Frag zur Rächnig?"},"reply":{"zh":"Ja, für wele Monet isch si? Bis wänn muess ich zale?","be":"Ja, für wele Monet isch si? Bis wänn muess i zale?"},"cards":[{"id":"w-a2-rechnung-01","de":"die Rechnung","zh":"d Rächnig","be":"d Rächnig","example":{"zh":"Ich ha d Rächnig dopplet übercho.","be":"I ha d Rächnig dopplet übercho.","de":"Ich habe die Rechnung doppelt bekommen."}},{"id":"w-a2-rechnung-02","de":"bekommen","zh":"übercho","be":"übercho","example":{"zh":"Ich ha d Rächnig dopplet übercho.","be":"I ha d Rächnig dopplet übercho.","de":"Ich habe die Rechnung doppelt bekommen."}},{"id":"w-a2-rechnung-03","de":"die Kundennummer","zh":"d Chundenummere","be":"d Chundenummere","example":{"zh":"D Chundenummere staat obe rächts.","be":"D Chundenummere steit obe rächts.","de":"Die Kundennummer steht oben rechts."}},{"id":"w-a2-rechnung-04","de":"oben rechts","zh":"obe rächts","be":"obe rächts","example":{"zh":"D Chundenummere staat obe rächts.","be":"D Chundenummere steit obe rächts.","de":"Die Kundennummer steht oben rechts."}},{"id":"w-a2-rechnung-05","de":"der Strom","zh":"de Pfuus","be":"dr Pfuus","example":{"zh":"Wie chömer Pfuus spare?","be":"Wi chöi mer Pfuus spare?","de":"Wie können wir Strom sparen?"}},{"id":"w-a2-rechnung-06","de":"sparen","zh":"spare","be":"spare","example":{"zh":"Wie chömer Pfuus spare?","be":"Wi chöi mer Pfuus spare?","de":"Wie können wir Strom sparen?"}},{"id":"w-a2-rechnung-07","de":"bis wann","zh":"bis wänn","be":"bis wänn","example":{"zh":"Bis wänn isch d Rächnig fällig?","be":"Bis wänn isch d Rächnig fäuig?","de":"Bis wann ist die Rechnung fällig?"}},{"id":"w-a2-rechnung-08","de":"fällig","zh":"fällig","be":"fäuig","example":{"zh":"Bis wänn isch d Rächnig fällig?","be":"Bis wänn isch d Rächnig fäuig?","de":"Bis wann ist die Rechnung fällig?"}},{"id":"w-a2-rechnung-09","de":"die Kopie","zh":"d Kopie","be":"d Kopie","example":{"zh":"Ich bewaahre e Kopie uf.","be":"I bewahre ne Kopie uf.","de":"Ich bewahre eine Kopie auf."}},{"id":"w-a2-rechnung-10","de":"aufbewahren","zh":"ufbewaahre","be":"ufbewahre","example":{"zh":"Ich bewaahre e Kopie uf.","be":"I bewahre ne Kopie uf.","de":"Ich bewahre eine Kopie auf."}}]},{"id":"a2-defekt","level":"A2","topic":"Die Heizung geht nicht","task":"Melde den Defekt und schlage eine Zeit für die Reparatur vor.","partner":{"zh":"Was isch kaputt bi Ine?","be":"Was isch kaputt bi Öich?"},"reply":{"zh":"D Heizig gaat nöd. Chönd Si am Namittag cho?","be":"D Heizig geit nid. Chöit Dihr am Namittag cho?"},"cards":[{"id":"w-a2-defekt-01","de":"die Heizung","zh":"d Heizig","be":"d Heizig","example":{"zh":"D Heizig funktioniert nümme.","be":"D Heizig funktioniert nümm.","de":"Die Heizung funktioniert nicht mehr."}},{"id":"w-a2-defekt-02","de":"funktionieren","zh":"funktioniere","be":"funktioniere","example":{"zh":"D Heizig funktioniert nümme.","be":"D Heizig funktioniert nümm.","de":"Die Heizung funktioniert nicht mehr."}},{"id":"w-a2-defekt-03","de":"das Warmwasser","zh":"s Warmwasser","be":"ds Warmwasser","example":{"zh":"S Warmwasser isch au uusgfalle.","be":"Ds Warmwasser isch ou usgfaue.","de":"Das Warmwasser ist auch ausgefallen."}},{"id":"w-a2-defekt-04","de":"ausfallen","zh":"uusfalle","be":"usfaue","example":{"zh":"S Warmwasser isch au uusgfalle.","be":"Ds Warmwasser isch ou usgfaue.","de":"Das Warmwasser ist auch ausgefallen."}},{"id":"w-a2-defekt-05","de":"der Hauswart","zh":"de Huuswart","be":"dr Huuswart","example":{"zh":"Ich erreiche de Huuswart nöd.","be":"I erreiche dr Huuswart nid.","de":"Ich erreiche den Hauswart nicht."}},{"id":"w-a2-defekt-06","de":"erreichen","zh":"erreiche","be":"erreiche","example":{"zh":"Ich erreiche de Huuswart nöd.","be":"I erreiche dr Huuswart nid.","de":"Ich erreiche den Hauswart nicht."}},{"id":"w-a2-defekt-07","de":"die Reparatur","zh":"d Reparatur","be":"d Reparatur","example":{"zh":"Wie lang duuret d Reparatur?","be":"Wi lang duret d Reparatur?","de":"Wie lange dauert die Reparatur?"}},{"id":"w-a2-defekt-08","de":"dauern","zh":"duure","be":"dure","example":{"zh":"Wie lang duuret d Reparatur?","be":"Wi lang duret d Reparatur?","de":"Wie lange dauert die Reparatur?"}},{"id":"w-a2-defekt-09","de":"die Klingel","zh":"d Lüüti","be":"d Lüti","example":{"zh":"D Lüüti isch unde am Iigang.","be":"D Lüti isch unge am Ygang.","de":"Die Klingel ist unten am Eingang."}},{"id":"w-a2-defekt-10","de":"unten am Eingang","zh":"unde am Iigang","be":"unge am Ygang","example":{"zh":"D Lüüti isch unde am Iigang.","be":"D Lüti isch unge am Ygang.","de":"Die Klingel ist unten am Eingang."}}]},{"id":"a2-morgen","level":"A2","topic":"Morgens im Bad","task":"Sag, was du vor dem Frühstück machst und wie lange du im Bad brauchst.","partner":{"zh":"Wie lang bruuchsch am Morge im Bad?","be":"Wi lang bruuchsch am Morge im Bad?"},"reply":{"zh":"Zää Minute. Vor em Zmorge wäsch ich mer s Gsicht.","be":"Zäh Minute. Vor em Zmorge wäsche i mer ds Gsicht."},"cards":[{"id":"w-a2-morgen-01","de":"aufwachen","zh":"ufwache","be":"ufwache","example":{"zh":"Ich wache mäischtens vor em Wecker uf.","be":"I wache meischtens vor em Wecker uf.","de":"Ich wache meistens vor dem Wecker auf."}},{"id":"w-a2-morgen-02","de":"meistens","zh":"mäischtens","be":"meischtens","example":{"zh":"Ich wache mäischtens vor em Wecker uf.","be":"I wache meischtens vor em Wecker uf.","de":"Ich wache meistens vor dem Wecker auf."}},{"id":"w-a2-morgen-03","de":"das Gesicht","zh":"s Gsicht","be":"ds Gsicht","example":{"zh":"Fürs Gsicht nimm ich kei Seife.","be":"Fürs Gsicht nime i ke Seife.","de":"Fürs Gesicht nehme ich keine Seife."}},{"id":"w-a2-morgen-04","de":"die Seife","zh":"d Seife","be":"d Seife","example":{"zh":"Fürs Gsicht nimm ich kei Seife.","be":"Fürs Gsicht nime i ke Seife.","de":"Fürs Gesicht nehme ich keine Seife."}},{"id":"w-a2-morgen-05","de":"die Zahnbürste","zh":"d Zaabürschte","be":"d Zahnbürschte","example":{"zh":"Ich tue Zaapaschte uf d Zaabürschte.","be":"I tue Zahnpaschte uf d Zahnbürschte.","de":"Ich gebe Zahnpasta auf die Zahnbürste."}},{"id":"w-a2-morgen-06","de":"die Zahnpasta","zh":"d Zaapaschte","be":"d Zahnpaschte","example":{"zh":"Ich tue Zaapaschte uf d Zaabürschte.","be":"I tue Zahnpaschte uf d Zahnbürschte.","de":"Ich gebe Zahnpasta auf die Zahnbürste."}},{"id":"w-a2-morgen-07","de":"sich rasieren","zh":"sich rasiere","be":"sech rasiere","example":{"zh":"Ich rasiere mich jede zweit Tag.","be":"I rasiere mi jede zwöit Tag.","de":"Ich rasiere mich jeden zweiten Tag."}},{"id":"w-a2-morgen-08","de":"jeden zweiten Tag","zh":"jede zweit Tag","be":"jede zwöit Tag","example":{"zh":"Ich rasiere mich jede zweit Tag.","be":"I rasiere mi jede zwöit Tag.","de":"Ich rasiere mich jeden zweiten Tag."}},{"id":"w-a2-morgen-09","de":"der Kamm","zh":"de Chamm","be":"dr Chamm","example":{"zh":"Gisch mer de Chamm und de Föhn?","be":"Gisch mer dr Chamm u dr Föhn?","de":"Gibst du mir den Kamm und den Föhn?"}},{"id":"w-a2-morgen-10","de":"der Föhn","zh":"de Föhn","be":"dr Föhn","example":{"zh":"Gisch mer de Chamm und de Föhn?","be":"Gisch mer dr Chamm u dr Föhn?","de":"Gibst du mir den Kamm und den Föhn?"}}]},{"id":"a2-hausputz","level":"A2","topic":"Die Wohnung putzen","task":"Schlage vor, wer die Fenster und wer die Böden putzt.","partner":{"zh":"Was übernimmsch du hüt bim Putze?","be":"Was übernimmsch du hütt bim Putze?"},"reply":{"zh":"Ich putze d Fänschter. Chasch du d Böde ufnäh?","be":"I putze d Fänschter. Chasch du d Böde fäge?"},"cards":[{"id":"w-a2-hausputz-01","de":"Staub saugen","zh":"staubsuuge","be":"stoubsuge","example":{"zh":"Ich muess im Gang staubsuuge.","be":"I muess im Gang stoubsuge.","de":"Ich muss im Flur Staub saugen."}},{"id":"w-a2-hausputz-02","de":"im Flur","zh":"im Gang","be":"im Gang","example":{"zh":"Ich muess im Gang staubsuuge.","be":"I muess im Gang stoubsuge.","de":"Ich muss im Flur Staub saugen."}},{"id":"w-a2-hausputz-03","de":"der Eimer","zh":"de Chübel","be":"dr Chübu","example":{"zh":"De Lumpe isch im Chübel.","be":"Dr Lumpe isch im Chübu.","de":"Der Lappen ist im Eimer."}},{"id":"w-a2-hausputz-04","de":"der Lappen","zh":"de Lumpe","be":"dr Lumpe","example":{"zh":"De Lumpe isch im Chübel.","be":"Dr Lumpe isch im Chübu.","de":"Der Lappen ist im Eimer."}},{"id":"w-a2-hausputz-05","de":"den Boden nass wischen","zh":"de Bode ufnäh","be":"dr Bode fäge","example":{"zh":"Ich nimm de Bode äimal i de Wuche uf.","be":"I fäge dr Bode eimau i dr Wuche.","de":"Ich wische den Boden einmal die Woche nass."}},{"id":"w-a2-hausputz-06","de":"einmal die Woche","zh":"äimal i de Wuche","be":"eimau i dr Wuche","example":{"zh":"Ich nimm de Bode äimal i de Wuche uf.","be":"I fäge dr Bode eimau i dr Wuche.","de":"Ich wische den Boden einmal die Woche nass."}},{"id":"w-a2-hausputz-07","de":"das Putzmittel","zh":"s Putzmittel","be":"ds Putzmittu","example":{"zh":"S Putzmittel isch fascht läär.","be":"Ds Putzmittu isch fasch läär.","de":"Das Putzmittel ist fast leer."}},{"id":"w-a2-hausputz-08","de":"fast leer","zh":"fascht läär","be":"fasch läär","example":{"zh":"S Putzmittel isch fascht läär.","be":"Ds Putzmittu isch fasch läär.","de":"Das Putzmittel ist fast leer."}},{"id":"w-a2-hausputz-09","de":"lüften","zh":"lüfte","be":"lüfte","example":{"zh":"Nach em Putze lüft ich gründlich.","be":"Nach em Putze lüfte i gründlech.","de":"Nach dem Putzen lüfte ich gründlich."}},{"id":"w-a2-hausputz-10","de":"gründlich","zh":"gründlich","be":"gründlech","example":{"zh":"Nach em Putze lüft ich gründlich.","be":"Nach em Putze lüfte i gründlech.","de":"Nach dem Putzen lüfte ich gründlich."}}]},{"id":"a2-abfall","level":"A2","topic":"Wohin mit dem Abfall?","task":"Sag, was du mitnimmst, und frag nach den Batterien.","partner":{"zh":"Chasch de Güsel mitnäh?","be":"Chasch dr Ghüder mitnäh?"},"reply":{"zh":"Ja, ich nimm de Güsel mit. Wo sind d Batterie?","be":"Ja, i nime dr Ghüder mit. Wo si d Batterie?"},"cards":[{"id":"w-a2-abfall-01","de":"der Abfall","zh":"de Güsel","be":"dr Ghüder","example":{"zh":"Ich bringe de Güsel use.","be":"I bringe dr Ghüder use.","de":"Ich bringe den Abfall raus."}},{"id":"w-a2-abfall-02","de":"rausbringen","zh":"usebringe","be":"usebringe","example":{"zh":"Ich bringe de Güsel use.","be":"I bringe dr Ghüder use.","de":"Ich bringe den Abfall raus."}},{"id":"w-a2-abfall-03","de":"der Abfallsack","zh":"de Güselsack","be":"dr Ghüdersack","example":{"zh":"De Güselsack isch scho voll.","be":"Dr Ghüdersack isch scho vou.","de":"Der Abfallsack ist schon voll."}},{"id":"w-a2-abfall-04","de":"voll","zh":"voll","be":"vou","example":{"zh":"De Güselsack isch scho voll.","be":"Dr Ghüdersack isch scho vou.","de":"Der Abfallsack ist schon voll."}},{"id":"w-a2-abfall-05","de":"das Altpapier","zh":"s Altpapier","be":"ds Autpapier","example":{"zh":"Mir stapled s Altpapier im Gang.","be":"Mir staple ds Autpapier im Gang.","de":"Wir stapeln das Altpapier im Flur."}},{"id":"w-a2-abfall-06","de":"stapeln","zh":"staple","be":"staple","example":{"zh":"Mir stapled s Altpapier im Gang.","be":"Mir staple ds Autpapier im Gang.","de":"Wir stapeln das Altpapier im Flur."}},{"id":"w-a2-abfall-07","de":"die Batterien","zh":"d Batterie","be":"d Batterie","example":{"zh":"Ich bringe d Batterie i de Lade zrugg.","be":"I bringe d Batterie i Lade zrügg.","de":"Ich bringe die Batterien in den Laden zurück."}},{"id":"w-a2-abfall-08","de":"zurückbringen","zh":"zruggbringe","be":"zrüggbringe","example":{"zh":"Ich bringe d Batterie i de Lade zrugg.","be":"I bringe d Batterie i Lade zrügg.","de":"Ich bringe die Batterien in den Laden zurück."}},{"id":"w-a2-abfall-09","de":"die Dosen","zh":"d Büchse","be":"d Büchse","example":{"zh":"Mir sammled d Büchse separat.","be":"Mir sammle d Büchse separat.","de":"Wir sammeln die Dosen getrennt."}},{"id":"w-a2-abfall-10","de":"getrennt sammeln","zh":"separat sammle","be":"separat sammle","example":{"zh":"Mir sammled d Büchse separat.","be":"Mir sammle d Büchse separat.","de":"Wir sammeln die Dosen getrennt."}}]},{"id":"a2-waesche","level":"A2","topic":"Wäsche waschen","task":"Bitte um Waschmittel und frag, wo du die Kleider aufhängen kannst.","partner":{"zh":"Isch alles da für d Wösch?","be":"Isch aues hie für d Wösch?"},"reply":{"zh":"Häsch Waschmittel für mich? Wo chan ich d Chleider ufhänke?","be":"Hesch Waschmittu für mi? Wo cha ni d Chleider ufhänke?"},"cards":[{"id":"w-a2-waesche-01","de":"die Waschmaschine","zh":"d Wäschmaschine","be":"d Wäschmaschine","example":{"zh":"Schaltisch d Wäschmaschine ii?","be":"Schautisch d Wäschmaschine y?","de":"Schaltest du die Waschmaschine ein?"}},{"id":"w-a2-waesche-02","de":"einschalten","zh":"iischalte","be":"yschaute","example":{"zh":"Schaltisch d Wäschmaschine ii?","be":"Schautisch d Wäschmaschine y?","de":"Schaltest du die Waschmaschine ein?"}},{"id":"w-a2-waesche-03","de":"das Waschmittel","zh":"s Waschmittel","be":"ds Waschmittu","example":{"zh":"I weles Fach chunnt s Waschmittel?","be":"I weles Fach chunnt ds Waschmittu?","de":"In welches Fach kommt das Waschmittel?"}},{"id":"w-a2-waesche-04","de":"das Fach","zh":"s Fach","be":"ds Fach","example":{"zh":"I weles Fach chunnt s Waschmittel?","be":"I weles Fach chunnt ds Waschmittu?","de":"In welches Fach kommt das Waschmittel?"}},{"id":"w-a2-waesche-05","de":"die Kleidungsstücke","zh":"d Chleider","be":"d Chleider","example":{"zh":"Ich sortiere d Chleider naa de Farb.","be":"I sortiere d Chleider nach dr Farb.","de":"Ich sortiere die Kleidungsstücke nach Farbe."}},{"id":"w-a2-waesche-06","de":"sortieren","zh":"sortiere","be":"sortiere","example":{"zh":"Ich sortiere d Chleider naa de Farb.","be":"I sortiere d Chleider nach dr Farb.","de":"Ich sortiere die Kleidungsstücke nach Farbe."}},{"id":"w-a2-waesche-07","de":"aufhängen","zh":"ufhänke","be":"ufhänke","example":{"zh":"Mir hänked d Hemde a d Läine uf.","be":"Mir hänke d Hemde a d Leine uf.","de":"Wir hängen die Hemden an der Leine auf."}},{"id":"w-a2-waesche-08","de":"die Leine","zh":"d Läine","be":"d Leine","example":{"zh":"Mir hänked d Hemde a d Läine uf.","be":"Mir hänke d Hemde a d Leine uf.","de":"Wir hängen die Hemden an der Leine auf."}},{"id":"w-a2-waesche-09","de":"die Socken","zh":"d Socke","be":"d Socke","example":{"zh":"D Socke sind na nöd troche.","be":"D Socke si no nid troche.","de":"Die Socken sind noch nicht trocken."}},{"id":"w-a2-waesche-10","de":"trocken","zh":"troche","be":"troche","example":{"zh":"D Socke sind na nöd troche.","be":"D Socke si no nid troche.","de":"Die Socken sind noch nicht trocken."}}]},{"id":"a2-rezept","level":"A2","topic":"Nach Rezept kochen","task":"Sag, was in die Pfanne kommt und wie lange es kochen soll.","partner":{"zh":"Was söll ich mit em Gmües mache?","be":"Was söu i mit em Gmües mache?"},"reply":{"zh":"Tues i d Pfanne und laas zää Minute choche.","be":"Tues i d Pfanne u laas zäh Minute choche."},"cards":[{"id":"w-a2-rezept-01","de":"die Zutaten","zh":"d Zuetate","be":"d Zuetate","example":{"zh":"Ich stelle d Zuetate parat.","be":"I steue d Zuetate parat.","de":"Ich stelle die Zutaten bereit."}},{"id":"w-a2-rezept-02","de":"bereitstellen","zh":"paratstelle","be":"paratstelle","example":{"zh":"Ich stelle d Zuetate parat.","be":"I steue d Zuetate parat.","de":"Ich stelle die Zutaten bereit."}},{"id":"w-a2-rezept-03","de":"die Pfanne","zh":"d Pfanne","be":"d Pfanne","example":{"zh":"Mach s Öl i de Pfanne häiss.","be":"Mach ds Öu i dr Pfanne heiss.","de":"Erhitze das Öl in der Pfanne."}},{"id":"w-a2-rezept-04","de":"erhitzen","zh":"häiss mache","be":"heiss mache","example":{"zh":"Mach s Öl i de Pfanne häiss.","be":"Mach ds Öu i dr Pfanne heiss.","de":"Erhitze das Öl in der Pfanne."}},{"id":"w-a2-rezept-05","de":"anbraten","zh":"aabraate","be":"abrate","example":{"zh":"Mir braated de Fisch uf beidne Siite aa.","be":"Mir brate dr Fisch uf beidne Syte a.","de":"Wir braten den Fisch auf beiden Seiten an."}},{"id":"w-a2-rezept-06","de":"auf beiden Seiten","zh":"uf beidne Siite","be":"uf beidne Syte","example":{"zh":"Mir braated de Fisch uf beidne Siite aa.","be":"Mir brate dr Fisch uf beidne Syte a.","de":"Wir braten den Fisch auf beiden Seiten an."}},{"id":"w-a2-rezept-07","de":"umrühren","zh":"umrüere","be":"umrüehre","example":{"zh":"Rüer bitte ab und zue um.","be":"Rüehr bitte ab u zue um.","de":"Rühre bitte ab und zu um."}},{"id":"w-a2-rezept-08","de":"ab und zu","zh":"ab und zue","be":"ab u zue","example":{"zh":"Rüer bitte ab und zue um.","be":"Rüehr bitte ab u zue um.","de":"Rühre bitte ab und zu um."}},{"id":"w-a2-rezept-09","de":"der Herd","zh":"de Härd","be":"dr Härd","example":{"zh":"Schalt de Härd bitte uus.","be":"Schaut dr Härd bitte us.","de":"Schalte den Herd bitte aus."}},{"id":"w-a2-rezept-10","de":"ausschalten","zh":"uusschalte","be":"usschaute","example":{"zh":"Schalt de Härd bitte uus.","be":"Schaut dr Härd bitte us.","de":"Schalte den Herd bitte aus."}}]},{"id":"a2-baeckerei","level":"A2","topic":"Brot für den Sonntag","task":"Bestelle einen Zopf und bitte darum, ihn für dich zur Seite zu legen.","partner":{"zh":"Was hätted Si gärn fürs Wuchenänd?","be":"Was hättet Dihr gärn fürs Wuchenänd?"},"reply":{"zh":"En chliine Zopf. Chönd Si mer eine uf d Siite legge?","be":"E chlyni Züpfe. Chöit Dihr mer eini uf d Syte lege?"},"cards":[{"id":"w-a2-baeckerei-01","de":"der Butterzopf","zh":"de Butterzopf","be":"d Ankezüpfe","example":{"zh":"Ich hett gärn en Butterzopf für de Sunntig.","be":"I hätt gärn e Ankezüpfe für e Sunntig.","de":"Ich hätte gern einen Butterzopf für Sonntag."}},{"id":"w-a2-baeckerei-02","de":"für Sonntag","zh":"für de Sunntig","be":"für e Sunntig","example":{"zh":"Ich hett gärn en Butterzopf für de Sunntig.","be":"I hätt gärn e Ankezüpfe für e Sunntig.","de":"Ich hätte gern einen Butterzopf für Sonntag."}},{"id":"w-a2-baeckerei-03","de":"das Vollkornbrot","zh":"s Vollchornbrot","be":"ds Vouchornbrot","example":{"zh":"Schniided Si s Vollchornbrot bitte i Schiibe.","be":"Schnydet ds Vouchornbrot bitte i Schybe.","de":"Schneiden Sie das Vollkornbrot bitte in Scheiben."}},{"id":"w-a2-baeckerei-04","de":"in Scheiben","zh":"i Schiibe","be":"i Schybe","example":{"zh":"Schniided Si s Vollchornbrot bitte i Schiibe.","be":"Schnydet ds Vouchornbrot bitte i Schybe.","de":"Schneiden Sie das Vollkornbrot bitte in Scheiben."}},{"id":"w-a2-baeckerei-05","de":"der Laib","zh":"de Laib","be":"dr Laib","example":{"zh":"En ganze Laib oder nume d Hälfti?","be":"E ganze Laib oder nume d Häufti?","de":"Einen ganzen Laib oder nur die Hälfte?"}},{"id":"w-a2-baeckerei-06","de":"die Hälfte","zh":"d Hälfti","be":"d Häufti","example":{"zh":"En ganze Laib oder nume d Hälfti?","be":"E ganze Laib oder nume d Häufti?","de":"Einen ganzen Laib oder nur die Hälfte?"}},{"id":"w-a2-baeckerei-07","de":"frisch gebacken","zh":"frisch bache","be":"früsch bache","example":{"zh":"S Brot isch frisch bache und na warm.","be":"Ds Brot isch früsch bache u no warm.","de":"Das Brot ist frisch gebacken und noch warm."}},{"id":"w-a2-baeckerei-08","de":"noch warm","zh":"na warm","be":"no warm","example":{"zh":"S Brot isch frisch bache und na warm.","be":"Ds Brot isch früsch bache u no warm.","de":"Das Brot ist frisch gebacken und noch warm."}},{"id":"w-a2-baeckerei-09","de":"vorbestellen","zh":"vorbschtelle","be":"vorbschtelle","example":{"zh":"Chan ich vorbschtelle und s Brot moorn abhole?","be":"Cha ni vorbschtelle u ds Brot morn abhole?","de":"Kann ich vorbestellen und das Brot morgen abholen?"}},{"id":"w-a2-baeckerei-10","de":"abholen","zh":"abhole","be":"abhole","example":{"zh":"Chan ich vorbschtelle und s Brot moorn abhole?","be":"Cha ni vorbschtelle u ds Brot morn abhole?","de":"Kann ich vorbestellen und das Brot morgen abholen?"}}]},{"id":"a2-theke","level":"A2","topic":"An der Käsetheke","task":"Bitte um eine Kostprobe und bestelle dann eine kleine Menge.","partner":{"zh":"Möchted Si de Chäs zersch probiere?","be":"Möchtet Dihr dr Chäs zersch probiere?"},"reply":{"zh":"Ja, gärn es Müschterli. Vo däm nimm ich hundert Gramm.","be":"Ja, gärn es Müschterli. Vo däm nime i hundert Gramm."},"cards":[{"id":"w-a2-theke-01","de":"die Kostprobe","zh":"s Müschterli","be":"ds Müschterli","example":{"zh":"Dörf ich es Müschterli vo däm da ha?","be":"Darf i es Müschterli vo däm hie ha?","de":"Darf ich eine Kostprobe von diesem hier haben?"}},{"id":"w-a2-theke-02","de":"von diesem hier","zh":"vo däm da","be":"vo däm hie","example":{"zh":"Dörf ich es Müschterli vo däm da ha?","be":"Darf i es Müschterli vo däm hie ha?","de":"Darf ich eine Kostprobe von diesem hier haben?"}},{"id":"w-a2-theke-03","de":"mild","zh":"mild","be":"miud","example":{"zh":"Händ Si s lieber mild oder würzig?","be":"Heit Dihr s lieber miud oder würzig?","de":"Mögen Sie es lieber mild oder würzig?"}},{"id":"w-a2-theke-04","de":"würzig","zh":"würzig","be":"würzig","example":{"zh":"Händ Si s lieber mild oder würzig?","be":"Heit Dihr s lieber miud oder würzig?","de":"Mögen Sie es lieber mild oder würzig?"}},{"id":"w-a2-theke-05","de":"der Bergkäse","zh":"de Bärgchäs","be":"dr Bärgchäs","example":{"zh":"Zwäihundert Gramm Bärgchäs, bitte.","be":"Zweihundert Gramm Bärgchäs, bitte.","de":"Zweihundert Gramm Bergkäse, bitte."}},{"id":"w-a2-theke-06","de":"zweihundert Gramm","zh":"zwäihundert Gramm","be":"zweihundert Gramm","example":{"zh":"Zwäihundert Gramm Bärgchäs, bitte.","be":"Zweihundert Gramm Bärgchäs, bitte.","de":"Zweihundert Gramm Bergkäse, bitte."}},{"id":"w-a2-theke-07","de":"ein wenig mehr","zh":"es bitzeli meh","be":"chly meh","example":{"zh":"Isch es bitzeli meh au i Ornig?","be":"Isch chly meh ou i Ornig?","de":"Ist ein wenig mehr auch in Ordnung?"}},{"id":"w-a2-theke-08","de":"in Ordnung","zh":"i Ornig","be":"i Ornig","example":{"zh":"Isch es bitzeli meh au i Ornig?","be":"Isch chly meh ou i Ornig?","de":"Ist ein wenig mehr auch in Ordnung?"}},{"id":"w-a2-theke-09","de":"getrennt verpacken","zh":"separat iipacke","be":"separat ypacke","example":{"zh":"Chönd Si die zwäi Stück separat iipacke?","be":"Chöit Dihr die zwöi Stück separat ypacke?","de":"Können Sie die zwei Stücke getrennt verpacken?"}},{"id":"w-a2-theke-10","de":"die zwei Stücke","zh":"die zwäi Stück","be":"die zwöi Stück","example":{"zh":"Chönd Si die zwäi Stück separat iipacke?","be":"Chöit Dihr die zwöi Stück separat ypacke?","de":"Können Sie die zwei Stücke getrennt verpacken?"}}]},{"id":"a2-kasse","level":"A2","topic":"An der Kasse","task":"Lehne eine Tüte ab und bitte um den Kassenbon.","partner":{"zh":"Bruuched Si na es Säckli?","be":"Bruuchet Dihr no es Säckli?"},"reply":{"zh":"Näi, merci. Chönnt ich de Kassazättel ha?","be":"Nei, merci. Chönnt i dr Kassazättu ha?"},"cards":[{"id":"w-a2-kasse-01","de":"die Kasse","zh":"d Kasse","be":"d Kasse","example":{"zh":"Wo muess ich a de Kasse aastaa?","be":"Wo muess i a dr Kasse astah?","de":"Wo muss ich mich an der Kasse anstellen?"}},{"id":"w-a2-kasse-02","de":"sich anstellen","zh":"aastaa","be":"astah","example":{"zh":"Wo muess ich a de Kasse aastaa?","be":"Wo muess i a dr Kasse astah?","de":"Wo muss ich mich an der Kasse anstellen?"}},{"id":"w-a2-kasse-03","de":"die Einkaufstasche","zh":"d Iichaufstäsche","be":"d Ychoufstäsche","example":{"zh":"Ich ha mini Iichaufstäsche sälber mitbracht.","be":"I ha mini Ychoufstäsche säuber mitbracht.","de":"Ich habe meine Einkaufstasche selbst mitgebracht."}},{"id":"w-a2-kasse-04","de":"selbst mitgebracht","zh":"sälber mitbracht","be":"säuber mitbracht","example":{"zh":"Ich ha mini Iichaufstäsche sälber mitbracht.","be":"I ha mini Ychoufstäsche säuber mitbracht.","de":"Ich habe meine Einkaufstasche selbst mitgebracht."}},{"id":"w-a2-kasse-05","de":"die Tüte","zh":"s Säckli","be":"ds Säckli","example":{"zh":"Es Säckli choscht zuesätzlich zää Rappe.","be":"Es Säckli choschtet zuesätzlech zäh Rappe.","de":"Eine Tüte kostet zusätzlich zehn Rappen."}},{"id":"w-a2-kasse-06","de":"zusätzlich","zh":"zuesätzlich","be":"zuesätzlech","example":{"zh":"Es Säckli choscht zuesätzlich zää Rappe.","be":"Es Säckli choschtet zuesätzlech zäh Rappe.","de":"Eine Tüte kostet zusätzlich zehn Rappen."}},{"id":"w-a2-kasse-07","de":"bar","zh":"bar","be":"bar","example":{"zh":"Zaled Si bar oder kontaktlos?","be":"Zahlet Dihr bar oder kontaktlos?","de":"Zahlen Sie bar oder kontaktlos?"}},{"id":"w-a2-kasse-08","de":"kontaktlos","zh":"kontaktlos","be":"kontaktlos","example":{"zh":"Zaled Si bar oder kontaktlos?","be":"Zahlet Dihr bar oder kontaktlos?","de":"Zahlen Sie bar oder kontaktlos?"}},{"id":"w-a2-kasse-09","de":"der Kassenbon","zh":"de Kassazättel","be":"dr Kassazättu","example":{"zh":"Ich kontrolliere de Kassazättel.","be":"I kontrolliere dr Kassazättu.","de":"Ich kontrolliere den Kassenbon."}},{"id":"w-a2-kasse-10","de":"kontrollieren","zh":"kontrolliere","be":"kontrolliere","example":{"zh":"Ich kontrolliere de Kassazättel.","be":"I kontrolliere dr Kassazättu.","de":"Ich kontrolliere den Kassenbon."}}]},{"id":"a2-umtausch","level":"A2","topic":"Ein Hemd umtauschen","task":"Erkläre den Grund für den Umtausch und sag, welche Grösse du brauchst.","partner":{"zh":"Was isch mit em Hemd nöd guet?","be":"Was isch mit em Hemd nid guet?"},"reply":{"zh":"S isch z chlii. Händ Si s au i Grössi vierzg?","be":"Es isch z chly. Heit Dihr s ou i Gröössi vierzg?"},"cards":[{"id":"w-a2-umtausch-01","de":"umtauschen","zh":"umtuusche","be":"umtuusche","example":{"zh":"Chan ich das T-Shirt umtuusche?","be":"Cha ni das T-Shirt umtuusche?","de":"Kann ich dieses T-Shirt umtauschen?"}},{"id":"w-a2-umtausch-02","de":"das T-Shirt","zh":"s T-Shirt","be":"ds T-Shirt","example":{"zh":"Chan ich das T-Shirt umtuusche?","be":"Cha ni das T-Shirt umtuusche?","de":"Kann ich dieses T-Shirt umtauschen?"}},{"id":"w-a2-umtausch-03","de":"zu klein","zh":"z chlii","be":"z chly","example":{"zh":"S isch z chlii. Händ Si s e Nummere grösser?","be":"Es isch z chly. Heit Dihr s e Nummere grösser?","de":"Es ist zu klein. Haben Sie es eine Nummer grösser?"}},{"id":"w-a2-umtausch-04","de":"eine Nummer grösser","zh":"e Nummere grösser","be":"e Nummere grösser","example":{"zh":"S isch z chlii. Händ Si s e Nummere grösser?","be":"Es isch z chly. Heit Dihr s e Nummere grösser?","de":"Es ist zu klein. Haben Sie es eine Nummer grösser?"}},{"id":"w-a2-umtausch-05","de":"ungetragen","zh":"nöd treit","be":"nid treit","example":{"zh":"S Hemd isch nöd treit, d Etikette isch na draa.","be":"Ds Hemd isch nid treit, d Etikette isch no dra.","de":"Das Hemd ist ungetragen, die Etikette ist noch dran."}},{"id":"w-a2-umtausch-06","de":"die Etikette","zh":"d Etikette","be":"d Etikette","example":{"zh":"S Hemd isch nöd treit, d Etikette isch na draa.","be":"Ds Hemd isch nid treit, d Etikette isch no dra.","de":"Das Hemd ist ungetragen, die Etikette ist noch dran."}},{"id":"w-a2-umtausch-07","de":"zurückgeben","zh":"zrugg gää","be":"zrügg gäh","example":{"zh":"Chan ich s innert ere Wuche zrugg gää?","be":"Cha ni s innert ere Wuche zrügg gäh?","de":"Kann ich es innert einer Woche zurückgeben?"}},{"id":"w-a2-umtausch-08","de":"innert einer Woche","zh":"innert ere Wuche","be":"innert ere Wuche","example":{"zh":"Chan ich s innert ere Wuche zrugg gää?","be":"Cha ni s innert ere Wuche zrügg gäh?","de":"Kann ich es innert einer Woche zurückgeben?"}},{"id":"w-a2-umtausch-09","de":"der Gutschein","zh":"de Guetschii","be":"dr Guetschy","example":{"zh":"Ich überchume en Guetschii statt Gäld.","be":"I überchume ne Guetschy statt Gäud.","de":"Ich bekomme einen Gutschein statt Geld."}},{"id":"w-a2-umtausch-10","de":"statt Geld","zh":"statt Gäld","be":"statt Gäud","example":{"zh":"Ich überchume en Guetschii statt Gäld.","be":"I überchume ne Guetschy statt Gäud.","de":"Ich bekomme einen Gutschein statt Geld."}}]},{"id":"a2-lokal","level":"A2","topic":"Einen Tisch reservieren","task":"Reserviere für drei Personen und bitte um einen Tisch draussen.","partner":{"zh":"Für wie vill Lüüt möchted Si reserviere?","be":"Für wi viu Lüt möchtet Dihr reserviere?"},"reply":{"zh":"Für drüü, am liebschte uf de Terrasse.","be":"Für drü, am liebschte uf dr Terrasse."},"cards":[{"id":"w-a2-lokal-01","de":"reservieren","zh":"reserviere","be":"reserviere","example":{"zh":"Ich möcht für drüü Persone reserviere.","be":"I möcht für drei Persone reserviere.","de":"Ich möchte für drei Personen reservieren."}},{"id":"w-a2-lokal-02","de":"für drei Personen","zh":"für drüü Persone","be":"für drei Persone","example":{"zh":"Ich möcht für drüü Persone reserviere.","be":"I möcht für drei Persone reserviere.","de":"Ich möchte für drei Personen reservieren."}},{"id":"w-a2-lokal-03","de":"draussen","zh":"dusse","be":"dusse","example":{"zh":"Chömer dusse uf de Terrasse sitze?","be":"Chöi mer dusse uf dr Terrasse sitze?","de":"Können wir draussen auf der Terrasse sitzen?"}},{"id":"w-a2-lokal-04","de":"die Terrasse","zh":"d Terrasse","be":"d Terrasse","example":{"zh":"Chömer dusse uf de Terrasse sitze?","be":"Chöi mer dusse uf dr Terrasse sitze?","de":"Können wir draussen auf der Terrasse sitzen?"}},{"id":"w-a2-lokal-05","de":"drinnen","zh":"dinne","be":"dinne","example":{"zh":"Dinne wär na en Tisch am Fänschter frei.","be":"Dinne wär no e Tisch am Fänschter frei.","de":"Drinnen wäre noch ein Tisch am Fenster frei."}},{"id":"w-a2-lokal-06","de":"am Fenster","zh":"am Fänschter","be":"am Fänschter","example":{"zh":"Dinne wär na en Tisch am Fänschter frei.","be":"Dinne wär no e Tisch am Fänschter frei.","de":"Drinnen wäre noch ein Tisch am Fenster frei."}},{"id":"w-a2-lokal-07","de":"auf welchen Namen","zh":"uf wele Name","be":"uf wele Name","example":{"zh":"Uf wele Name lauft d Reservation?","be":"Uf wele Name louft d Reservation?","de":"Auf welchen Namen läuft die Reservation?"}},{"id":"w-a2-lokal-08","de":"die Reservation","zh":"d Reservation","be":"d Reservation","example":{"zh":"Uf wele Name lauft d Reservation?","be":"Uf wele Name louft d Reservation?","de":"Auf welchen Namen läuft die Reservation?"}},{"id":"w-a2-lokal-09","de":"etwas später","zh":"es bitzeli spööter","be":"chly spöter","example":{"zh":"Gib Bscheid, wänn s es bitzeli spööter wird.","be":"Gib Bscheid, we s chly spöter wird.","de":"Gib Bescheid, wenn es etwas später wird."}},{"id":"w-a2-lokal-10","de":"Bescheid geben","zh":"Bscheid gää","be":"Bscheid gäh","example":{"zh":"Gib Bscheid, wänn s es bitzeli spööter wird.","be":"Gib Bscheid, we s chly spöter wird.","de":"Gib Bescheid, wenn es etwas später wird."}}]},{"id":"a2-billett","level":"A2","topic":"Am Billettschalter","task":"Kaufe eine Rückfahrkarte und nenne die gewünschte Klasse.","partner":{"zh":"Äifach oder retour?","be":"Eifach oder retour?"},"reply":{"zh":"Retour uf Luzärn, zweit Klass, mit Halbtax.","be":"Retour uf Luzärn, zwöiti Klass, mit Haubtax."},"cards":[{"id":"w-a2-billett-01","de":"eine einfache Fahrt","zh":"e äifachi Fahrt","be":"e eifachi Fahrt","example":{"zh":"E äifachi Fahrt bis uf Luzärn, bitte.","be":"E eifachi Fahrt bis uf Luzärn, bitte.","de":"Eine einfache Fahrt bis nach Luzern, bitte."}},{"id":"w-a2-billett-02","de":"bis nach Luzern","zh":"bis uf Luzärn","be":"bis uf Luzärn","example":{"zh":"E äifachi Fahrt bis uf Luzärn, bitte.","be":"E eifachi Fahrt bis uf Luzärn, bitte.","de":"Eine einfache Fahrt bis nach Luzern, bitte."}},{"id":"w-a2-billett-03","de":"hin und zurück","zh":"hi und zrugg","be":"hi u zrügg","example":{"zh":"Fahrsch am gliiche Tag hi und zrugg?","be":"Fahrsch am glyche Tag hi u zrügg?","de":"Fährst du am gleichen Tag hin und zurück?"}},{"id":"w-a2-billett-04","de":"am gleichen Tag","zh":"am gliiche Tag","be":"am glyche Tag","example":{"zh":"Fahrsch am gliiche Tag hi und zrugg?","be":"Fahrsch am glyche Tag hi u zrügg?","de":"Fährst du am gleichen Tag hin und zurück?"}},{"id":"w-a2-billett-05","de":"die erste Klasse","zh":"d erscht Klass","be":"d erschti Klass","example":{"zh":"Fahred Si erscht oder zweit Klass?","be":"Fahret Dihr erschti oder zwöiti Klass?","de":"Fahren Sie erste oder zweite Klasse?"}},{"id":"w-a2-billett-06","de":"die zweite Klasse","zh":"d zweit Klass","be":"d zwöiti Klass","example":{"zh":"Fahred Si erscht oder zweit Klass?","be":"Fahret Dihr erschti oder zwöiti Klass?","de":"Fahren Sie erste oder zweite Klasse?"}},{"id":"w-a2-billett-07","de":"das Halbtax","zh":"s Halbtax","be":"ds Haubtax","example":{"zh":"Ich möcht mis Halbtax verlängere.","be":"I möcht mis Haubtax verlängere.","de":"Ich möchte mein Halbtax verlängern."}},{"id":"w-a2-billett-08","de":"verlängern","zh":"verlängere","be":"verlängere","example":{"zh":"Ich möcht mis Halbtax verlängere.","be":"I möcht mis Haubtax verlängere.","de":"Ich möchte mein Halbtax verlängern."}},{"id":"w-a2-billett-09","de":"der Automat","zh":"de Automat","be":"dr Outomat","example":{"zh":"Ich lööse am Automat es Billett.","be":"I löse am Outomat es Biljee.","de":"Ich löse am Automaten eine Fahrkarte."}},{"id":"w-a2-billett-10","de":"eine Fahrkarte lösen","zh":"es Billett lööse","be":"es Biljee löse","example":{"zh":"Ich lööse am Automat es Billett.","be":"I löse am Outomat es Biljee.","de":"Ich löse am Automaten eine Fahrkarte."}}]},{"id":"a2-verbindung","level":"A2","topic":"Anschluss verpasst","task":"Erkläre, was passiert ist, und frag nach der nächsten Verbindung.","partner":{"zh":"Händ Si de Zug verwütscht?","be":"Heit Dihr dr Zug verwütscht?"},"reply":{"zh":"Näi, ich ha de Aaschluss verpasst. Wänn fahrt de nächscht Zug?","be":"Nei, i ha dr Aschluss verpasst. Wänn fahrt dr nöchscht Zug?"},"cards":[{"id":"w-a2-verbindung-01","de":"der Anschluss","zh":"de Aaschluss","be":"dr Aschluss","example":{"zh":"Mir händ de Aaschluss knapp verpasst.","be":"Mir hei dr Aschluss knapp verpasst.","de":"Wir haben den Anschluss knapp verpasst."}},{"id":"w-a2-verbindung-02","de":"verpassen","zh":"verpasse","be":"verpasse","example":{"zh":"Mir händ de Aaschluss knapp verpasst.","be":"Mir hei dr Aschluss knapp verpasst.","de":"Wir haben den Anschluss knapp verpasst."}},{"id":"w-a2-verbindung-03","de":"die Anzeige","zh":"d Aazeig","be":"d Azeig","example":{"zh":"D Aazeig am Perron blinkt.","be":"D Azeig am Perron blinkt.","de":"Die Anzeige am Bahnsteig blinkt."}},{"id":"w-a2-verbindung-04","de":"blinken","zh":"blinke","be":"blinke","example":{"zh":"D Aazeig am Perron blinkt.","be":"D Azeig am Perron blinkt.","de":"Die Anzeige am Bahnsteig blinkt."}},{"id":"w-a2-verbindung-05","de":"die Durchsage","zh":"d Duursag","be":"d Dursag","example":{"zh":"Ich ha d Duursag chuum verstande.","be":"I ha d Dursag chuum verstande.","de":"Ich habe die Durchsage kaum verstanden."}},{"id":"w-a2-verbindung-06","de":"kaum","zh":"chuum","be":"chuum","example":{"zh":"Ich ha d Duursag chuum verstande.","be":"I ha d Dursag chuum verstande.","de":"Ich habe die Durchsage kaum verstanden."}},{"id":"w-a2-verbindung-07","de":"der Regionalzug","zh":"de Regionalzug","be":"dr Regionalzug","example":{"zh":"De Regionalzug fahrt alli halbi Stund.","be":"Dr Regionalzug fahrt aui haubi Stung.","de":"Der Regionalzug fährt alle halbe Stunde."}},{"id":"w-a2-verbindung-08","de":"alle halbe Stunde","zh":"alli halbi Stund","be":"aui haubi Stung","example":{"zh":"De Regionalzug fahrt alli halbi Stund.","be":"Dr Regionalzug fahrt aui haubi Stung.","de":"Der Regionalzug fährt alle halbe Stunde."}},{"id":"w-a2-verbindung-09","de":"noch gültig","zh":"na gültig","be":"no güutig","example":{"zh":"Isch mis Billett im nächschte Zug na gültig?","be":"Isch mis Biljee im nöchschte Zug no güutig?","de":"Ist meine Fahrkarte im nächsten Zug noch gültig?"}},{"id":"w-a2-verbindung-10","de":"im nächsten Zug","zh":"im nächschte Zug","be":"im nöchschte Zug","example":{"zh":"Isch mis Billett im nächschte Zug na gültig?","be":"Isch mis Biljee im nöchschte Zug no güutig?","de":"Ist meine Fahrkarte im nächsten Zug noch gültig?"}}]},{"id":"a2-unterwegs","level":"A2","topic":"Mit dem Velo zur Arbeit","task":"Beschreibe deinen Arbeitsweg und sag, wo du das Velo abstellst.","partner":{"zh":"Wie chunsch am Morge is Büro?","be":"Wi chunnsch am Morge is Büro?"},"reply":{"zh":"Ich fahr em Fluss naa und stell s Velo bim Büro ab.","be":"I fahre em Fluss na u steue ds Velo bim Büro ab."},"cards":[{"id":"w-a2-unterwegs-01","de":"der Arbeitsweg","zh":"de Arbetswäg","be":"dr Arbeitswäg","example":{"zh":"Min Arbetswäg duuret e halbi Stund.","be":"Mi Arbeitswäg duret e haubi Stung.","de":"Mein Arbeitsweg dauert eine halbe Stunde."}},{"id":"w-a2-unterwegs-02","de":"eine halbe Stunde","zh":"e halbi Stund","be":"e haubi Stung","example":{"zh":"Min Arbetswäg duuret e halbi Stund.","be":"Mi Arbeitswäg duret e haubi Stung.","de":"Mein Arbeitsweg dauert eine halbe Stunde."}},{"id":"w-a2-unterwegs-03","de":"der Veloweg","zh":"de Velowäg","be":"dr Velowäg","example":{"zh":"De Velowäg gaat em Fluss naa.","be":"Dr Velowäg geit em Fluss na.","de":"Der Veloweg führt dem Fluss entlang."}},{"id":"w-a2-unterwegs-04","de":"dem Fluss entlang","zh":"em Fluss naa","be":"em Fluss na","example":{"zh":"De Velowäg gaat em Fluss naa.","be":"Dr Velowäg geit em Fluss na.","de":"Der Veloweg führt dem Fluss entlang."}},{"id":"w-a2-unterwegs-05","de":"der Helm","zh":"de Helm","be":"dr Häum","example":{"zh":"Ich setze de Helm uf.","be":"I setze dr Häum uf.","de":"Ich setze den Helm auf."}},{"id":"w-a2-unterwegs-06","de":"aufsetzen","zh":"ufsetze","be":"ufsetze","example":{"zh":"Ich setze de Helm uf.","be":"I setze dr Häum uf.","de":"Ich setze den Helm auf."}},{"id":"w-a2-unterwegs-07","de":"die Kreuzung","zh":"d Chrüüzig","be":"d Chrüzig","example":{"zh":"Bi de Chrüüzig fahr ich vorsichtig.","be":"Bi dr Chrüzig fahre i vorsichtig.","de":"An der Kreuzung fahre ich vorsichtig."}},{"id":"w-a2-unterwegs-08","de":"vorsichtig","zh":"vorsichtig","be":"vorsichtig","example":{"zh":"Bi de Chrüüzig fahr ich vorsichtig.","be":"Bi dr Chrüzig fahre i vorsichtig.","de":"An der Kreuzung fahre ich vorsichtig."}},{"id":"w-a2-unterwegs-09","de":"der Veloständer","zh":"de Veloständer","be":"dr Veloständer","example":{"zh":"Ich schlüüsse s Velo bim Veloständer ab.","be":"I schliesse ds Velo bim Veloständer ab.","de":"Ich schliesse das Velo am Veloständer ab."}},{"id":"w-a2-unterwegs-10","de":"abschliessen","zh":"abschlüüsse","be":"abschliesse","example":{"zh":"Ich schlüüsse s Velo bim Veloständer ab.","be":"I schliesse ds Velo bim Veloständer ab.","de":"Ich schliesse das Velo am Veloständer ab."}}]},{"id":"a2-auto","level":"A2","topic":"Mit dem Auto in die Stadt","task":"Schlage einen Parkplatz vor und sag, wie ihr von dort weiterkommt.","partner":{"zh":"Wo söllemer parkiere?","be":"Wo söue mer parkiere?"},"reply":{"zh":"Im Parkhuus. Vo deet gömmer z Fuess wiiter.","be":"Im Parkhuus. Vo dert gö mer z Fuess wyter."},"cards":[{"id":"w-a2-auto-01","de":"der Stau","zh":"de Stau","be":"dr Stou","example":{"zh":"Im Zentrum häts Stau.","be":"Im Zentrum hets Stou.","de":"Im Zentrum hat es Stau."}},{"id":"w-a2-auto-02","de":"im Zentrum","zh":"im Zentrum","be":"im Zentrum","example":{"zh":"Im Zentrum häts Stau.","be":"Im Zentrum hets Stou.","de":"Im Zentrum hat es Stau."}},{"id":"w-a2-auto-03","de":"die Tankstelle","zh":"d Tankstell","be":"d Tanksteu","example":{"zh":"Ich tanke bi de nächschte Tankstell.","be":"I tanke bi dr nöchschte Tanksteu.","de":"Ich tanke bei der nächsten Tankstelle."}},{"id":"w-a2-auto-04","de":"tanken","zh":"tanke","be":"tanke","example":{"zh":"Ich tanke bi de nächschte Tankstell.","be":"I tanke bi dr nöchschte Tanksteu.","de":"Ich tanke bei der nächsten Tankstelle."}},{"id":"w-a2-auto-05","de":"das Parkhaus","zh":"s Parkhuus","be":"ds Parkhuus","example":{"zh":"Mir parkiered im Parkhuus.","be":"Mir parkiere im Parkhuus.","de":"Wir parkieren im Parkhaus."}},{"id":"w-a2-auto-06","de":"parkieren","zh":"parkiere","be":"parkiere","example":{"zh":"Mir parkiered im Parkhuus.","be":"Mir parkiere im Parkhuus.","de":"Wir parkieren im Parkhaus."}},{"id":"w-a2-auto-07","de":"der Parkplatz","zh":"de Parkplatz","be":"dr Parkplatz","example":{"zh":"Isch de Parkplatz da bsetzt?","be":"Isch dr Parkplatz hie bsetzt?","de":"Ist der Parkplatz hier besetzt?"}},{"id":"w-a2-auto-08","de":"besetzt","zh":"bsetzt","be":"bsetzt","example":{"zh":"Isch de Parkplatz da bsetzt?","be":"Isch dr Parkplatz hie bsetzt?","de":"Ist der Parkplatz hier besetzt?"}},{"id":"w-a2-auto-09","de":"die Parkuhr","zh":"d Parkuhr","be":"d Parkuhr","example":{"zh":"Muess ich bi de Parkuhr Münz iiwerfe?","be":"Muess i bi dr Parkuhr Münz ywerfe?","de":"Muss ich bei der Parkuhr Münzen einwerfen?"}},{"id":"w-a2-auto-10","de":"Münzen einwerfen","zh":"Münz iiwerfe","be":"Münz ywerfe","example":{"zh":"Muess ich bi de Parkuhr Münz iiwerfe?","be":"Muess i bi dr Parkuhr Münz ywerfe?","de":"Muss ich bei der Parkuhr Münzen einwerfen?"}}]},{"id":"a2-taxi","level":"A2","topic":"Ein Taxi bestellen","task":"Bestelle ein Taxi für eine bestimmte Zeit und nenne dein Ziel.","partner":{"zh":"Wo söll ich Si abhole?","be":"Wo söu i Öich abhole?"},"reply":{"zh":"Am achti vor em Hotel. Ich muess a Flughafe.","be":"Am achti vor em Hotel. I muess a Flughafe."},"cards":[{"id":"w-a2-taxi-01","de":"das Taxi","zh":"s Taxi","be":"ds Taxi","example":{"zh":"Ich bschtelle es Taxi uf achti.","be":"I bschtelle es Taxi uf achti.","de":"Ich bestelle ein Taxi auf acht Uhr."}},{"id":"w-a2-taxi-02","de":"auf acht Uhr","zh":"uf achti","be":"uf achti","example":{"zh":"Ich bschtelle es Taxi uf achti.","be":"I bschtelle es Taxi uf achti.","de":"Ich bestelle ein Taxi auf acht Uhr."}},{"id":"w-a2-taxi-03","de":"der Flughafen","zh":"de Flughafe","be":"dr Flughafe","example":{"zh":"Ich muess möglischt schnäll a Flughafe.","be":"I muess möglechscht schnäu a Flughafe.","de":"Ich muss möglichst schnell zum Flughafen."}},{"id":"w-a2-taxi-04","de":"möglichst schnell","zh":"möglischt schnäll","be":"möglechscht schnäu","example":{"zh":"Ich muess möglischt schnäll a Flughafe.","be":"I muess möglechscht schnäu a Flughafe.","de":"Ich muss möglichst schnell zum Flughafen."}},{"id":"w-a2-taxi-05","de":"das Gepäck","zh":"s Gepäck","be":"ds Gepäck","example":{"zh":"Häts im Kofferruum Platz fürs Gepäck?","be":"Hets im Kofferruum Platz fürs Gepäck?","de":"Hat es im Kofferraum Platz fürs Gepäck?"}},{"id":"w-a2-taxi-06","de":"der Kofferraum","zh":"de Kofferruum","be":"dr Kofferruum","example":{"zh":"Häts im Kofferruum Platz fürs Gepäck?","be":"Hets im Kofferruum Platz fürs Gepäck?","de":"Hat es im Kofferraum Platz fürs Gepäck?"}},{"id":"w-a2-taxi-07","de":"anhalten","zh":"aahalte","be":"ahaute","example":{"zh":"Chönd Si a de Egge aahalte?","be":"Chöit Dihr a dr Egge ahaute?","de":"Können Sie an der Ecke anhalten?"}},{"id":"w-a2-taxi-08","de":"an der Ecke","zh":"a de Egge","be":"a dr Egge","example":{"zh":"Chönd Si a de Egge aahalte?","be":"Chöit Dihr a dr Egge ahaute?","de":"Können Sie an der Ecke anhalten?"}},{"id":"w-a2-taxi-09","de":"die Quittung","zh":"d Quittig","be":"d Quittig","example":{"zh":"Überchum ich e Quittig für d Fahrt?","be":"Überchume i e Quittig für d Fahrt?","de":"Bekomme ich eine Quittung für die Fahrt?"}},{"id":"w-a2-taxi-10","de":"für die Fahrt","zh":"für d Fahrt","be":"für d Fahrt","example":{"zh":"Überchum ich e Quittig für d Fahrt?","be":"Überchume i e Quittig für d Fahrt?","de":"Bekomme ich eine Quittung für die Fahrt?"}}]},{"id":"a2-hotel","level":"A2","topic":"An der Rezeption","task":"Bitte um ein Zimmer für zwei und frag, ob das Frühstück dabei ist.","partner":{"zh":"Was für es Zimmer sueched Si?","be":"Was für nes Zimmer suechet Dihr?"},"reply":{"zh":"Es Doppelzimmer für zwäi Nächt. Isch de Zmorge debii?","be":"Es Doppeuzimmer für zwo Nächt. Isch ds Zmorge derby?"},"cards":[{"id":"w-a2-hotel-01","de":"das Hotel","zh":"s Hotel","be":"ds Hotel","example":{"zh":"Mir übernachted im Hotel am See.","be":"Mir übernachte im Hotel am See.","de":"Wir übernachten im Hotel am See."}},{"id":"w-a2-hotel-02","de":"übernachten","zh":"übernachte","be":"übernachte","example":{"zh":"Mir übernachted im Hotel am See.","be":"Mir übernachte im Hotel am See.","de":"Wir übernachten im Hotel am See."}},{"id":"w-a2-hotel-03","de":"das Einzelzimmer","zh":"s Äinzelzimmer","be":"ds Einzuzimmer","example":{"zh":"Es Äinzelzimmer oder es Doppelzimmer?","be":"Es Einzuzimmer oder es Doppeuzimmer?","de":"Ein Einzelzimmer oder ein Doppelzimmer?"}},{"id":"w-a2-hotel-04","de":"das Doppelzimmer","zh":"s Doppelzimmer","be":"ds Doppeuzimmer","example":{"zh":"Es Äinzelzimmer oder es Doppelzimmer?","be":"Es Einzuzimmer oder es Doppeuzimmer?","de":"Ein Einzelzimmer oder ein Doppelzimmer?"}},{"id":"w-a2-hotel-05","de":"pro Nacht","zh":"pro Nacht","be":"pro Nacht","example":{"zh":"Was choscht s Zimmer pro Nacht mit Zmorge?","be":"Was choschtet ds Zimmer pro Nacht mit Zmorge?","de":"Was kostet das Zimmer pro Nacht mit Frühstück?"}},{"id":"w-a2-hotel-06","de":"mit Frühstück","zh":"mit Zmorge","be":"mit Zmorge","example":{"zh":"Was choscht s Zimmer pro Nacht mit Zmorge?","be":"Was choschtet ds Zimmer pro Nacht mit Zmorge?","de":"Was kostet das Zimmer pro Nacht mit Frühstück?"}},{"id":"w-a2-hotel-07","de":"die Rezeption","zh":"d Rezeption","be":"d Rezeption","example":{"zh":"D Zimmercharte gits a de Rezeption.","be":"D Zimmercharte gits a dr Rezeption.","de":"Die Zimmerkarte gibt es an der Rezeption."}},{"id":"w-a2-hotel-08","de":"die Zimmerkarte","zh":"d Zimmercharte","be":"d Zimmercharte","example":{"zh":"D Zimmercharte gits a de Rezeption.","be":"D Zimmercharte gits a dr Rezeption.","de":"Die Zimmerkarte gibt es an der Rezeption."}},{"id":"w-a2-hotel-09","de":"abreisen","zh":"abräise","be":"abreise","example":{"zh":"Mir räised am früehe Morge ab.","be":"Mir reise am früehe Morge ab.","de":"Wir reisen am frühen Morgen ab."}},{"id":"w-a2-hotel-10","de":"am frühen Morgen","zh":"am früehe Morge","be":"am früehe Morge","example":{"zh":"Mir räised am früehe Morge ab.","be":"Mir reise am früehe Morge ab.","de":"Wir reisen am frühen Morgen ab."}}]},{"id":"a2-unterkunft","level":"A2","topic":"Etwas fehlt im Zimmer","task":"Bitte um ein weiteres Handtuch und eine Decke.","partner":{"zh":"Bruuched Si suscht na öppis fürs Zimmer?","be":"Bruuchet Dihr süsch no öppis fürs Zimmer?"},"reply":{"zh":"Ja, na es Handtuech und e Decki, bitte.","be":"Ja, no es Hangtuech u ne Decki, bitte."},"cards":[{"id":"w-a2-unterkunft-01","de":"das Handtuch","zh":"s Handtuech","be":"ds Hangtuech","example":{"zh":"Da isch es Handtuech. Ich bruuche na äis dezue.","be":"Hie isch es Hangtuech. I bruuche no eis derzue.","de":"Hier ist ein Handtuch. Ich brauche ein weiteres."}},{"id":"w-a2-unterkunft-02","de":"ein weiteres","zh":"na äis dezue","be":"no eis derzue","example":{"zh":"Da isch es Handtuech. Ich bruuche na äis dezue.","be":"Hie isch es Hangtuech. I bruuche no eis derzue.","de":"Hier ist ein Handtuch. Ich brauche ein weiteres."}},{"id":"w-a2-unterkunft-03","de":"die Decke","zh":"d Decki","be":"d Decki","example":{"zh":"Für de Winter isch die Decki z dünn.","be":"Für e Winter isch die Decki z dünn.","de":"Für den Winter ist diese Decke zu dünn."}},{"id":"w-a2-unterkunft-04","de":"zu dünn","zh":"z dünn","be":"z dünn","example":{"zh":"Für de Winter isch die Decki z dünn.","be":"Für e Winter isch die Decki z dünn.","de":"Für den Winter ist diese Decke zu dünn."}},{"id":"w-a2-unterkunft-05","de":"der Fernseher","zh":"de Fernseher","be":"dr Fernseh","example":{"zh":"Wo isch d Fernbedienig für de Fernseher?","be":"Wo isch d Fernbedienig für e Fernseh?","de":"Wo ist die Fernbedienung für den Fernseher?"}},{"id":"w-a2-unterkunft-06","de":"die Fernbedienung","zh":"d Fernbedienig","be":"d Fernbedienig","example":{"zh":"Wo isch d Fernbedienig für de Fernseher?","be":"Wo isch d Fernbedienig für e Fernseh?","de":"Wo ist die Fernbedienung für den Fernseher?"}},{"id":"w-a2-unterkunft-07","de":"der Lärm","zh":"de Lärm","be":"dr Lärm","example":{"zh":"De Lärm chunnt vo dusse.","be":"Dr Lärm chunnt vo dusse.","de":"Der Lärm kommt von draussen."}},{"id":"w-a2-unterkunft-08","de":"von draussen","zh":"vo dusse","be":"vo dusse","example":{"zh":"De Lärm chunnt vo dusse.","be":"Dr Lärm chunnt vo dusse.","de":"Der Lärm kommt von draussen."}},{"id":"w-a2-unterkunft-09","de":"das Zimmer wechseln","zh":"s Zimmer wächsle","be":"ds Zimmer wächsle","example":{"zh":"Wänn möglich würd ich gärn s Zimmer wächsle.","be":"We möglech würd i gärn ds Zimmer wächsle.","de":"Wenn möglich würde ich gern das Zimmer wechseln."}},{"id":"w-a2-unterkunft-10","de":"wenn möglich","zh":"wänn möglich","be":"we möglech","example":{"zh":"Wänn möglich würd ich gärn s Zimmer wächsle.","be":"We möglech würd i gärn ds Zimmer wächsle.","de":"Wenn möglich würde ich gern das Zimmer wechseln."}}]},{"id":"a2-flug","level":"A2","topic":"Vor dem Abflug","task":"Frag, wo du deinen Koffer abgeben kannst und wann du zum Gate musst.","partner":{"zh":"Händ Si scho iigcheckt?","be":"Heit Dihr scho ygcheckt?"},"reply":{"zh":"Ja. Wo gib ich min Koffer ab? Wänn muess ich ans Gate?","be":"Ja. Wo gib i mi Koffer ab? Wänn muess i ads Gate?"},"cards":[{"id":"w-a2-flug-01","de":"der Flug","zh":"de Flug","be":"dr Flug","example":{"zh":"Mir händ en Flug uf Rom buecht.","be":"Mir hei ne Flug uf Rom buecht.","de":"Wir haben einen Flug nach Rom gebucht."}},{"id":"w-a2-flug-02","de":"buchen","zh":"bueche","be":"bueche","example":{"zh":"Mir händ en Flug uf Rom buecht.","be":"Mir hei ne Flug uf Rom buecht.","de":"Wir haben einen Flug nach Rom gebucht."}},{"id":"w-a2-flug-03","de":"einchecken","zh":"iichecke","be":"ychecke","example":{"zh":"Chömer scho online iichecke?","be":"Chöi mer scho online ychecke?","de":"Können wir schon online einchecken?"}},{"id":"w-a2-flug-04","de":"online","zh":"online","be":"online","example":{"zh":"Chömer scho online iichecke?","be":"Chöi mer scho online ychecke?","de":"Können wir schon online einchecken?"}},{"id":"w-a2-flug-05","de":"das Handgepäck","zh":"s Handgepäck","be":"ds Hanggepäck","example":{"zh":"Was wägt dis Handgepäck?","be":"Was wägt dis Hanggepäck?","de":"Wie viel wiegt dein Handgepäck?"}},{"id":"w-a2-flug-06","de":"wiegen","zh":"wäge","be":"wäge","example":{"zh":"Was wägt dis Handgepäck?","be":"Was wägt dis Hanggepäck?","de":"Wie viel wiegt dein Handgepäck?"}},{"id":"w-a2-flug-07","de":"die Bordkarte","zh":"d Bordcharte","be":"d Bordcharte","example":{"zh":"Ich ha d Bordcharte uf em Handy.","be":"I ha d Bordcharte uf em Handy.","de":"Ich habe die Bordkarte auf dem Handy."}},{"id":"w-a2-flug-08","de":"auf dem Handy","zh":"uf em Handy","be":"uf em Handy","example":{"zh":"Ich ha d Bordcharte uf em Handy.","be":"I ha d Bordcharte uf em Handy.","de":"Ich habe die Bordkarte auf dem Handy."}},{"id":"w-a2-flug-09","de":"der Abflug","zh":"de Abflug","be":"dr Abflug","example":{"zh":"De Abflug isch in ere Stund.","be":"Dr Abflug isch i nere Stung.","de":"Der Abflug ist in einer Stunde."}},{"id":"w-a2-flug-10","de":"in einer Stunde","zh":"in ere Stund","be":"i nere Stung","example":{"zh":"De Abflug isch in ere Stund.","be":"Dr Abflug isch i nere Stung.","de":"Der Abflug ist in einer Stunde."}}]},{"id":"a2-stadt","level":"A2","topic":"Ein freier Nachmittag","task":"Schlage zwei Orte vor und frag, was dein Gast lieber sehen möchte.","partner":{"zh":"Was chömer hüt Namittag aaluege?","be":"Was chöi mer hütt am Namittag aluege?"},"reply":{"zh":"D Altstadt oder s Museum. Was isch der lieber?","be":"D Autstadt oder ds Museum. Was isch der lieber?"},"cards":[{"id":"w-a2-stadt-01","de":"die Altstadt","zh":"d Altstadt","be":"d Autstadt","example":{"zh":"Mir spaziered dur d Altstadt.","be":"Mir spaziere dür d Autstadt.","de":"Wir spazieren durch die Altstadt."}},{"id":"w-a2-stadt-02","de":"spazieren","zh":"spaziere","be":"spaziere","example":{"zh":"Mir spaziered dur d Altstadt.","be":"Mir spaziere dür d Autstadt.","de":"Wir spazieren durch die Altstadt."}},{"id":"w-a2-stadt-03","de":"das Museum","zh":"s Museum","be":"ds Museum","example":{"zh":"Was choscht de Iitritt is Museum?","be":"Was choschtet dr Ytritt is Museum?","de":"Was kostet der Eintritt ins Museum?"}},{"id":"w-a2-stadt-04","de":"der Eintritt","zh":"de Iitritt","be":"dr Ytritt","example":{"zh":"Was choscht de Iitritt is Museum?","be":"Was choschtet dr Ytritt is Museum?","de":"Was kostet der Eintritt ins Museum?"}},{"id":"w-a2-stadt-05","de":"die Führung","zh":"d Füehrig","be":"d Füehrig","example":{"zh":"Gits e Füehrig uf Tüütsch?","be":"Gits e Füehrig uf Dütsch?","de":"Gibt es eine Führung auf Deutsch?"}},{"id":"w-a2-stadt-06","de":"auf Deutsch","zh":"uf Tüütsch","be":"uf Dütsch","example":{"zh":"Gits e Füehrig uf Tüütsch?","be":"Gits e Füehrig uf Dütsch?","de":"Gibt es eine Führung auf Deutsch?"}},{"id":"w-a2-stadt-07","de":"der Turm","zh":"de Turm","be":"dr Turm","example":{"zh":"Vom Turm häsch e super Uussicht.","be":"Vom Turm hesch e super Ussicht.","de":"Vom Turm hast du eine tolle Aussicht."}},{"id":"w-a2-stadt-08","de":"die Aussicht","zh":"d Uussicht","be":"d Ussicht","example":{"zh":"Vom Turm häsch e super Uussicht.","be":"Vom Turm hesch e super Ussicht.","de":"Vom Turm hast du eine tolle Aussicht."}},{"id":"w-a2-stadt-09","de":"fotografieren","zh":"fotografiere","be":"fotografiere","example":{"zh":"Ich fotografiere d Hüüser i de Gass.","be":"I fotografiere d Hüser i dr Gass.","de":"Ich fotografiere die Häuser in der Gasse."}},{"id":"w-a2-stadt-10","de":"in der Gasse","zh":"i de Gass","be":"i dr Gass","example":{"zh":"Ich fotografiere d Hüüser i de Gass.","be":"I fotografiere d Hüser i dr Gass.","de":"Ich fotografiere die Häuser in der Gasse."}}]},{"id":"a2-wolken","level":"A2","topic":"Das Wetter wechselt","task":"Beschreibe die Wettervorhersage und schlage einen anderen Plan vor.","partner":{"zh":"Gömmer moorn go wandere?","be":"Gö mer morn ga wandere?"},"reply":{"zh":"Es söll es Gwitter gää. Gömmer lieber is Kino?","be":"Es söu es Gwitter gäh. Gö mer lieber is Kino?"},"cards":[{"id":"w-a2-wolken-01","de":"die Wettervorhersage","zh":"de Wätterbricht","be":"dr Wätterbricht","example":{"zh":"De Wätterbricht hät sich gänderet.","be":"Dr Wätterbricht het sech gänderet.","de":"Die Wettervorhersage hat sich geändert."}},{"id":"w-a2-wolken-02","de":"sich ändern","zh":"sich ändere","be":"sech ändere","example":{"zh":"De Wätterbricht hät sich gänderet.","be":"Dr Wätterbricht het sech gänderet.","de":"Die Wettervorhersage hat sich geändert."}},{"id":"w-a2-wolken-03","de":"bewölkt","zh":"bewölkt","be":"bewöukt","example":{"zh":"Es bliibt de ganz Tag bewölkt.","be":"Es blybt dr ganz Tag bewöukt.","de":"Es bleibt den ganzen Tag bewölkt."}},{"id":"w-a2-wolken-04","de":"den ganzen Tag","zh":"de ganz Tag","be":"dr ganz Tag","example":{"zh":"Es bliibt de ganz Tag bewölkt.","be":"Es blybt dr ganz Tag bewöukt.","de":"Es bleibt den ganzen Tag bewölkt."}},{"id":"w-a2-wolken-05","de":"das Gewitter","zh":"s Gwitter","be":"ds Gwitter","example":{"zh":"Gäge Abig gits es Gwitter.","be":"Gäge Aabe gits es Gwitter.","de":"Gegen Abend gibt es ein Gewitter."}},{"id":"w-a2-wolken-06","de":"gegen Abend","zh":"gäge Abig","be":"gäge Aabe","example":{"zh":"Gäge Abig gits es Gwitter.","be":"Gäge Aabe gits es Gwitter.","de":"Gegen Abend gibt es ein Gewitter."}},{"id":"w-a2-wolken-07","de":"nass","zh":"nass","be":"nass","example":{"zh":"Ohni Rägejagge bin ich nass worde.","be":"Ohni Rägejagge bin i nass worde.","de":"Ohne Regenjacke bin ich nass geworden."}},{"id":"w-a2-wolken-08","de":"die Regenjacke","zh":"d Rägejagge","be":"d Rägejagge","example":{"zh":"Ohni Rägejagge bin ich nass worde.","be":"Ohni Rägejagge bin i nass worde.","de":"Ohne Regenjacke bin ich nass geworden."}},{"id":"w-a2-wolken-09","de":"lieber","zh":"lieber","be":"lieber","example":{"zh":"Ich würd lieber i de Stadt bliibe.","be":"I würd lieber i dr Stadt blybe.","de":"Ich würde lieber in der Stadt bleiben."}},{"id":"w-a2-wolken-10","de":"in der Stadt bleiben","zh":"i de Stadt bliibe","be":"i dr Stadt blybe","example":{"zh":"Ich würd lieber i de Stadt bliibe.","be":"I würd lieber i dr Stadt blybe.","de":"Ich würde lieber in der Stadt bleiben."}}]},{"id":"a2-beruf","level":"A2","topic":"Was arbeitest du?","task":"Erzähl, was du beruflich machst und wo du arbeitest.","partner":{"zh":"Was schaffsch du eigentlich?","be":"Was schaffsch du eigentlech?"},"reply":{"zh":"Ich bi Gärtnerin. Ich schaffe i de Stadt.","be":"I bi Gärtnerin. I schaffe i dr Stadt."},"cards":[{"id":"w-a2-beruf-01","de":"der Beruf","zh":"de Bruef","be":"dr Bruef","example":{"zh":"Wele Bruef häsch gwählt?","be":"Wele Bruef hesch gwählt?","de":"Welchen Beruf hast du gewählt?"}},{"id":"w-a2-beruf-02","de":"wählen","zh":"wähle","be":"wähle","example":{"zh":"Wele Bruef häsch gwählt?","be":"Wele Bruef hesch gwählt?","de":"Welchen Beruf hast du gewählt?"}},{"id":"w-a2-beruf-03","de":"der Bäcker","zh":"de Beck","be":"dr Beck","example":{"zh":"De Beck schafft i de Nacht.","be":"Dr Beck schaffet i dr Nacht.","de":"Der Bäcker arbeitet nachts."}},{"id":"w-a2-beruf-04","de":"nachts","zh":"i de Nacht","be":"i dr Nacht","example":{"zh":"De Beck schafft i de Nacht.","be":"Dr Beck schaffet i dr Nacht.","de":"Der Bäcker arbeitet nachts."}},{"id":"w-a2-beruf-05","de":"die Gärtnerin","zh":"d Gärtnerin","be":"d Gärtnerin","example":{"zh":"Ich schaffe als Gärtnerin im Park.","be":"I schaffe aus Gärtnerin im Park.","de":"Ich arbeite als Gärtnerin im Park."}},{"id":"w-a2-beruf-06","de":"arbeiten","zh":"schaffe","be":"schaffe","example":{"zh":"Ich schaffe als Gärtnerin im Park.","be":"I schaffe aus Gärtnerin im Park.","de":"Ich arbeite als Gärtnerin im Park."}},{"id":"w-a2-beruf-07","de":"der Koch","zh":"de Choch","be":"dr Choch","example":{"zh":"Min Brüeder isch Choch im Restaurant am See.","be":"Mi Brueder isch Choch im Restaurant am See.","de":"Mein Bruder ist Koch im Restaurant am See."}},{"id":"w-a2-beruf-08","de":"das Restaurant","zh":"s Restaurant","be":"ds Restaurant","example":{"zh":"Min Brüeder isch Choch im Restaurant am See.","be":"Mi Brueder isch Choch im Restaurant am See.","de":"Mein Bruder ist Koch im Restaurant am See."}},{"id":"w-a2-beruf-09","de":"die Verkäuferin","zh":"d Verchäuferin","be":"d Verchöiferin","example":{"zh":"Si schafft Teilziit als Verchäuferin.","be":"Si schaffet Teilzyt aus Verchöiferin.","de":"Sie arbeitet in Teilzeit als Verkäuferin."}},{"id":"w-a2-beruf-10","de":"in Teilzeit","zh":"Teilziit","be":"Teilzyt","example":{"zh":"Si schafft Teilziit als Verchäuferin.","be":"Si schaffet Teilzyt aus Verchöiferin.","de":"Sie arbeitet in Teilzeit als Verkäuferin."}}]},{"id":"a2-team","level":"A2","topic":"Der erste Arbeitstag","task":"Stell dich vor und frag, wo dein Arbeitsplatz ist.","partner":{"zh":"Hoi, du bisch sicher nöi bi eus?","be":"Salü, du bisch sicher nöi bi üs?"},"reply":{"zh":"Ja, ich bi d Lina. Wo isch min Arbetsplatz?","be":"Ja, i bi d Lina. Wo isch mi Arbeitsplatz?"},"cards":[{"id":"w-a2-team-01","de":"der erste Arbeitstag","zh":"de erscht Arbetstag","be":"dr erscht Arbeitstag","example":{"zh":"Hüt isch min erscht Arbetstag. Ich bi ufgregt.","be":"Hütt isch mi erscht Arbeitstag. I bi ufgregt.","de":"Heute ist mein erster Arbeitstag. Ich bin aufgeregt."}},{"id":"w-a2-team-02","de":"aufgeregt","zh":"ufgregt","be":"ufgregt","example":{"zh":"Hüt isch min erscht Arbetstag. Ich bi ufgregt.","be":"Hütt isch mi erscht Arbeitstag. I bi ufgregt.","de":"Heute ist mein erster Arbeitstag. Ich bin aufgeregt."}},{"id":"w-a2-team-03","de":"der Empfang","zh":"de Empfang","be":"dr Empfang","example":{"zh":"Ich mälde mich am Empfang.","be":"I mälde mi am Empfang.","de":"Ich melde mich am Empfang."}},{"id":"w-a2-team-04","de":"sich melden","zh":"sich mälde","be":"sech mälde","example":{"zh":"Ich mälde mich am Empfang.","be":"I mälde mi am Empfang.","de":"Ich melde mich am Empfang."}},{"id":"w-a2-team-05","de":"die Chefin","zh":"d Chefin","be":"d Chefin","example":{"zh":"D Chefin stellt mer s Team vor.","be":"D Chefin steut mer ds Team vor.","de":"Die Chefin stellt mir das Team vor."}},{"id":"w-a2-team-06","de":"das Team","zh":"s Team","be":"ds Team","example":{"zh":"D Chefin stellt mer s Team vor.","be":"D Chefin steut mer ds Team vor.","de":"Die Chefin stellt mir das Team vor."}},{"id":"w-a2-team-07","de":"der Arbeitsplatz","zh":"de Arbetsplatz","be":"dr Arbeitsplatz","example":{"zh":"Min Arbetsplatz isch näbed de Tür.","be":"Mi Arbeitsplatz isch näbe dr Türe.","de":"Mein Arbeitsplatz ist neben der Tür."}},{"id":"w-a2-team-08","de":"neben der Tür","zh":"näbed de Tür","be":"näbe dr Türe","example":{"zh":"Min Arbetsplatz isch näbed de Tür.","be":"Mi Arbeitsplatz isch näbe dr Türe.","de":"Mein Arbeitsplatz ist neben der Tür."}},{"id":"w-a2-team-09","de":"der Kollege","zh":"de Kolleg","be":"dr Kolleg","example":{"zh":"Wele Kolleg isch defür zueständig?","be":"Wele Kolleg isch derfür zueständig?","de":"Welcher Kollege ist dafür zuständig?"}},{"id":"w-a2-team-10","de":"zuständig","zh":"zueständig","be":"zueständig","example":{"zh":"Wele Kolleg isch defür zueständig?","be":"Wele Kolleg isch derfür zueständig?","de":"Welcher Kollege ist dafür zuständig?"}}]},{"id":"a2-erklaeren","level":"A2","topic":"Noch einmal zeigen","task":"Sag, dass du Hilfe brauchst, und frag, wie man die Maschine einschaltet.","partner":{"zh":"Weisch, wie die Maschine lauft?","be":"Weisch, wi die Maschine louft?"},"reply":{"zh":"Ich bruuche Hilf. Wie schalt ich si ii?","be":"I bruuche Hiuf. Wi schaute i se y?"},"cards":[{"id":"w-a2-erklaeren-01","de":"die Maschine","zh":"d Maschine","be":"d Maschine","example":{"zh":"Wie bedien ich die Maschine?","be":"Wi bediene i die Maschine?","de":"Wie bediene ich diese Maschine?"}},{"id":"w-a2-erklaeren-02","de":"bedienen","zh":"bediene","be":"bediene","example":{"zh":"Wie bedien ich die Maschine?","be":"Wi bediene i die Maschine?","de":"Wie bediene ich diese Maschine?"}},{"id":"w-a2-erklaeren-03","de":"der Knopf","zh":"de Chnopf","be":"dr Chnopf","example":{"zh":"Wele Chnopf muess ich drucke?","be":"Wele Chnopf muess i drücke?","de":"Welchen Knopf muss ich drücken?"}},{"id":"w-a2-erklaeren-04","de":"drücken","zh":"drucke","be":"drücke","example":{"zh":"Wele Chnopf muess ich drucke?","be":"Wele Chnopf muess i drücke?","de":"Welchen Knopf muss ich drücken?"}},{"id":"w-a2-erklaeren-05","de":"noch einmal","zh":"na mal","be":"no mau","example":{"zh":"Chasch mer das na mal vormache?","be":"Chasch mer das no mau vormache?","de":"Kannst du mir das noch einmal vormachen?"}},{"id":"w-a2-erklaeren-06","de":"vormachen","zh":"vormache","be":"vormache","example":{"zh":"Chasch mer das na mal vormache?","be":"Chasch mer das no mau vormache?","de":"Kannst du mir das noch einmal vormachen?"}},{"id":"w-a2-erklaeren-07","de":"aufpassen","zh":"ufpasse","be":"ufpasse","example":{"zh":"Wo muess ich bsunders ufpasse?","be":"Wo muess i bsungers ufpasse?","de":"Wo muss ich besonders aufpassen?"}},{"id":"w-a2-erklaeren-08","de":"besonders","zh":"bsunders","be":"bsungers","example":{"zh":"Wo muess ich bsunders ufpasse?","be":"Wo muess i bsungers ufpasse?","de":"Wo muss ich besonders aufpassen?"}},{"id":"w-a2-erklaeren-09","de":"ausprobieren","zh":"uusprobiere","be":"usprobiere","example":{"zh":"Jetzt probier ich s sälber uus.","be":"Itz probiere i s säuber us.","de":"Jetzt probiere ich es selbst aus."}},{"id":"w-a2-erklaeren-10","de":"selbst","zh":"sälber","be":"säuber","example":{"zh":"Jetzt probier ich s sälber uus.","be":"Itz probiere i s säuber us.","de":"Jetzt probiere ich es selbst aus."}}]},{"id":"a2-mail","level":"A2","topic":"Eine kurze E-Mail","task":"Sag, dass du die Mail erhalten hast, aber der Anhang fehlt.","partner":{"zh":"Isch mis Mail aacho?","be":"Isch mis Mail acho?"},"reply":{"zh":"Ja, ich ha s Mail übercho. De Aahang fählt aber.","be":"Ja, i ha ds Mail übercho. Dr Ahang fählt aber."},"cards":[{"id":"w-a2-mail-01","de":"die E-Mail","zh":"s Mail","be":"ds Mail","example":{"zh":"Ich beantworte s Mail na hüt.","be":"I beantworte ds Mail no hütt.","de":"Ich beantworte die E-Mail noch heute."}},{"id":"w-a2-mail-02","de":"beantworten","zh":"beantworte","be":"beantworte","example":{"zh":"Ich beantworte s Mail na hüt.","be":"I beantworte ds Mail no hütt.","de":"Ich beantworte die E-Mail noch heute."}},{"id":"w-a2-mail-03","de":"der Betreff","zh":"de Beträff","be":"dr Beträff","example":{"zh":"D Uuftragsnummere staat im Beträff.","be":"D Uftragsnummere steit im Beträff.","de":"Die Auftragsnummer steht im Betreff."}},{"id":"w-a2-mail-04","de":"die Auftragsnummer","zh":"d Uuftragsnummere","be":"d Uftragsnummere","example":{"zh":"D Uuftragsnummere staat im Beträff.","be":"D Uftragsnummere steit im Beträff.","de":"Die Auftragsnummer steht im Betreff."}},{"id":"w-a2-mail-05","de":"der Anhang","zh":"de Aahang","be":"dr Ahang","example":{"zh":"Chasch mer de Aahang na mal schicke?","be":"Chasch mer dr Ahang no mau schicke?","de":"Kannst du mir den Anhang nochmals senden?"}},{"id":"w-a2-mail-06","de":"nochmals senden","zh":"na mal schicke","be":"no mau schicke","example":{"zh":"Chasch mer de Aahang na mal schicke?","be":"Chasch mer dr Ahang no mau schicke?","de":"Kannst du mir den Anhang nochmals senden?"}},{"id":"w-a2-mail-07","de":"die Datei","zh":"d Datei","be":"d Datei","example":{"zh":"Wo söll ich d Datei späichere?","be":"Wo söu i d Datei speichere?","de":"Wo soll ich die Datei speichern?"}},{"id":"w-a2-mail-08","de":"speichern","zh":"späichere","be":"speichere","example":{"zh":"Wo söll ich d Datei späichere?","be":"Wo söu i d Datei speichere?","de":"Wo soll ich die Datei speichern?"}},{"id":"w-a2-mail-09","de":"weiterleiten","zh":"wiiterleite","be":"wyterleite","example":{"zh":"Ich leite s Mail a alli wiiter.","be":"I leite ds Mail a aui wyter.","de":"Ich leite die E-Mail an alle weiter."}},{"id":"w-a2-mail-10","de":"an alle","zh":"a alli","be":"a aui","example":{"zh":"Ich leite s Mail a alli wiiter.","be":"I leite ds Mail a aui wyter.","de":"Ich leite die E-Mail an alle weiter."}}]},{"id":"a2-buero","level":"A2","topic":"Am Schreibtisch","task":"Bitte um Papier und frag, wo der Drucker steht.","partner":{"zh":"Was bruuchsch na fürs Büro?","be":"Was bruuchsch no fürs Büro?"},"reply":{"zh":"Es paar Blatt Papier, bitte. Wo staat de Drucker?","be":"Es paar Blatt Papier, bitte. Wo steit dr Drucker?"},"cards":[{"id":"w-a2-buero-01","de":"der Schreibtisch","zh":"de Schriibtisch","be":"dr Schrybtisch","example":{"zh":"Din Schriibtisch isch sehr ordentlich.","be":"Di Schrybtisch isch sehr ordentlech.","de":"Dein Schreibtisch ist sehr ordentlich."}},{"id":"w-a2-buero-02","de":"ordentlich","zh":"ordentlich","be":"ordentlech","example":{"zh":"Din Schriibtisch isch sehr ordentlich.","be":"Di Schrybtisch isch sehr ordentlech.","de":"Dein Schreibtisch ist sehr ordentlich."}},{"id":"w-a2-buero-03","de":"der Bildschirm","zh":"de Bildschirm","be":"dr Biudschirm","example":{"zh":"Ich bruuche en Bildschirm und e Taschtatur.","be":"I bruuche ne Biudschirm u ne Taschtatur.","de":"Ich brauche einen Bildschirm und eine Tastatur."}},{"id":"w-a2-buero-04","de":"die Tastatur","zh":"d Taschtatur","be":"d Taschtatur","example":{"zh":"Ich bruuche en Bildschirm und e Taschtatur.","be":"I bruuche ne Biudschirm u ne Taschtatur.","de":"Ich brauche einen Bildschirm und eine Tastatur."}},{"id":"w-a2-buero-05","de":"der Drucker","zh":"de Drucker","be":"dr Drucker","example":{"zh":"De Drucker hät kei Papier meh.","be":"Dr Drucker het kes Papier meh.","de":"Der Drucker hat kein Papier mehr."}},{"id":"w-a2-buero-06","de":"das Papier","zh":"s Papier","be":"ds Papier","example":{"zh":"De Drucker hät kei Papier meh.","be":"Dr Drucker het kes Papier meh.","de":"Der Drucker hat kein Papier mehr."}},{"id":"w-a2-buero-07","de":"der Kugelschreiber","zh":"de Chugischriiber","be":"dr Chugischryber","example":{"zh":"De Chugischriiber liit i de Schublade.","be":"Dr Chugischryber ligt i dr Schublade.","de":"Der Kugelschreiber liegt in der Schublade."}},{"id":"w-a2-buero-08","de":"die Schublade","zh":"d Schublade","be":"d Schublade","example":{"zh":"De Chugischriiber liit i de Schublade.","be":"Dr Chugischryber ligt i dr Schublade.","de":"Der Kugelschreiber liegt in der Schublade."}},{"id":"w-a2-buero-09","de":"der Ordner","zh":"de Ordner","be":"dr Ordner","example":{"zh":"Ich legge d Kopie im Ordner ab.","be":"I lege d Kopie im Ordner ab.","de":"Ich lege die Kopie im Ordner ab."}},{"id":"w-a2-buero-10","de":"ablegen","zh":"ablegge","be":"ablege","example":{"zh":"Ich legge d Kopie im Ordner ab.","be":"I lege d Kopie im Ordner ab.","de":"Ich lege die Kopie im Ordner ab."}}]},{"id":"a2-mittag","level":"A2","topic":"In der Mittagspause","task":"Frag, wer zum Mittagessen mitkommt, und schlage einen Treffpunkt vor.","partner":{"zh":"Ässisch hüt im Büro?","be":"Issisch hütt im Büro?"},"reply":{"zh":"Näi, wär chunnt mit i d Kantine? Träffemer eus bim Lift?","be":"Nei, wär chunnt mit i d Kantine? Träffe mer üs bim Lift?"},"cards":[{"id":"w-a2-mittag-01","de":"die Mittagspause","zh":"d Mittagspause","be":"d Mittagspouse","example":{"zh":"Ich mache am halbi äis Mittagspause.","be":"I mache am haubi eis Mittagspouse.","de":"Ich mache um halb eins Mittagspause."}},{"id":"w-a2-mittag-02","de":"um halb eins","zh":"am halbi äis","be":"am haubi eis","example":{"zh":"Ich mache am halbi äis Mittagspause.","be":"I mache am haubi eis Mittagspouse.","de":"Ich mache um halb eins Mittagspause."}},{"id":"w-a2-mittag-03","de":"die Kantine","zh":"d Kantine","be":"d Kantine","example":{"zh":"D Kantine isch im Undergschoss.","be":"D Kantine isch im Ungergschoss.","de":"Die Kantine ist im Untergeschoss."}},{"id":"w-a2-mittag-04","de":"im Untergeschoss","zh":"im Undergschoss","be":"im Ungergschoss","example":{"zh":"D Kantine isch im Undergschoss.","be":"D Kantine isch im Ungergschoss.","de":"Die Kantine ist im Untergeschoss."}},{"id":"w-a2-mittag-05","de":"das Tagesmenü","zh":"s Tagesmenü","be":"ds Tagesmenü","example":{"zh":"Zum Tagesmenü gits Riis als Biilaag.","be":"Zum Tagesmenü gits Rys aus Bylag.","de":"Zum Tagesmenü gibt es Reis als Beilage."}},{"id":"w-a2-mittag-06","de":"als Beilage","zh":"als Biilaag","be":"aus Bylag","example":{"zh":"Zum Tagesmenü gits Riis als Biilaag.","be":"Zum Tagesmenü gits Rys aus Bylag.","de":"Zum Tagesmenü gibt es Reis als Beilage."}},{"id":"w-a2-mittag-07","de":"Platz am Tisch","zh":"Platz am Tisch","be":"Platz am Tisch","example":{"zh":"Häts na Platz am Tisch für eus?","be":"Hets no Platz am Tisch für üs?","de":"Gibt es noch Platz am Tisch für uns?"}},{"id":"w-a2-mittag-08","de":"für uns","zh":"für eus","be":"für üs","example":{"zh":"Häts na Platz am Tisch für eus?","be":"Hets no Platz am Tisch für üs?","de":"Gibt es noch Platz am Tisch für uns?"}},{"id":"w-a2-mittag-09","de":"das Tablett","zh":"s Tablett","be":"ds Tablett","example":{"zh":"Mir ruumed s Tablett ab.","be":"Mir rume ds Tablett ab.","de":"Wir räumen das Tablett ab."}},{"id":"w-a2-mittag-10","de":"abräumen","zh":"abruume","be":"abrume","example":{"zh":"Mir ruumed s Tablett ab.","be":"Mir rume ds Tablett ab.","de":"Wir räumen das Tablett ab."}}]},{"id":"a2-arbeitszeit","level":"A2","topic":"Früher Feierabend","task":"Bitte darum, heute früher zu gehen, und biete einen Ausgleich an.","partner":{"zh":"Wänn muesch hüt wäg?","be":"Wänn muesch hütt wäg?"},"reply":{"zh":"Dörf ich am vieri gaa? Ich chume moorn früener.","be":"Darf i am vieri gah? I chume morn früecher."},"cards":[{"id":"w-a2-arbeitszeit-01","de":"der Feierabend","zh":"de Fiirabig","be":"dr Fyraabe","example":{"zh":"Ich mache hüt früener Fiirabig.","be":"I mache hütt früecher Fyraabe.","de":"Ich mache heute früher Feierabend."}},{"id":"w-a2-arbeitszeit-02","de":"früher","zh":"früener","be":"früecher","example":{"zh":"Ich mache hüt früener Fiirabig.","be":"I mache hütt früecher Fyraabe.","de":"Ich mache heute früher Feierabend."}},{"id":"w-a2-arbeitszeit-03","de":"die Arbeitszeit","zh":"d Arbetsziit","be":"d Arbeitszyt","example":{"zh":"Ich notiere mini Arbetsziit.","be":"I notiere mini Arbeitszyt.","de":"Ich notiere meine Arbeitszeit."}},{"id":"w-a2-arbeitszeit-04","de":"notieren","zh":"notiere","be":"notiere","example":{"zh":"Ich notiere mini Arbetsziit.","be":"I notiere mini Arbeitszyt.","de":"Ich notiere meine Arbeitszeit."}},{"id":"w-a2-arbeitszeit-05","de":"die Sitzung","zh":"d Sitzig","be":"d Sitzig","example":{"zh":"Wänn isch d Sitzig verbii?","be":"Wänn isch d Sitzig verby?","de":"Wann ist die Sitzung vorbei?"}},{"id":"w-a2-arbeitszeit-06","de":"vorbei sein","zh":"verbii sii","be":"verby sy","example":{"zh":"Wänn isch d Sitzig verbii?","be":"Wänn isch d Sitzig verby?","de":"Wann ist die Sitzung vorbei?"}},{"id":"w-a2-arbeitszeit-07","de":"eine Stunde länger","zh":"e Stund länger","be":"e Stung länger","example":{"zh":"Defür bliib ich am Friitig e Stund länger.","be":"Derfür blybe i am Frytig e Stung länger.","de":"Dafür bleibe ich am Freitag eine Stunde länger."}},{"id":"w-a2-arbeitszeit-08","de":"dafür","zh":"defür","be":"derfür","example":{"zh":"Defür bliib ich am Friitig e Stund länger.","be":"Derfür blybe i am Frytig e Stung länger.","de":"Dafür bleibe ich am Freitag eine Stunde länger."}},{"id":"w-a2-arbeitszeit-09","de":"der freie Tag","zh":"de frei Tag","be":"dr frei Tag","example":{"zh":"Min frei Tag isch die Wuche am Ziischtig.","be":"Mi frei Tag isch die Wuche am Zyschtig.","de":"Mein freier Tag ist diese Woche am Dienstag."}},{"id":"w-a2-arbeitszeit-10","de":"diese Woche","zh":"die Wuche","be":"die Wuche","example":{"zh":"Min frei Tag isch die Wuche am Ziischtig.","be":"Mi frei Tag isch die Wuche am Zyschtig.","de":"Mein freier Tag ist diese Woche am Dienstag."}}]},{"id":"a2-kita","level":"A2","topic":"Ein Tag in der Kita","task":"Sag, wer dein Kind abholt und zu welcher Uhrzeit.","partner":{"zh":"Wär holt hüt de Leo ab?","be":"Wär hout hütt dr Leo ab?"},"reply":{"zh":"Sini Tante chunnt am halbi föifi.","be":"Sini Tante chunnt am haubi füfi."},"cards":[{"id":"w-a2-kita-01","de":"die Kita","zh":"d Kita","be":"d Kita","example":{"zh":"D Kita isch nööch. Ich bringe si hi.","be":"D Kita isch nöch. I bringe se häre.","de":"Die Kita ist nah. Ich bringe sie hin."}},{"id":"w-a2-kita-02","de":"hinbringen","zh":"hibringe","be":"härebringe","example":{"zh":"D Kita isch nööch. Ich bringe si hi.","be":"D Kita isch nöch. I bringe se häre.","de":"Die Kita ist nah. Ich bringe sie hin."}},{"id":"w-a2-kita-03","de":"die Betreuerin","zh":"d Betreuerin","be":"d Betröierin","example":{"zh":"Si verabschiedet sich vo de Betreuerin.","be":"Si verabschiedet sech vo dr Betröierin.","de":"Sie verabschiedet sich von der Betreuerin."}},{"id":"w-a2-kita-04","de":"sich verabschieden","zh":"sich verabschiede","be":"sech verabschiede","example":{"zh":"Si verabschiedet sich vo de Betreuerin.","be":"Si verabschiedet sech vo dr Betröierin.","de":"Sie verabschiedet sich von der Betreuerin."}},{"id":"w-a2-kita-05","de":"das Kuscheltier","zh":"s Chuscheltier","be":"ds Chuscheutier","example":{"zh":"Ohni s Chuscheltier schlaaft er nöd ii.","be":"Ohni ds Chuscheutier schlaft er nid y.","de":"Ohne das Kuscheltier schläft er nicht ein."}},{"id":"w-a2-kita-06","de":"einschlafen","zh":"iischlaafe","be":"yschlafe","example":{"zh":"Ohni s Chuscheltier schlaaft er nöd ii.","be":"Ohni ds Chuscheutier schlaft er nid y.","de":"Ohne das Kuscheltier schläft er nicht ein."}},{"id":"w-a2-kita-07","de":"der Mittagsschlaf","zh":"de Mittagsschlaaf","be":"dr Mittagsschlaf","example":{"zh":"De Mittagsschlaaf duuret öppe e Stund.","be":"Dr Mittagsschlaf duret öppe ne Stung.","de":"Der Mittagsschlaf dauert ungefähr eine Stunde."}},{"id":"w-a2-kita-08","de":"ungefähr","zh":"öppe","be":"öppe","example":{"zh":"De Mittagsschlaaf duuret öppe e Stund.","be":"Dr Mittagsschlaf duret öppe ne Stung.","de":"Der Mittagsschlaf dauert ungefähr eine Stunde."}},{"id":"w-a2-kita-09","de":"die Tante","zh":"d Tante","be":"d Tante","example":{"zh":"Sini Tante chunnt am halbi föifi.","be":"Sini Tante chunnt am haubi füfi.","de":"Seine Tante kommt um halb fünf."}},{"id":"w-a2-kita-10","de":"um halb fünf","zh":"am halbi föifi","be":"am haubi füfi","example":{"zh":"Sini Tante chunnt am halbi föifi.","be":"Sini Tante chunnt am haubi füfi.","de":"Seine Tante kommt um halb fünf."}}]},{"id":"a2-eltern","level":"A2","topic":"Eine Nachricht an die Schule","task":"Melde, dass dein Kind krank ist und heute fehlt.","partner":{"zh":"Chunnt d Lia hüt i d Schuel?","be":"Chunnt d Lia hütt i d Schueu?"},"reply":{"zh":"Näi, si hät Fieber. Ich mälde si für hüt ab.","be":"Nei, si het Fieber. I mälde se für hütt ab."},"cards":[{"id":"w-a2-eltern-01","de":"sich krankmelden","zh":"sich chrankmälde","be":"sech chrankmälde","example":{"zh":"Ich mälde mich bim Lehrer chrank.","be":"I mälde mi bim Lehrer chrank.","de":"Ich melde mich beim Lehrer krank."}},{"id":"w-a2-eltern-02","de":"beim Lehrer","zh":"bim Lehrer","be":"bim Lehrer","example":{"zh":"Ich mälde mich bim Lehrer chrank.","be":"I mälde mi bim Lehrer chrank.","de":"Ich melde mich beim Lehrer krank."}},{"id":"w-a2-eltern-03","de":"der Unterricht","zh":"de Unterricht","be":"dr Ungerricht","example":{"zh":"Si fählt wäge Fieber im Unterricht.","be":"Si fählt wäge Fieber im Ungerricht.","de":"Sie fehlt wegen Fieber im Unterricht."}},{"id":"w-a2-eltern-04","de":"wegen Fieber","zh":"wäge Fieber","be":"wäge Fieber","example":{"zh":"Si fählt wäge Fieber im Unterricht.","be":"Si fählt wäge Fieber im Ungerricht.","de":"Sie fehlt wegen Fieber im Unterricht."}},{"id":"w-a2-eltern-05","de":"die Hausaufgaben","zh":"d Huusufgabe","be":"d Huusufgabe","example":{"zh":"Chasch ire d Huusufgabe häibringe?","be":"Chasch ere d Huusufgabe heibringe?","de":"Kannst du ihr die Hausaufgaben nach Hause bringen?"}},{"id":"w-a2-eltern-06","de":"nach Hause bringen","zh":"häibringe","be":"heibringe","example":{"zh":"Chasch ire d Huusufgabe häibringe?","be":"Chasch ere d Huusufgabe heibringe?","de":"Kannst du ihr die Hausaufgaben nach Hause bringen?"}},{"id":"w-a2-eltern-07","de":"das Arbeitsblatt","zh":"s Arbetsblatt","be":"ds Arbeitsblatt","example":{"zh":"Chönd Si eus s Arbetsblatt häischicke?","be":"Chöit Dihr üs ds Arbeitsblatt heischicke?","de":"Können Sie uns das Arbeitsblatt nach Hause schicken?"}},{"id":"w-a2-eltern-08","de":"nach Hause schicken","zh":"häischicke","be":"heischicke","example":{"zh":"Chönd Si eus s Arbetsblatt häischicke?","be":"Chöit Dihr üs ds Arbeitsblatt heischicke?","de":"Können Sie uns das Arbeitsblatt nach Hause schicken?"}},{"id":"w-a2-eltern-09","de":"wieder gesund","zh":"wider gsund","be":"wider gsung","example":{"zh":"Si chunnt zrugg, wänn si wider gsund isch.","be":"Si chunnt zrügg, we si wider gsung isch.","de":"Sie kommt zurück, wenn sie wieder gesund ist."}},{"id":"w-a2-eltern-10","de":"zurückkommen","zh":"zruggcho","be":"zrüggcho","example":{"zh":"Si chunnt zrugg, wänn si wider gsund isch.","be":"Si chunnt zrügg, we si wider gsung isch.","de":"Sie kommt zurück, wenn sie wieder gesund ist."}}]},{"id":"a2-ueben","level":"A2","topic":"Zusammen lernen","task":"Schlage einen Lernort vor und frage, welche Aufgabe noch offen ist.","partner":{"zh":"Wo wämmer für d Prüefig leere?","be":"Wo wei mer für d Prüefig lehre?"},"reply":{"zh":"I de Bibliothek. Weli Uufgab hämmer na nöd gmacht?","be":"I dr Bibliothek. Weli Ufgab hei mer no nid gmacht?"},"cards":[{"id":"w-a2-ueben-01","de":"die Bibliothek","zh":"d Bibliothek","be":"d Bibliothek","example":{"zh":"Mir träffed eus i de Bibliothek.","be":"Mir träffe üs i dr Bibliothek.","de":"Wir treffen uns in der Bibliothek."}},{"id":"w-a2-ueben-02","de":"sich treffen","zh":"sich träffe","be":"sech träffe","example":{"zh":"Mir träffed eus i de Bibliothek.","be":"Mir träffe üs i dr Bibliothek.","de":"Wir treffen uns in der Bibliothek."}},{"id":"w-a2-ueben-03","de":"die Aufgabe","zh":"d Uufgab","be":"d Ufgab","example":{"zh":"Chömer die Uufgab zäme lööse?","be":"Chöi mer die Ufgab zäme löse?","de":"Können wir diese Aufgabe zusammen lösen?"}},{"id":"w-a2-ueben-04","de":"lösen","zh":"lööse","be":"löse","example":{"zh":"Chömer die Uufgab zäme lööse?","be":"Chöi mer die Ufgab zäme löse?","de":"Können wir diese Aufgabe zusammen lösen?"}},{"id":"w-a2-ueben-05","de":"das Beispiel","zh":"s Biispil","be":"ds Byspiu","example":{"zh":"Das Biispil isch hilfriich.","be":"Das Byspiu isch hiufrych.","de":"Dieses Beispiel ist hilfreich."}},{"id":"w-a2-ueben-06","de":"hilfreich","zh":"hilfriich","be":"hiufrych","example":{"zh":"Das Biispil isch hilfriich.","be":"Das Byspiu isch hiufrych.","de":"Dieses Beispiel ist hilfreich."}},{"id":"w-a2-ueben-07","de":"der Fehler","zh":"de Fähler","be":"dr Fähler","example":{"zh":"Ich verbessere mini Fähler.","be":"I verbessere mini Fähler.","de":"Ich verbessere meine Fehler."}},{"id":"w-a2-ueben-08","de":"verbessern","zh":"verbessere","be":"verbessere","example":{"zh":"Ich verbessere mini Fähler.","be":"I verbessere mini Fähler.","de":"Ich verbessere meine Fehler."}},{"id":"w-a2-ueben-09","de":"die Antwort","zh":"d Antwort","be":"d Antwort","example":{"zh":"Mir vergliiched üsi Antworte.","be":"Mir verglyche üsi Antworte.","de":"Wir vergleichen unsere Antworten."}},{"id":"w-a2-ueben-10","de":"vergleichen","zh":"vergliiche","be":"verglyche","example":{"zh":"Mir vergliiched üsi Antworte.","be":"Mir verglyche üsi Antworte.","de":"Wir vergleichen unsere Antworten."}}]},{"id":"a2-handy","level":"A2","topic":"Der Akku ist leer","task":"Frag, ob du ein Ladekabel ausleihen kannst und wo die Steckdose ist.","partner":{"zh":"Isch din Akku läär?","be":"Isch di Akku läär?"},"reply":{"zh":"Ja, chasch mer dis Ladekabel lehne? Wo isch e Steckdose?","be":"Ja, chasch mer dis Ladekabu etlehne? Wo isch e Steckdose?"},"cards":[{"id":"w-a2-handy-01","de":"der Akku","zh":"de Akku","be":"dr Akku","example":{"zh":"Ich muess min Akku uflade.","be":"I muess mi Akku uflade.","de":"Ich muss meinen Akku aufladen."}},{"id":"w-a2-handy-02","de":"aufladen","zh":"uflade","be":"uflade","example":{"zh":"Ich muess min Akku uflade.","be":"I muess mi Akku uflade.","de":"Ich muss meinen Akku aufladen."}},{"id":"w-a2-handy-03","de":"das Ladekabel","zh":"s Ladekabel","be":"ds Ladekabu","example":{"zh":"Chasch mer dis Ladekabel churz lehne?","be":"Chasch mer dis Ladekabu churz etlehne?","de":"Kannst du mir dein Ladekabel kurz leihen?"}},{"id":"w-a2-handy-04","de":"kurz leihen","zh":"churz lehne","be":"churz etlehne","example":{"zh":"Chasch mer dis Ladekabel churz lehne?","be":"Chasch mer dis Ladekabu churz etlehne?","de":"Kannst du mir dein Ladekabel kurz leihen?"}},{"id":"w-a2-handy-05","de":"die Steckdose","zh":"d Steckdose","be":"d Steckdose","example":{"zh":"Häts i de Nööchi e Steckdose?","be":"Hets i dr Nöchi e Steckdose?","de":"Hat es in der Nähe eine Steckdose?"}},{"id":"w-a2-handy-06","de":"in der Nähe","zh":"i de Nööchi","be":"i dr Nöchi","example":{"zh":"Häts i de Nööchi e Steckdose?","be":"Hets i dr Nöchi e Steckdose?","de":"Hat es in der Nähe eine Steckdose?"}},{"id":"w-a2-handy-07","de":"die Sprachnachricht","zh":"d Spraachnachricht","be":"d Sprachnachricht","example":{"zh":"Ich lose dini Spraachnachricht spööter ab.","be":"I lose dini Sprachnachricht spöter ab.","de":"Ich höre deine Sprachnachricht später ab."}},{"id":"w-a2-handy-08","de":"abhören","zh":"ablose","be":"ablose","example":{"zh":"Ich lose dini Spraachnachricht spööter ab.","be":"I lose dini Sprachnachricht spöter ab.","de":"Ich höre deine Sprachnachricht später ab."}},{"id":"w-a2-handy-09","de":"auf lautlos stellen","zh":"uf luutlos stelle","be":"uf lutlos stelle","example":{"zh":"Während em Film stell ich s Handy uf luutlos.","be":"Während em Fium steue i ds Handy uf lutlos.","de":"Während des Films stelle ich das Handy auf lautlos."}},{"id":"w-a2-handy-10","de":"während des Films","zh":"während em Film","be":"während em Fium","example":{"zh":"Während em Film stell ich s Handy uf luutlos.","be":"Während em Fium steue i ds Handy uf lutlos.","de":"Während des Films stelle ich das Handy auf lautlos."}}]},{"id":"a2-internet","level":"A2","topic":"Das WLAN im Café","task":"Frag nach dem WLAN und bitte darum, das Passwort zu wiederholen.","partner":{"zh":"Händ Si s Passwort ghört?","be":"Heit Dihr ds Passwort ghört?"},"reply":{"zh":"Näi, wie häisst s WLAN? Und s Passwort na mal, bitte.","be":"Nei, wi heisst ds WLAN? U ds Passwort no mau, bitte."},"cards":[{"id":"w-a2-internet-01","de":"das WLAN","zh":"s WLAN","be":"ds WLAN","example":{"zh":"Isch s WLAN da gratis?","be":"Isch ds WLAN hie gratis?","de":"Ist das WLAN hier kostenlos?"}},{"id":"w-a2-internet-02","de":"kostenlos","zh":"gratis","be":"gratis","example":{"zh":"Isch s WLAN da gratis?","be":"Isch ds WLAN hie gratis?","de":"Ist das WLAN hier kostenlos?"}},{"id":"w-a2-internet-03","de":"das Passwort","zh":"s Passwort","be":"ds Passwort","example":{"zh":"Wo gib ich s Passwort ii?","be":"Wo gib i ds Passwort y?","de":"Wo gebe ich das Passwort ein?"}},{"id":"w-a2-internet-04","de":"eingeben","zh":"iigää","be":"ygäh","example":{"zh":"Wo gib ich s Passwort ii?","be":"Wo gib i ds Passwort y?","de":"Wo gebe ich das Passwort ein?"}},{"id":"w-a2-internet-05","de":"der Buchstabe","zh":"de Buechstabe","be":"dr Buechstabe","example":{"zh":"Isch de erscht Buechstabe chlii gschribe?","be":"Isch dr erscht Buechstabe chly gschribe?","de":"Ist der erste Buchstabe kleingeschrieben?"}},{"id":"w-a2-internet-06","de":"kleingeschrieben","zh":"chlii gschribe","be":"chly gschribe","example":{"zh":"Isch de erscht Buechstabe chlii gschribe?","be":"Isch dr erscht Buechstabe chly gschribe?","de":"Ist der erste Buchstabe kleingeschrieben?"}},{"id":"w-a2-internet-07","de":"die Internetseite","zh":"d Internetsiite","be":"d Internetsyte","example":{"zh":"D Internetsiite ladet langsam.","be":"D Internetsyte ladet langsam.","de":"Die Internetseite lädt langsam."}},{"id":"w-a2-internet-08","de":"laden","zh":"lade","be":"lade","example":{"zh":"D Internetsiite ladet langsam.","be":"D Internetsyte ladet langsam.","de":"Die Internetseite lädt langsam."}},{"id":"w-a2-internet-09","de":"die Nachricht senden","zh":"d Nachricht abschicke","be":"d Nachricht abschicke","example":{"zh":"Jetzt chan ich ändlich d Nachricht abschicke.","be":"Itz cha ni ändlech d Nachricht abschicke.","de":"Jetzt kann ich endlich die Nachricht senden."}},{"id":"w-a2-internet-10","de":"endlich","zh":"ändlich","be":"ändlech","example":{"zh":"Jetzt chan ich ändlich d Nachricht abschicke.","be":"Itz cha ni ändlech d Nachricht abschicke.","de":"Jetzt kann ich endlich die Nachricht senden."}}]},{"id":"a2-apotheke","level":"A2","topic":"In der Apotheke","task":"Bitte um Pflaster und beschreibe die Stelle, die wehtut.","partner":{"zh":"Wo tuets wee?","be":"Wo tuets weh?"},"reply":{"zh":"A de Färse. Ich hett gärn Pflaschter für Blaatere.","be":"A dr Färse. I hätt gärn Pflaschter für Blatere."},"cards":[{"id":"w-a2-apotheke-01","de":"die Ferse","zh":"d Färse","be":"d Färse","example":{"zh":"Ich ha e Blaatere a de Färse.","be":"I ha ne Blatere a dr Färse.","de":"Ich habe eine Blase an der Ferse."}},{"id":"w-a2-apotheke-02","de":"die Blase","zh":"d Blaatere","be":"d Blatere","example":{"zh":"Ich ha e Blaatere a de Färse.","be":"I ha ne Blatere a dr Färse.","de":"Ich habe eine Blase an der Ferse."}},{"id":"w-a2-apotheke-03","de":"das Pflaster","zh":"s Pflaschter","be":"ds Pflaschter","example":{"zh":"Händ Si wasserfeschti Pflaschter?","be":"Heit Dihr wasserfeschti Pflaschter?","de":"Haben Sie wasserfeste Pflaster?"}},{"id":"w-a2-apotheke-04","de":"wasserfest","zh":"wasserfescht","be":"wasserfescht","example":{"zh":"Händ Si wasserfeschti Pflaschter?","be":"Heit Dihr wasserfeschti Pflaschter?","de":"Haben Sie wasserfeste Pflaster?"}},{"id":"w-a2-apotheke-05","de":"die Salbe","zh":"d Salbe","be":"d Saube","example":{"zh":"Gits die Salbe au i de chliine Tube?","be":"Gits die Saube ou i dr chlyne Tube?","de":"Gibt es die Salbe auch in der kleinen Tube?"}},{"id":"w-a2-apotheke-06","de":"die Tube","zh":"d Tube","be":"d Tube","example":{"zh":"Gits die Salbe au i de chliine Tube?","be":"Gits die Saube ou i dr chlyne Tube?","de":"Gibt es die Salbe auch in der kleinen Tube?"}},{"id":"w-a2-apotheke-07","de":"die Tablette","zh":"d Tablette","be":"d Tablette","example":{"zh":"Die Tablette chan ich nöd schlucke.","be":"Die Tablette cha ni nid schlucke.","de":"Diese Tablette kann ich nicht schlucken."}},{"id":"w-a2-apotheke-08","de":"schlucken","zh":"schlucke","be":"schlucke","example":{"zh":"Die Tablette chan ich nöd schlucke.","be":"Die Tablette cha ni nid schlucke.","de":"Diese Tablette kann ich nicht schlucken."}},{"id":"w-a2-apotheke-09","de":"das Medikament","zh":"s Medikamänt","be":"ds Medikamänt","example":{"zh":"Händ Si das Medikamänt am Lager?","be":"Heit Dihr das Medikamänt am Lager?","de":"Haben Sie das Medikament vorrätig?"}},{"id":"w-a2-apotheke-10","de":"vorrätig","zh":"am Lager","be":"am Lager","example":{"zh":"Händ Si das Medikamänt am Lager?","be":"Heit Dihr das Medikamänt am Lager?","de":"Haben Sie das Medikament vorrätig?"}}]},{"id":"a2-coiffeur","level":"A2","topic":"Beim Coiffeur","task":"Erkläre, wie kurz du die Haare an den Seiten und oben möchtest.","partner":{"zh":"Wie churz söll ich s schniide?","be":"Wi churz söu i s schnyde?"},"reply":{"zh":"A de Siite churz, obe nume d Spitze, bitte.","be":"A de Syte churz, obe nume d Spitze, bitte."},"cards":[{"id":"w-a2-coiffeur-01","de":"der Coiffeur","zh":"de Coiffeur","be":"dr Coiffeur","example":{"zh":"Ich mache en Termin bim Coiffeur ab.","be":"I mache e Termin bim Coiffeur ab.","de":"Ich mache einen Termin beim Coiffeur ab."}},{"id":"w-a2-coiffeur-02","de":"einen Termin abmachen","zh":"en Termin abmache","be":"e Termin abmache","example":{"zh":"Ich mache en Termin bim Coiffeur ab.","be":"I mache e Termin bim Coiffeur ab.","de":"Ich mache einen Termin beim Coiffeur ab."}},{"id":"w-a2-coiffeur-03","de":"der Haarschnitt","zh":"de Haarschnitt","be":"dr Haarschnitt","example":{"zh":"De gliich Haarschnitt wie s letscht Mal, bitte.","be":"Dr glych Haarschnitt wi ds letschte Mau, bitte.","de":"Der gleiche Haarschnitt wie letztes Mal, bitte."}},{"id":"w-a2-coiffeur-04","de":"wie letztes Mal","zh":"wie s letscht Mal","be":"wi ds letschte Mau","example":{"zh":"De gliich Haarschnitt wie s letscht Mal, bitte.","be":"Dr glych Haarschnitt wi ds letschte Mau, bitte.","de":"Der gleiche Haarschnitt wie letztes Mal, bitte."}},{"id":"w-a2-coiffeur-05","de":"an den Seiten","zh":"a de Siite","be":"a de Syte","example":{"zh":"A de Siite gärn chürzer.","be":"A de Syte gärn chürzer.","de":"An den Seiten gern kürzer."}},{"id":"w-a2-coiffeur-06","de":"kürzer","zh":"chürzer","be":"chürzer","example":{"zh":"A de Siite gärn chürzer.","be":"A de Syte gärn chürzer.","de":"An den Seiten gern kürzer."}},{"id":"w-a2-coiffeur-07","de":"nur die Spitzen","zh":"nume d Spitze","be":"nume d Spitze","example":{"zh":"Obe am Chopf schniid ich nume d Spitze.","be":"Obe am Chopf schnyde i nume d Spitze.","de":"Oben am Kopf schneide ich nur die Spitzen."}},{"id":"w-a2-coiffeur-08","de":"oben am Kopf","zh":"obe am Chopf","be":"obe am Chopf","example":{"zh":"Obe am Chopf schniid ich nume d Spitze.","be":"Obe am Chopf schnyde i nume d Spitze.","de":"Oben am Kopf schneide ich nur die Spitzen."}},{"id":"w-a2-coiffeur-09","de":"föhnen","zh":"föhne","be":"föhne","example":{"zh":"Söll ich Ine d Haar glatt föhne?","be":"Söu i Öich d Haar glatt föhne?","de":"Soll ich Ihnen die Haare glatt föhnen?"}},{"id":"w-a2-coiffeur-10","de":"glatt","zh":"glatt","be":"glatt","example":{"zh":"Söll ich Ine d Haar glatt föhne?","be":"Söu i Öich d Haar glatt föhne?","de":"Soll ich Ihnen die Haare glatt föhnen?"}}]},{"id":"a2-training","level":"A2","topic":"Zum ersten Training","task":"Frag, ob du einmal mittrainieren darfst und was du brauchst.","partner":{"zh":"Wotsch bi eus im Verein mitmache?","be":"Wosch bi üs im Verein mitmache?"},"reply":{"zh":"Ja, dörf ich mal mittrainiere? Was bruuche ich defür?","be":"Ja, darf i mau mittrainiere? Was bruuche i derfür?"},"cards":[{"id":"w-a2-training-01","de":"der Verein","zh":"de Verein","be":"dr Verein","example":{"zh":"Ich möcht bi eu im Verein mittrainiere.","be":"I möcht bi öich im Verein mittrainiere.","de":"Ich möchte bei euch im Verein mittrainieren."}},{"id":"w-a2-training-02","de":"mittrainieren","zh":"mittrainiere","be":"mittrainiere","example":{"zh":"Ich möcht bi eu im Verein mittrainiere.","be":"I möcht bi öich im Verein mittrainiere.","de":"Ich möchte bei euch im Verein mittrainieren."}},{"id":"w-a2-training-03","de":"das Probetraining","zh":"s Probetraining","be":"ds Probetraining","example":{"zh":"Dörf ich bim Probetraining verbiiluege?","be":"Darf i bim Probetraining verbyluege?","de":"Darf ich beim Probetraining vorbeischauen?"}},{"id":"w-a2-training-04","de":"vorbeischauen","zh":"verbiiluege","be":"verbyluege","example":{"zh":"Dörf ich bim Probetraining verbiiluege?","be":"Darf i bim Probetraining verbyluege?","de":"Darf ich beim Probetraining vorbeischauen?"}},{"id":"w-a2-training-05","de":"die Turnhalle","zh":"d Turnhalle","be":"d Turnhaue","example":{"zh":"Wo isch de Iigang zur Turnhalle?","be":"Wo isch dr Ygang zur Turnhaue?","de":"Wo ist der Eingang zur Turnhalle?"}},{"id":"w-a2-training-06","de":"der Eingang","zh":"de Iigang","be":"dr Ygang","example":{"zh":"Wo isch de Iigang zur Turnhalle?","be":"Wo isch dr Ygang zur Turnhaue?","de":"Wo ist der Eingang zur Turnhalle?"}},{"id":"w-a2-training-07","de":"die Turnschuhe","zh":"d Turnschueh","be":"d Turnschueh","example":{"zh":"D Turnschueh sind i de Garderobe.","be":"D Turnschueh si i dr Garderobe.","de":"Die Turnschuhe sind in der Garderobe."}},{"id":"w-a2-training-08","de":"die Garderobe","zh":"d Garderobe","be":"d Garderobe","example":{"zh":"D Turnschueh sind i de Garderobe.","be":"D Turnschueh si i dr Garderobe.","de":"Die Turnschuhe sind in der Garderobe."}},{"id":"w-a2-training-09","de":"die Trainerin","zh":"d Trainerin","be":"d Trainerin","example":{"zh":"Mir wärmed eus mit de Trainerin uf.","be":"Mir wärme üs mit dr Trainerin uf.","de":"Wir wärmen uns mit der Trainerin auf."}},{"id":"w-a2-training-10","de":"sich aufwärmen","zh":"sich ufwärme","be":"sech ufwärme","example":{"zh":"Mir wärmed eus mit de Trainerin uf.","be":"Mir wärme üs mit dr Trainerin uf.","de":"Wir wärmen uns mit der Trainerin auf."}}]},{"id":"a2-kino","level":"A2","topic":"Heute ins Kino?","task":"Vereinbare einen Kinobesuch mit Uhrzeit und Treffpunkt.","partner":{"zh":"Weli Vorstellig wotsch go luege?","be":"Weli Vorsteuig wosch ga luege?"},"reply":{"zh":"Die am achti. Träffemer eus am halbi achti vor em Kino?","be":"Die am achti. Träffe mer üs am haubi achti vor em Kino?"},"cards":[{"id":"w-a2-kino-01","de":"das Kino","zh":"s Kino","be":"ds Kino","example":{"zh":"S Kino isch i de Innestadt.","be":"Ds Kino isch i dr Innestadt.","de":"Das Kino ist in der Innenstadt."}},{"id":"w-a2-kino-02","de":"in der Innenstadt","zh":"i de Innestadt","be":"i dr Innestadt","example":{"zh":"S Kino isch i de Innestadt.","be":"Ds Kino isch i dr Innestadt.","de":"Das Kino ist in der Innenstadt."}},{"id":"w-a2-kino-03","de":"der Film","zh":"de Film","be":"dr Fium","example":{"zh":"De Film isch bis zum Schluss spannend.","be":"Dr Fium isch bis zum Schluss spannend.","de":"Der Film ist bis zum Schluss spannend."}},{"id":"w-a2-kino-04","de":"spannend","zh":"spannend","be":"spannend","example":{"zh":"De Film isch bis zum Schluss spannend.","be":"Dr Fium isch bis zum Schluss spannend.","de":"Der Film ist bis zum Schluss spannend."}},{"id":"w-a2-kino-05","de":"die Vorstellung","zh":"d Vorstellig","be":"d Vorsteuig","example":{"zh":"D Vorstellig am achti isch uusverchauft.","be":"D Vorsteuig am achti isch usverchouft.","de":"Die Vorstellung um acht ist ausverkauft."}},{"id":"w-a2-kino-06","de":"ausverkauft","zh":"uusverchauft","be":"usverchouft","example":{"zh":"D Vorstellig am achti isch uusverchauft.","be":"D Vorsteuig am achti isch usverchouft.","de":"Die Vorstellung um acht ist ausverkauft."}},{"id":"w-a2-kino-07","de":"die Untertitel","zh":"d Undertitel","be":"d Ungertitu","example":{"zh":"D Undertitel sind uf Französisch.","be":"D Ungertitu si uf Französisch.","de":"Die Untertitel sind auf Französisch."}},{"id":"w-a2-kino-08","de":"auf Französisch","zh":"uf Französisch","be":"uf Französisch","example":{"zh":"D Undertitel sind uf Französisch.","be":"D Ungertitu si uf Französisch.","de":"Die Untertitel sind auf Französisch."}},{"id":"w-a2-kino-09","de":"die Reihe","zh":"d Reihe","be":"d Reihe","example":{"zh":"Föifti Reihe, i de Mitti, bitte.","be":"Füfti Reihe, i dr Mitti, bitte.","de":"Fünfte Reihe, in der Mitte, bitte."}},{"id":"w-a2-kino-10","de":"in der Mitte","zh":"i de Mitti","be":"i dr Mitti","example":{"zh":"Föifti Reihe, i de Mitti, bitte.","be":"Füfti Reihe, i dr Mitti, bitte.","de":"Fünfte Reihe, in der Mitte, bitte."}}]},{"id":"a2-abmachen","level":"A2","topic":"Ein Treffen planen","task":"Schlage einen Treffpunkt vor und frage, ob die Uhrzeit passt.","partner":{"zh":"Wo und wänn gsehmer eus?","be":"Wo u wänn gseh mer üs?"},"reply":{"zh":"Bi de Chile am halbi sächsi. Passt der das?","be":"Bi dr Chiuche am haubi sächsi. Passt der das?"},"cards":[{"id":"w-a2-abmachen-01","de":"etwas abmachen","zh":"öppis abmache","be":"öppis abmache","example":{"zh":"Wämmer öppis für moorn abmache?","be":"Wei mer öppis für morn abmache?","de":"Wollen wir etwas für morgen abmachen?"}},{"id":"w-a2-abmachen-02","de":"für morgen","zh":"für moorn","be":"für morn","example":{"zh":"Wämmer öppis für moorn abmache?","be":"Wei mer öppis für morn abmache?","de":"Wollen wir etwas für morgen abmachen?"}},{"id":"w-a2-abmachen-03","de":"der Treffpunkt","zh":"de Träffpunkt","be":"dr Träffpunkt","example":{"zh":"De Träffpunkt isch bim Brunne.","be":"Dr Träffpunkt isch bim Brunne.","de":"Der Treffpunkt ist beim Brunnen."}},{"id":"w-a2-abmachen-04","de":"beim Brunnen","zh":"bim Brunne","be":"bim Brunne","example":{"zh":"De Träffpunkt isch bim Brunne.","be":"Dr Träffpunkt isch bim Brunne.","de":"Der Treffpunkt ist beim Brunnen."}},{"id":"w-a2-abmachen-05","de":"der Vorschlag","zh":"de Vorschlag","be":"dr Vorschlag","example":{"zh":"Din Vorschlag tönt guet.","be":"Di Vorschlag tönt guet.","de":"Dein Vorschlag klingt gut."}},{"id":"w-a2-abmachen-06","de":"gut klingen","zh":"guet töne","be":"guet töne","example":{"zh":"Din Vorschlag tönt guet.","be":"Di Vorschlag tönt guet.","de":"Dein Vorschlag klingt gut."}},{"id":"w-a2-abmachen-07","de":"Lust haben","zh":"Luscht haa","be":"Luscht ha","example":{"zh":"Häsch Luscht, öppis go trinke?","be":"Hesch Luscht, öppis ga trinke?","de":"Hast du Lust, etwas trinken zu gehen?"}},{"id":"w-a2-abmachen-08","de":"etwas trinken gehen","zh":"öppis go trinke","be":"öppis ga trinke","example":{"zh":"Häsch Luscht, öppis go trinke?","be":"Hesch Luscht, öppis ga trinke?","de":"Hast du Lust, etwas trinken zu gehen?"}},{"id":"w-a2-abmachen-09","de":"sich verabreden","zh":"sich verabrede","be":"sech verabrede","example":{"zh":"Mir händ eus uf halbi sächsi verabredt.","be":"Mir hei üs uf haubi sächsi verabredet.","de":"Wir haben uns für halb sechs verabredet."}},{"id":"w-a2-abmachen-10","de":"für halb sechs","zh":"uf halbi sächsi","be":"uf haubi sächsi","example":{"zh":"Mir händ eus uf halbi sächsi verabredt.","be":"Mir hei üs uf haubi sächsi verabredet.","de":"Wir haben uns für halb sechs verabredet."}}]},{"id":"a2-absage","level":"A2","topic":"Kurzfristig absagen","task":"Sag ein Treffen ab, nenne den Grund und schlage einen neuen Tag vor.","partner":{"zh":"Gömmer hüt na go ässe?","be":"Gö mer hütt no ga ässe?"},"reply":{"zh":"Hüt nöd, ich muess länger schaffe. Gaats am Mäntig?","be":"Hütt nid, i muess länger schaffe. Geits am Mäntig?"},"cards":[{"id":"w-a2-absage-01","de":"absagen","zh":"absäge","be":"absäge","example":{"zh":"Ich muess für hüt absäge.","be":"I muess für hütt absäge.","de":"Ich muss für heute absagen."}},{"id":"w-a2-absage-02","de":"für heute","zh":"für hüt","be":"für hütt","example":{"zh":"Ich muess für hüt absäge.","be":"I muess für hütt absäge.","de":"Ich muss für heute absagen."}},{"id":"w-a2-absage-03","de":"dazwischenkommen","zh":"dezwüschecho","be":"derzwüschecho","example":{"zh":"Es isch i letschter Minute öppis dezwüschecho.","be":"Es isch i letschter Minute öppis derzwüschecho.","de":"Es ist in letzter Minute etwas dazwischengekommen."}},{"id":"w-a2-absage-04","de":"in letzter Minute","zh":"i letschter Minute","be":"i letschter Minute","example":{"zh":"Es isch i letschter Minute öppis dezwüschecho.","be":"Es isch i letschter Minute öppis derzwüschecho.","de":"Es ist in letzter Minute etwas dazwischengekommen."}},{"id":"w-a2-absage-05","de":"Schade!","zh":"Schad!","be":"Schad!","example":{"zh":"Schad! Dänn es anders Mal.","be":"Schad! De es angers Mau.","de":"Schade! Dann ein andermal."}},{"id":"w-a2-absage-06","de":"ein andermal","zh":"es anders Mal","be":"es angers Mau","example":{"zh":"Schad! Dänn es anders Mal.","be":"Schad! De es angers Mau.","de":"Schade! Dann ein andermal."}},{"id":"w-a2-absage-07","de":"stattdessen","zh":"stattdässe","be":"stattdässe","example":{"zh":"Gaats stattdässe am Friitigabig?","be":"Geits stattdässe am Frytigaabe?","de":"Geht es stattdessen am Freitagabend?"}},{"id":"w-a2-absage-08","de":"am Freitagabend","zh":"am Friitigabig","be":"am Frytigaabe","example":{"zh":"Gaats stattdässe am Friitigabig?","be":"Geits stattdässe am Frytigaabe?","de":"Geht es stattdessen am Freitagabend?"}},{"id":"w-a2-absage-09","de":"sich entschuldigen","zh":"sich entschuldige","be":"sech entschuldige","example":{"zh":"Ich möcht mich für d Absaag entschuldige.","be":"I möcht mi für d Absag entschuldige.","de":"Ich möchte mich für die Absage entschuldigen."}},{"id":"w-a2-absage-10","de":"für die Absage","zh":"für d Absaag","be":"für d Absag","example":{"zh":"Ich möcht mich für d Absaag entschuldige.","be":"I möcht mi für d Absag entschuldige.","de":"Ich möchte mich für die Absage entschuldigen."}}]},{"id":"a2-missverstaendnis","level":"A2","topic":"Etwas falsch verstanden","task":"Frag nach der genauen Uhrzeit und sag, was du verstanden hast.","partner":{"zh":"Ich warte scho sit halbi achti.","be":"I warte scho sit haubi achti."},"reply":{"zh":"Häsch halbi achti gsäit? Ich ha achti verstande.","be":"Hesch haubi achti gseit? I ha achti verstande."},"cards":[{"id":"w-a2-missverstaendnis-01","de":"falsch verstehen","zh":"falsch verstaa","be":"fausch verstah","example":{"zh":"Ich ha dich wahrschinli falsch verstande.","be":"I ha di wahrschinlech fausch verstande.","de":"Ich habe dich wahrscheinlich falsch verstanden."}},{"id":"w-a2-missverstaendnis-02","de":"wahrscheinlich","zh":"wahrschinli","be":"wahrschinlech","example":{"zh":"Ich ha dich wahrschinli falsch verstande.","be":"I ha di wahrschinlech fausch verstande.","de":"Ich habe dich wahrscheinlich falsch verstanden."}},{"id":"w-a2-missverstaendnis-03","de":"meinen","zh":"mäine","be":"meine","example":{"zh":"Wie mäinsch das genau?","be":"Wi meinsch das genau?","de":"Wie meinst du das genau?"}},{"id":"w-a2-missverstaendnis-04","de":"genau","zh":"genau","be":"genau","example":{"zh":"Wie mäinsch das genau?","be":"Wi meinsch das genau?","de":"Wie meinst du das genau?"}},{"id":"w-a2-missverstaendnis-05","de":"sagen","zh":"säge","be":"säge","example":{"zh":"Chasch das na mal düütlich säge?","be":"Chasch das no mau dütlech säge?","de":"Kannst du das noch einmal deutlich sagen?"}},{"id":"w-a2-missverstaendnis-06","de":"deutlich","zh":"düütlich","be":"dütlech","example":{"zh":"Chasch das na mal düütlich säge?","be":"Chasch das no mau dütlech säge?","de":"Kannst du das noch einmal deutlich sagen?"}},{"id":"w-a2-missverstaendnis-07","de":"nachfragen","zh":"naafröge","be":"nachefrage","example":{"zh":"Ich fröge sicherheitshalber na mal naa.","be":"I frage sicherheitshauber no mau nache.","de":"Ich frage zur Sicherheit noch einmal nach."}},{"id":"w-a2-missverstaendnis-08","de":"zur Sicherheit noch einmal","zh":"sicherheitshalber na mal","be":"sicherheitshauber no mau","example":{"zh":"Ich fröge sicherheitshalber na mal naa.","be":"I frage sicherheitshauber no mau nache.","de":"Ich frage zur Sicherheit noch einmal nach."}},{"id":"w-a2-missverstaendnis-09","de":"stimmen","zh":"stimme","be":"stimme","example":{"zh":"Stimmt das mit de Ziit? Ja, so isch es.","be":"Stimmt das mit dr Zyt? Ja, so isch es.","de":"Stimmt das mit der Zeit? Ja, so ist es."}},{"id":"w-a2-missverstaendnis-10","de":"so ist es","zh":"so isch es","be":"so isch es","example":{"zh":"Stimmt das mit de Ziit? Ja, so isch es.","be":"Stimmt das mit dr Zyt? Ja, so isch es.","de":"Stimmt das mit der Zeit? Ja, so ist es."}}]},{"id":"a2-gestern","level":"A2","topic":"Vom Wochenende erzählen","task":"Erzähl, was du gestern gemacht hast und wie es dir gefallen hat.","partner":{"zh":"Wie isch dis Wuchenänd gsi?","be":"Wi isch dis Wuchenänd gsi?"},"reply":{"zh":"Ich bi geschter am See gsi. Es hät mer super gfalle.","be":"I bi geschter am See gsi. Es het mer super gfaue."},"cards":[{"id":"w-a2-gestern-01","de":"ausschlafen","zh":"uusschlaafe","be":"usschlafe","example":{"zh":"Ich ha ändlich wider uusgschlaafe.","be":"I ha ändlech wider usgschlafe.","de":"Ich habe endlich wieder ausgeschlafen."}},{"id":"w-a2-gestern-02","de":"endlich wieder","zh":"ändlich wider","be":"ändlech wider","example":{"zh":"Ich ha ändlich wider uusgschlaafe.","be":"I ha ändlech wider usgschlafe.","de":"Ich habe endlich wieder ausgeschlafen."}},{"id":"w-a2-gestern-03","de":"danach","zh":"dänn","be":"de","example":{"zh":"Dänn hämmer zäme zmörgelet.","be":"De hei mer zäme zmörgelet.","de":"Danach haben wir zusammen gefrühstückt."}},{"id":"w-a2-gestern-04","de":"frühstücken","zh":"zmörgele","be":"zmörgele","example":{"zh":"Dänn hämmer zäme zmörgelet.","be":"De hei mer zäme zmörgelet.","de":"Danach haben wir zusammen gefrühstückt."}},{"id":"w-a2-gestern-05","de":"Freunde besuchen","zh":"Fründe bsueche","be":"Fründe bsueche","example":{"zh":"Vor em Zmittag hämmer Fründe bsuecht.","be":"Vor em Zmittag hei mer Fründe bsuecht.","de":"Vor dem Mittagessen haben wir Freunde besucht."}},{"id":"w-a2-gestern-06","de":"vor dem Mittagessen","zh":"vor em Zmittag","be":"vor em Zmittag","example":{"zh":"Vor em Zmittag hämmer Fründe bsuecht.","be":"Vor em Zmittag hei mer Fründe bsuecht.","de":"Vor dem Mittagessen haben wir Freunde besucht."}},{"id":"w-a2-gestern-07","de":"unterwegs sein","zh":"underwägs sii","be":"ungerwägs sy","example":{"zh":"Mir sind bis spaat underwägs gsi.","be":"Mir si bis spät ungerwägs gsi.","de":"Wir waren bis spät unterwegs."}},{"id":"w-a2-gestern-08","de":"bis spät","zh":"bis spaat","be":"bis spät","example":{"zh":"Mir sind bis spaat underwägs gsi.","be":"Mir si bis spät ungerwägs gsi.","de":"Wir waren bis spät unterwegs."}},{"id":"w-a2-gestern-09","de":"gefallen","zh":"gfalle","be":"gfaue","example":{"zh":"Was hät der am beschte gfalle?","be":"Was het der am beschte gfaue?","de":"Was hat dir am besten gefallen?"}},{"id":"w-a2-gestern-10","de":"am besten","zh":"am beschte","be":"am beschte","example":{"zh":"Was hät der am beschte gfalle?","be":"Was het der am beschte gfaue?","de":"Was hat dir am besten gefallen?"}}]},{"id":"a2-maerkli","level":"A2","topic":"Kärtchen und Märkli","task":"Antworte der Kassiererin: Kärtchen ja, Märkli nein.","partner":{"zh":"Grüezi. Händ Si es Chärtli? Und sammled Si Märkli?"},"reply":{"zh":"S Chärtli han ich da. Märkli bruuch ich käni, merci."},"cards":[{"id":"w-a2-maerkli-01","de":"die Kundenkarte","zh":"s Chärtli","example":{"zh":"Ich ha s Chärtli im Portmonnee.","de":"Ich habe die Kundenkarte im Portemonnaie."}},{"id":"w-a2-maerkli-02","de":"im Portemonnaie","zh":"im Portmonnee","example":{"zh":"Ich ha s Chärtli im Portmonnee.","de":"Ich habe die Kundenkarte im Portemonnaie."}},{"id":"w-a2-maerkli-03","de":"die Rabattmarken","zh":"d Märkli","example":{"zh":"Ich sammle d Märkli für e Pfanne.","de":"Ich sammle die Rabattmarken für eine Pfanne."}},{"id":"w-a2-maerkli-04","de":"für eine Pfanne","zh":"für e Pfanne","example":{"zh":"Ich sammle d Märkli für e Pfanne.","de":"Ich sammle die Rabattmarken für eine Pfanne."}},{"id":"w-a2-maerkli-05","de":"der Zettel","zh":"de Zättel","example":{"zh":"De Zättel bruuch ich nöd, merci.","de":"Den Zettel brauche ich nicht, danke."}},{"id":"w-a2-maerkli-06","de":"brauche ich nicht","zh":"bruuch ich nöd","example":{"zh":"De Zättel bruuch ich nöd, merci.","de":"Den Zettel brauche ich nicht, danke."}},{"id":"w-a2-maerkli-07","de":"nur ein Brot","zh":"nume es Brot","example":{"zh":"Ich ha nume es Brot. Chönd Si mich vürelaa?","de":"Ich habe nur ein Brot. Können Sie mich vorlassen?"}},{"id":"w-a2-maerkli-08","de":"vorlassen","zh":"vürelaa","example":{"zh":"Ich ha nume es Brot. Chönd Si mich vürelaa?","de":"Ich habe nur ein Brot. Können Sie mich vorlassen?"}},{"id":"w-a2-maerkli-09","de":"einen schönen Abend","zh":"en schöne Abig","example":{"zh":"En schöne Abig! Danke, gliichfalls.","de":"Einen schönen Abend! Danke, gleichfalls."}},{"id":"w-a2-maerkli-10","de":"gleichfalls","zh":"gliichfalls","example":{"zh":"En schöne Abig! Danke, gliichfalls.","de":"Einen schönen Abend! Danke, gleichfalls."}}]},{"id":"a2-stiegenhaus","level":"A2","topic":"Im Treppenhaus","task":"Grüss zurück und biete deine Hilfe an.","partner":{"zh":"Grüezi! Uff, die Täsche sind schwär."},"reply":{"zh":"Grüezi, Frau Keller! Warted Si, ich nimm äini."},"cards":[{"id":"w-a2-stiegenhaus-01","de":"grüssen","zh":"grüeze","example":{"zh":"Er wott im Stägehuus nie grüeze.","de":"Er will im Treppenhaus nie grüssen."}},{"id":"w-a2-stiegenhaus-02","de":"im Treppenhaus","zh":"im Stägehuus","example":{"zh":"Er wott im Stägehuus nie grüeze.","de":"Er will im Treppenhaus nie grüssen."}},{"id":"w-a2-stiegenhaus-03","de":"meine Pakete","zh":"mini Päckli","example":{"zh":"Chönd Si hüt mini Päckli aanäh?","de":"Können Sie heute meine Pakete annehmen?"}},{"id":"w-a2-stiegenhaus-04","de":"annehmen","zh":"aanäh","example":{"zh":"Chönd Si hüt mini Päckli aanäh?","de":"Können Sie heute meine Pakete annehmen?"}},{"id":"w-a2-stiegenhaus-05","de":"die Pflanzen giessen","zh":"d Pflanze güüsse","example":{"zh":"Söll ich während de Ferie d Pflanze güüsse?","de":"Soll ich während der Ferien die Pflanzen giessen?"}},{"id":"w-a2-stiegenhaus-06","de":"während der Ferien","zh":"während de Ferie","example":{"zh":"Söll ich während de Ferie d Pflanze güüsse?","de":"Soll ich während der Ferien die Pflanzen giessen?"}},{"id":"w-a2-stiegenhaus-07","de":"ein Ei","zh":"es Ei","example":{"zh":"Händ Si mir es Ei zum Bache?","de":"Haben Sie mir ein Ei zum Backen?"}},{"id":"w-a2-stiegenhaus-08","de":"zum Backen","zh":"zum Bache","example":{"zh":"Händ Si mir es Ei zum Bache?","de":"Haben Sie mir ein Ei zum Backen?"}},{"id":"w-a2-stiegenhaus-09","de":"im zweiten Stock","zh":"im zwäite Stock","example":{"zh":"Mir wohned im zwäite Stock, grad über Ine.","de":"Wir wohnen im zweiten Stock, gleich über Ihnen."}},{"id":"w-a2-stiegenhaus-10","de":"gleich über Ihnen","zh":"grad über Ine","example":{"zh":"Mir wohned im zwäite Stock, grad über Ine.","de":"Wir wohnen im zweiten Stock, gleich über Ihnen."}}]},{"id":"a2-paeckli","level":"A2","topic":"Ein Päckli abholen","task":"Sag, warum du da bist, und zeig, was du dabeihast.","partner":{"zh":"Grüezi. Wämmer es Päckli abhole?"},"reply":{"zh":"Ja, gärn. Da isch de Zättel, und da min Uuswiis."},"cards":[{"id":"w-a2-paeckli-01","de":"der Briefträger","zh":"de Pöschtler","example":{"zh":"De Pöschtler hät glüütet, aber niemert isch da gsi.","de":"Der Briefträger hat geklingelt, aber niemand war da."}},{"id":"w-a2-paeckli-02","de":"hat geklingelt","zh":"hät glüütet","example":{"zh":"De Pöschtler hät glüütet, aber niemert isch da gsi.","de":"Der Briefträger hat geklingelt, aber niemand war da."}},{"id":"w-a2-paeckli-03","de":"auf dem Zettel","zh":"uf em Zättel","example":{"zh":"Uf em Zättel staat: hüt ab de füfne.","de":"Auf dem Zettel steht: heute ab fünf Uhr."}},{"id":"w-a2-paeckli-04","de":"ab fünf Uhr","zh":"ab de füfne","example":{"zh":"Uf em Zättel staat: hüt ab de füfne.","de":"Auf dem Zettel steht: heute ab fünf Uhr."}},{"id":"w-a2-paeckli-05","de":"für meine Frau","zh":"für mini Frau","example":{"zh":"Für mini Frau gaat’s nume mit ere Vollmacht.","de":"Für meine Frau geht es nur mit einer Vollmacht."}},{"id":"w-a2-paeckli-06","de":"mit einer Vollmacht","zh":"mit ere Vollmacht","example":{"zh":"Für mini Frau gaat’s nume mit ere Vollmacht.","de":"Für meine Frau geht es nur mit einer Vollmacht."}},{"id":"w-a2-paeckli-07","de":"zu schwer","zh":"z schwär","example":{"zh":"S Päckli isch z schwär. Ich hole s Wägeli.","de":"Das Päckchen ist zu schwer. Ich hole das Wägelchen."}},{"id":"w-a2-paeckli-08","de":"das Wägelchen","zh":"s Wägeli","example":{"zh":"S Päckli isch z schwär. Ich hole s Wägeli.","de":"Das Päckchen ist zu schwer. Ich hole das Wägelchen."}},{"id":"w-a2-paeckli-09","de":"passen nicht","zh":"passed nöd","example":{"zh":"D Schueh passed nöd. Ich muess si zruggschicke.","de":"Die Schuhe passen nicht. Ich muss sie zurückschicken."}},{"id":"w-a2-paeckli-10","de":"zurückschicken","zh":"zruggschicke","example":{"zh":"D Schueh passed nöd. Ich muess si zruggschicke.","de":"Die Schuhe passen nicht. Ich muss sie zurückschicken."}}]},{"id":"a2-rutschbahn","level":"A2","topic":"Mit Kindern ins Schwimmbad","task":"Sag, was ihr schon eingepackt habt und was noch fehlt.","partner":{"zh":"Hämmer alles für i d Badi?"},"reply":{"zh":"D Badhose und s Tüechli ja. Aber d Sunnecrème fählt na."},"cards":[{"id":"w-a2-rutschbahn-01","de":"das Badekleid","zh":"s Badchläid","example":{"zh":"S Badchläid isch na nass vo geschter.","de":"Das Badekleid ist noch nass von gestern."}},{"id":"w-a2-rutschbahn-02","de":"noch nass","zh":"na nass","example":{"zh":"S Badchläid isch na nass vo geschter.","de":"Das Badekleid ist noch nass von gestern."}},{"id":"w-a2-rutschbahn-03","de":"eincremen","zh":"iicreme","example":{"zh":"D Sunne brännt. Ich muess dich iicreme.","de":"Die Sonne brennt. Ich muss dich eincremen."}},{"id":"w-a2-rutschbahn-04","de":"die Sonne brennt","zh":"d Sunne brännt","example":{"zh":"D Sunne brännt. Ich muess dich iicreme.","de":"Die Sonne brennt. Ich muss dich eincremen."}},{"id":"w-a2-rutschbahn-05","de":"ins tiefe Wasser","zh":"is tüüfe Wasser","example":{"zh":"Is tüüfe Wasser gaasch nume mit mir.","de":"Ins tiefe Wasser gehst du nur mit mir."}},{"id":"w-a2-rutschbahn-06","de":"nur mit mir","zh":"nume mit mir","example":{"zh":"Is tüüfe Wasser gaasch nume mit mir.","de":"Ins tiefe Wasser gehst du nur mit mir."}},{"id":"w-a2-rutschbahn-07","de":"noch einmal rutschen","zh":"na äimal rutsche","example":{"zh":"Dörf ich vor em Ässe na äimal rutsche?","de":"Darf ich vor dem Essen noch einmal rutschen?"}},{"id":"w-a2-rutschbahn-08","de":"vor dem Essen","zh":"vor em Ässe","example":{"zh":"Dörf ich vor em Ässe na äimal rutsche?","de":"Darf ich vor dem Essen noch einmal rutschen?"}},{"id":"w-a2-rutschbahn-09","de":"eine Portion Pommes","zh":"e Portion Pommfritt","example":{"zh":"E Portion Pommfritt teiled mer.","de":"Eine Portion Pommes teilen wir."}},{"id":"w-a2-rutschbahn-10","de":"teilen wir","zh":"teiled mer","example":{"zh":"E Portion Pommfritt teiled mer.","de":"Eine Portion Pommes teilen wir."}}]},{"id":"a2-kafi","level":"A2","topic":"Einen Kaffee bestellen","task":"Bestell zwei Kaffees und etwas Kleines dazu.","partner":{"zh":"Grüezi mitenand. Was dörf’s sii?"},"reply":{"zh":"Zwäi Schale, bitte. Und händ Si na es Gipfeli?"},"cards":[{"id":"w-a2-kafi-01","de":"der Milchkaffee","zh":"d Schale","example":{"zh":"D Schale gärn mit vil Milch.","de":"Den Milchkaffee gern mit viel Milch."}},{"id":"w-a2-kafi-02","de":"mit viel Milch","zh":"mit vil Milch","example":{"zh":"D Schale gärn mit vil Milch.","de":"Den Milchkaffee gern mit viel Milch."}},{"id":"w-a2-kafi-03","de":"ein Croissant","zh":"es Gipfeli","example":{"zh":"Nämed Si es Gipfeli, die sind ganz früsch.","de":"Nehmen Sie ein Croissant, die sind ganz frisch."}},{"id":"w-a2-kafi-04","de":"ganz frisch","zh":"ganz früsch","example":{"zh":"Nämed Si es Gipfeli, die sind ganz früsch.","de":"Nehmen Sie ein Croissant, die sind ganz frisch."}},{"id":"w-a2-kafi-05","de":"bringen Sie uns","zh":"bringed Si eus","example":{"zh":"Bringed Si eus bitte na es Glas Hahnewasser?","de":"Bringen Sie uns bitte noch ein Glas Leitungswasser?"}},{"id":"w-a2-kafi-06","de":"ein Glas Leitungswasser","zh":"es Glas Hahnewasser","example":{"zh":"Bringed Si eus bitte na es Glas Hahnewasser?","de":"Bringen Sie uns bitte noch ein Glas Leitungswasser?"}},{"id":"w-a2-kafi-07","de":"ist hier noch frei","zh":"isch da na frei","example":{"zh":"Isch da na frei? Ja klar, sitzed Si ab.","de":"Ist hier noch frei? Ja klar, setzen Sie sich."}},{"id":"w-a2-kafi-08","de":"setzen Sie sich","zh":"sitzed Si ab","example":{"zh":"Isch da na frei? Ja klar, sitzed Si ab.","de":"Ist hier noch frei? Ja klar, setzen Sie sich."}},{"id":"w-a2-kafi-09","de":"ich lade dich ein","zh":"ich lad dich ii","example":{"zh":"Ich lad dich ii, das gaat uf mich.","de":"Ich lade dich ein, das geht auf mich."}},{"id":"w-a2-kafi-10","de":"das geht auf mich","zh":"das gaat uf mich","example":{"zh":"Ich lad dich ii, das gaat uf mich.","de":"Ich lade dich ein, das geht auf mich."}}]},{"id":"a2-kontrolle","level":"A2","topic":"Billettkontrolle im Tram","task":"Zeig dein Billett und erkläre, wo es ist.","partner":{"zh":"Grüezi mitenand, alli Billett vorwiise, bitte!"},"reply":{"zh":"Momänt, ich ha’s uf em Handy. Da, gsehnd Si?"},"cards":[{"id":"w-a2-kontrolle-01","de":"gilt","zh":"giltet","example":{"zh":"S Billett giltet nume e Stund lang.","de":"Das Billett gilt nur eine Stunde lang."}},{"id":"w-a2-kontrolle-02","de":"eine Stunde lang","zh":"e Stund lang","example":{"zh":"S Billett giltet nume e Stund lang.","de":"Das Billett gilt nur eine Stunde lang."}},{"id":"w-a2-kontrolle-03","de":"stempeln","zh":"stämple","example":{"zh":"Das Billett muesch vor em Iistiige stämple.","de":"Dieses Billett musst du vor dem Einsteigen stempeln."}},{"id":"w-a2-kontrolle-04","de":"vor dem Einsteigen","zh":"vor em Iistiige","example":{"zh":"Das Billett muesch vor em Iistiige stämple.","de":"Dieses Billett musst du vor dem Einsteigen stempeln."}},{"id":"w-a2-kontrolle-05","de":"nur zwei Stationen","zh":"nume zwäi Statione","example":{"zh":"Ich bi nume zwäi Statione ohni Billett gfahre.","de":"Ich bin nur zwei Stationen ohne Billett gefahren."}},{"id":"w-a2-kontrolle-06","de":"ohne Billett","zh":"ohni Billett","example":{"zh":"Ich bi nume zwäi Statione ohni Billett gfahre.","de":"Ich bin nur zwei Stationen ohne Billett gefahren."}},{"id":"w-a2-kontrolle-07","de":"das kostet Sie","zh":"das choscht Si","example":{"zh":"Das choscht Si jetzt hundert Franke.","de":"Das kostet Sie jetzt hundert Franken."}},{"id":"w-a2-kontrolle-08","de":"hundert Franken","zh":"hundert Franke","example":{"zh":"Das choscht Si jetzt hundert Franke.","de":"Das kostet Sie jetzt hundert Franken."}},{"id":"w-a2-kontrolle-09","de":"in der Hosentasche","zh":"im Hosesack","example":{"zh":"Ändlich han ich s Billett im Hosesack gfunde.","de":"Endlich habe ich das Billett in der Hosentasche gefunden."}},{"id":"w-a2-kontrolle-10","de":"gefunden","zh":"gfunde","example":{"zh":"Ändlich han ich s Billett im Hosesack gfunde.","de":"Endlich habe ich das Billett in der Hosentasche gefunden."}}]},{"id":"b1-abgabe","level":"B1","topic":"Wohnung abgeben","karten":10},{"id":"b1-tausch","level":"B1","topic":"Schichten tauschen","karten":10},{"id":"b1-kurs","level":"B1","topic":"Abendkurs wechseln","karten":10},{"id":"b1-badi","level":"B1","topic":"In der Badi","karten":10},{"id":"b1-verlust","level":"B1","topic":"Der Rucksack ist weg","karten":10},{"id":"b1-flick","level":"B1","topic":"Velowerkstatt","karten":10},{"id":"b1-waschkueche","level":"B1","topic":"Waschküche teilen","karten":10},{"id":"b1-ausflug","level":"B1","topic":"Mit dem Postauto ins Tal","karten":10},{"id":"b1-bibliothek","level":"B1","topic":"Bücher zurückgeben","karten":10},{"id":"b1-garten","level":"B1","topic":"Ein Beet im Quartiergarten","karten":10},{"id":"b1-zugersatz","level":"B1","topic":"Ersatzbus finden","karten":10},{"id":"b1-altglas","level":"B1","topic":"Zur Sammelstelle","karten":10},{"id":"b1-flohmi","level":"B1","topic":"Am Flohmarkt","karten":10},{"id":"b1-einzug","level":"B1","topic":"Der Zügelwagen kommt","karten":10},{"id":"b1-aushilfe","level":"B1","topic":"Spätschicht im Laden","karten":10},{"id":"b1-hund","level":"B1","topic":"Ein Tier hüten","karten":10},{"id":"b1-berg","level":"B1","topic":"Zurück zur Hütte","karten":10},{"id":"b1-schnee","level":"B1","topic":"Im Skiverleih","karten":10},{"id":"b1-museum","level":"B1","topic":"Mit der Klasse ins Museum","karten":10},{"id":"b1-kuchen","level":"B1","topic":"Am Kuchenstand","karten":10},{"id":"b1-tanz","level":"B1","topic":"Tanzkurs für zwei","karten":10},{"id":"b1-konzert","level":"B1","topic":"An der Abendkasse","karten":10},{"id":"b1-camping","level":"B1","topic":"Auf dem Zeltplatz","karten":10},{"id":"b1-brille","level":"B1","topic":"Bei der Optikerin","karten":10},{"id":"b1-kindergeburtstag","level":"B1","topic":"Geburtstag im Park","karten":10},{"id":"b1-nachtzug","level":"B1","topic":"Reisen im Schlafwagen","karten":10},{"id":"b1-zopf","level":"B1","topic":"Einen Zopf flechten","karten":10},{"id":"b1-zmittag","level":"B1","topic":"Mittagessen für die Baustelle","karten":10},{"id":"b1-abstimmen","level":"B1","topic":"Ein Quartierfest planen","karten":10},{"id":"b1-gepaeck","level":"B1","topic":"Gepäck aufgeben","karten":10},{"id":"b1-heben","level":"B1","topic":"Festhalten oder anheben?","karten":10},{"id":"b1-zange","level":"B1","topic":"Beim Reparieren helfen","karten":10},{"id":"b1-zuelose","level":"B1","topic":"Laut oder leise?","karten":10},{"id":"b1-finken","level":"B1","topic":"Zu Besuch mit Kindern","karten":10},{"id":"b1-apfel","level":"B1","topic":"Äpfel am Hofstand","karten":10},{"id":"b1-flaesche","level":"B1","topic":"Flaschen zurückbringen","karten":10},{"id":"b1-schnuppertag","level":"B1","topic":"Der erste Tag in der Lehre","karten":10},{"id":"b1-berufsschule","level":"B1","topic":"Berufsschule und Betrieb","karten":10},{"id":"b1-druckerei","level":"B1","topic":"Einen Flyer drucken","karten":10},{"id":"b1-halle","level":"B1","topic":"Ein Paket im Lager suchen","karten":10},{"id":"b1-hauswart","level":"B1","topic":"Den Lift melden","karten":10},{"id":"b1-blumen","level":"B1","topic":"Im Blumenladen","karten":10},{"id":"b1-radweg","level":"B1","topic":"Den Veloweg erklären","karten":10},{"id":"b1-baeder","level":"B1","topic":"Im Hallenbad","karten":10},{"id":"b1-wald","level":"B1","topic":"Im Wald unterwegs","karten":10},{"id":"b1-porto","level":"B1","topic":"Ein Geschenk verschicken","karten":10},{"id":"b1-schulweg","level":"B1","topic":"Den Schulweg üben","karten":10},{"id":"b1-hof","level":"B1","topic":"Im Hofladen bezahlen","karten":10},{"id":"b1-aufraeumen","level":"B1","topic":"Nach dem Quartierfest","karten":10},{"id":"b1-troedel","level":"B1","topic":"Einen Tisch abholen","karten":10},{"id":"b1-waggon","level":"B1","topic":"Ein Platz im Zug","karten":10},{"id":"b1-klima","level":"B1","topic":"Das Büro ist zu warm","karten":10},{"id":"b1-zahnarzt","level":"B1","topic":"Beim Zahnarzt","karten":10,"nur":"zh"},{"id":"b1-sturz","level":"B1","topic":"Sturz mit dem Velo","karten":10,"nur":"zh"},{"id":"b1-roeschti","level":"B1","topic":"Eine gute Rösti","karten":10,"nur":"zh"},{"id":"b1-fondue","level":"B1","topic":"Fondueabend","karten":10,"nur":"zh"},{"id":"b1-grill","level":"B1","topic":"Grillieren am See","karten":10,"nur":"zh"},{"id":"b1-erschtauguscht","level":"B1","topic":"Am 1. August","karten":10,"nur":"zh"},{"id":"b1-samichlaus","level":"B1","topic":"Der Samichlaus kommt","karten":10,"nur":"zh"},{"id":"b1-guetzli","level":"B1","topic":"Guetzli backen","karten":10,"nur":"zh"},{"id":"b1-fasnacht","level":"B1","topic":"An der Fasnacht","karten":10,"nur":"zh"},{"id":"b1-chilbi","level":"B1","topic":"An der Chilbi","karten":10,"nur":"zh"},{"id":"b1-gwitter","level":"B1","topic":"Ein Gewitter zieht auf","karten":10,"nur":"zh"},{"id":"b1-naebel","level":"B1","topic":"Nebel im Unterland","karten":10,"nur":"zh"},{"id":"b1-glatteis","level":"B1","topic":"Glatteis am Morgen","karten":10,"nur":"zh"},{"id":"b1-ruggewee","level":"B1","topic":"Rückenschmerzen","karten":10,"nur":"zh"},{"id":"b1-heuschnuppe","level":"B1","topic":"Heuschnupfen","karten":10,"nur":"zh"},{"id":"b1-schlaaflos","level":"B1","topic":"Schlecht geschlafen","karten":10,"nur":"zh"},{"id":"b1-chindheit","level":"B1","topic":"Aus der Kindheit erzählen","karten":10,"nur":"zh"},{"id":"b1-gliiche","level":"B1","topic":"Wem gleichst du?","karten":10,"nur":"zh"},{"id":"b1-date","level":"B1","topic":"Das erste Date","karten":10,"nur":"zh"},{"id":"b1-naeie","level":"B1","topic":"Kleider flicken","karten":10,"nur":"zh"},{"id":"b1-aabrennt","level":"B1","topic":"Etwas ist angebrannt","karten":10,"nur":"zh"},{"id":"b1-panne","level":"B1","topic":"Autopanne","karten":10,"nur":"zh"},{"id":"b1-match","level":"B1","topic":"Am Fussballmatch","karten":10,"nur":"zh"},{"id":"b1-piste","level":"B1","topic":"Auf der Skipiste","karten":10,"nur":"zh"},{"id":"b1-hoeheweg","level":"B1","topic":"Auf dem Höhenweg","karten":10,"nur":"zh"},{"id":"b1-pilz","level":"B1","topic":"Pilze sammeln","karten":10,"nur":"zh"},{"id":"b1-bettzit","level":"B1","topic":"Die Kinder ins Bett bringen","karten":10,"nur":"zh"},{"id":"b1-laptop","level":"B1","topic":"Der Laptop spinnt","karten":10,"nur":"zh"},{"id":"b1-sparen","level":"B1","topic":"Geld sparen","karten":10,"nur":"zh"},{"id":"b1-metzg","level":"B1","topic":"In der Metzgerei","karten":10,"nur":"zh"},{"id":"b1-alp","level":"B1","topic":"Kühe auf der Alp","karten":10,"nur":"zh"},{"id":"b1-fruehligsputz","level":"B1","topic":"Frühlingsputz","karten":10,"nur":"zh"},{"id":"b2-offerte","level":"B2","topic":"Eine Offerte prüfen","karten":10},{"id":"b2-ruhe","level":"B2","topic":"Lärm im Innenhof","karten":10},{"id":"b2-gv","level":"B2","topic":"An der Mitgliederversammlung","karten":10},{"id":"b2-schnupper","level":"B2","topic":"Eine Schnupperlehre vereinbaren","karten":10},{"id":"b2-fund","level":"B2","topic":"Fund im Brockenhaus","karten":10},{"id":"b2-einwand","level":"B2","topic":"Hilfe bei einem Fest","karten":10},{"id":"b2-weiterbildung","level":"B2","topic":"Weiterbildung im Betrieb","karten":10},{"id":"b2-betreuung","level":"B2","topic":"Betreuung in den Schulferien","karten":10},{"id":"b2-abo","level":"B2","topic":"Das Abo pausieren","karten":10},{"id":"b2-schaden","level":"B2","topic":"Schaden am Mietwagen","karten":10},{"id":"b2-geld","level":"B2","topic":"Auslagen abrechnen","karten":10},{"id":"b2-stellensuche","level":"B2","topic":"Beim Vorstellungsgespräch","karten":10},{"id":"b2-einarbeitung","level":"B2","topic":"Eine Kollegin einarbeiten","karten":10},{"id":"b2-probe","level":"B2","topic":"Quartierchor auf Reisen","karten":10},{"id":"b2-abo-wechsel","level":"B2","topic":"Das Handyabo wechseln","karten":10},{"id":"b2-winter","level":"B2","topic":"Wer räumt den Schnee?","karten":10},{"id":"b2-keller","level":"B2","topic":"Ein feuchter Keller","karten":10},{"id":"b2-moebel","level":"B2","topic":"Eine Wohnung weitergeben","karten":10},{"id":"b2-zeitung","level":"B2","topic":"Beim Lokalblatt nachfragen","karten":10},{"id":"b2-mediation","level":"B2","topic":"Ein Gespräch vermitteln","karten":10},{"id":"b2-reparatur","level":"B2","topic":"Eine Reparatur abwägen","karten":10},{"id":"b2-kurier","level":"B2","topic":"Lieferung verpasst","karten":10},{"id":"b2-referenz","level":"B2","topic":"Eine Referenz anfragen","karten":10},{"id":"b2-schneiderei","level":"B2","topic":"Beim Schneider Änderungen wünschen","karten":10},{"id":"b2-gemeinde","level":"B2","topic":"An der Gemeindeversammlung","karten":10},{"id":"b2-sport","level":"B2","topic":"Trainingszeiten aushandeln","karten":10},{"id":"b2-homeoffice","level":"B2","topic":"Tage im Büro abstimmen","karten":10},{"id":"b2-strom","level":"B2","topic":"Arbeiten im Haus ankündigen","karten":10},{"id":"b2-veloabo","level":"B2","topic":"Velo aus der Ausleihe","karten":10},{"id":"b2-tandem","level":"B2","topic":"Ein Sprachtandem beginnen","karten":10},{"id":"b2-bildungsbericht","level":"B2","topic":"Das Semester besprechen","karten":10},{"id":"b2-uek","level":"B2","topic":"Einen Kurstag nachholen","karten":10},{"id":"b2-wechsel","level":"B2","topic":"Ein Wechsel der Lehrstelle","karten":10},{"id":"b2-rapport","level":"B2","topic":"Schichtwechsel im Hotel","karten":10},{"id":"b2-servieren","level":"B2","topic":"Ein Menü anpassen","karten":10},{"id":"b2-storen","level":"B2","topic":"Handwerker im Haus","karten":10},{"id":"b2-veranstaltung","level":"B2","topic":"Ein Konzert verschieben","karten":10},{"id":"b2-radio","level":"B2","topic":"Ein Interview vorbereiten","karten":10},{"id":"b2-archiv","level":"B2","topic":"Alte Fotos ausleihen","karten":10},{"id":"b2-parkkarte","level":"B2","topic":"Parkplatz beim Betrieb","karten":10},{"id":"b2-umleitung","level":"B2","topic":"Umleitung mit Kinderwagen","karten":10},{"id":"b2-rahmen","level":"B2","topic":"Ein Bild einrahmen lassen","karten":10},{"id":"b2-einpacken","level":"B2","topic":"Wertvolles Geschirr verpacken","karten":10},{"id":"b2-buehne","level":"B2","topic":"Vor der Theaterprobe","karten":10},{"id":"b2-unterbruch","level":"B2","topic":"Eine Sitzung verlassen","karten":10},{"id":"b2-nachbarschaft","level":"B2","topic":"Ein Strassenfest anmelden","karten":10},{"id":"b2-train","level":"B2","topic":"Zugreservation für eine Gruppe","karten":10},{"id":"b2-jass","level":"B2","topic":"Zum ersten Mal am Jasstisch","karten":10},{"id":"b2-zmittagstisch","level":"B2","topic":"Kochen für viele","karten":10},{"id":"b2-bergbeiz","level":"B2","topic":"In der Bergbeiz","karten":10},{"id":"b2-ehrung","level":"B2","topic":"Eine Kollegin verabschieden","karten":10},{"id":"b2-kino","level":"B2","topic":"Filmabend mit Untertiteln","karten":10},{"id":"b2-krankekasse","level":"B2","topic":"Die Krankenkasse wechseln","karten":10,"nur":"zh"},{"id":"b2-stuere","level":"B2","topic":"Die Steuererklärung","karten":10,"nur":"zh"},{"id":"b2-spital","level":"B2","topic":"Im Spital","karten":10,"nur":"zh"},{"id":"b2-hypothek","level":"B2","topic":"Ein Haus kaufen","karten":10,"nur":"zh"},{"id":"b2-abstimmig","level":"B2","topic":"Vor der Abstimmung","karten":10,"nur":"zh"},{"id":"b2-iibuergerig","level":"B2","topic":"Die Einbürgerung","karten":10,"nur":"zh"},{"id":"b2-militaer","level":"B2","topic":"Militär oder Zivildienst","karten":10,"nur":"zh"},{"id":"b2-lohngspraech","level":"B2","topic":"Das Lohngespräch","karten":10,"nur":"zh"},{"id":"b2-chuendige","level":"B2","topic":"Den Job kündigen","karten":10,"nur":"zh"},{"id":"b2-videocall","level":"B2","topic":"Kein Ton im Videocall","karten":10,"nur":"zh"},{"id":"b2-band","level":"B2","topic":"Im Probelokal","karten":10,"nur":"zh"},{"id":"b2-zuegnis","level":"B2","topic":"Zeugnis und Übertritt","karten":10,"nur":"zh"},{"id":"b2-teenager","level":"B2","topic":"Mit einem Teenager reden","karten":10,"nur":"zh"},{"id":"b2-pfleg","level":"B2","topic":"Die Eltern unterstützen","karten":10,"nur":"zh"},{"id":"b2-trennig","level":"B2","topic":"Nach der Trennung","karten":10,"nur":"zh"},{"id":"b2-hochsig","level":"B2","topic":"An der Hochzeit","karten":10,"nur":"zh"},{"id":"b2-beileid","level":"B2","topic":"Beileid aussprechen","karten":10,"nur":"zh"},{"id":"b2-striiche","level":"B2","topic":"Ein Zimmer streichen","karten":10,"nur":"zh"},{"id":"b2-energie","level":"B2","topic":"Energie sparen","karten":10,"nur":"zh"},{"id":"b2-gletscher","level":"B2","topic":"Auf dem Gletscher","karten":10,"nur":"zh"},{"id":"b2-heue","level":"B2","topic":"Beim Heuen","karten":10,"nur":"zh"},{"id":"b2-biine","level":"B2","topic":"Beim Imker","karten":10,"nur":"zh"},{"id":"b2-wiilaeset","level":"B2","topic":"Bei der Weinlese","karten":10,"nur":"zh"},{"id":"b2-lawine","level":"B2","topic":"Auf Skitour","karten":10,"nur":"zh"},{"id":"b2-chlaettere","level":"B2","topic":"Beim Klettern","karten":10,"nur":"zh"},{"id":"b2-foehn","level":"B2","topic":"Wenn der Föhn kommt","karten":10,"nur":"zh"},{"id":"b2-diebstahl","level":"B2","topic":"Einen Diebstahl melden","karten":10,"nur":"zh"},{"id":"b2-buess","level":"B2","topic":"Eine Parkbusse","karten":10,"nur":"zh"},{"id":"b2-zoll","level":"B2","topic":"Am Zoll","karten":10,"nur":"zh"},{"id":"b2-lauf","level":"B2","topic":"Für einen Lauf trainieren","karten":10,"nur":"zh"},{"id":"b2-firma","level":"B2","topic":"Eine eigene Firma","karten":10,"nur":"zh"},{"id":"b2-fuerwehr","level":"B2","topic":"Bei der Feuerwehr","karten":10,"nur":"zh"},{"id":"b2-mahnig","level":"B2","topic":"Eine Mahnung bekommen","karten":10,"nur":"zh"},{"id":"b2-garantie","level":"B2","topic":"Ein Fall für die Garantie","karten":10,"nur":"zh"},{"id":"b2-schwinge","level":"B2","topic":"Am Schwingfest","karten":10,"nur":"zh"},{"id":"b2-marroni","level":"B2","topic":"Heisse Marroni","karten":10,"nur":"zh"},{"id":"c1-vorbehalt","level":"C1","topic":"Eine Zusage eingrenzen","karten":10},{"id":"c1-hoerensagen","level":"C1","topic":"Was hast du selbst gehört?","karten":10},{"id":"c1-begriff","level":"C1","topic":"Was heisst «bald»?","karten":10},{"id":"c1-rueckhalt","level":"C1","topic":"Im Team widersprechen","karten":10},{"id":"c1-entgegen","level":"C1","topic":"Einen Kompromiss aushandeln","karten":10},{"id":"c1-vertraulich","level":"C1","topic":"Etwas im Vertrauen erzählen","karten":10},{"id":"c1-mehrheit","level":"C1","topic":"Was die Umfrage zeigt","karten":10},{"id":"c1-planung","level":"C1","topic":"Eine Prognose korrigieren","karten":10},{"id":"c1-folge","level":"C1","topic":"Wenn das Wetter kippt","karten":10},{"id":"c1-beschwerde","level":"C1","topic":"Eine Reklamation beantworten","karten":10},{"id":"c1-absprache","level":"C1","topic":"Nach einer Sitzung","karten":10},{"id":"c1-weitergeben","level":"C1","topic":"Die Vertretung briefen","karten":10},{"id":"c1-mildern","level":"C1","topic":"Kritik an einem Entwurf","karten":10},{"id":"c1-zwischenfall","level":"C1","topic":"Einen Fehler offenlegen","karten":10},{"id":"c1-netz","level":"C1","topic":"Ein Netzproblem melden","karten":10},{"id":"c1-fahrdienst","level":"C1","topic":"Eine Ausnahme vereinbaren","karten":10},{"id":"c1-deeskalieren","level":"C1","topic":"Einen Streit unterbrechen","karten":10},{"id":"c1-reaktion","level":"C1","topic":"Eine Kritik prüfen","karten":10},{"id":"c1-hinweis","level":"C1","topic":"Eine Idee würdigen","karten":10},{"id":"c1-weiter","level":"C1","topic":"Eine Frage zurückstellen","karten":10},{"id":"c1-rechtzeitig","level":"C1","topic":"Eine Frist neu aushandeln","karten":10},{"id":"c1-waegen","level":"C1","topic":"Einen Vorschlag abwägen","karten":10},{"id":"c1-podium","level":"C1","topic":"Ein Podium moderieren","karten":10},{"id":"c1-freiwillig","level":"C1","topic":"Ehrenamt abgrenzen","karten":10},{"id":"c1-verteilen","level":"C1","topic":"Faire Aufgabenverteilung","karten":10},{"id":"c1-alternative","level":"C1","topic":"Eine Idee testen","karten":10},{"id":"c1-einspringen","level":"C1","topic":"Eine Härte vermeiden","karten":10},{"id":"c1-kosten","level":"C1","topic":"Versteckte Kosten ansprechen","karten":10},{"id":"c1-grenze","level":"C1","topic":"Privates im Teamchat","karten":10},{"id":"c1-hochdeutsch","level":"C1","topic":"Ein Gespräch zugänglich machen","karten":10},{"id":"c1-indirekt","level":"C1","topic":"Eine Aussage weitergeben","karten":10},{"id":"c1-bild","level":"C1","topic":"Ein Bild einordnen","karten":10},{"id":"c1-frage","level":"C1","topic":"Eine suggestive Frage erkennen","karten":10},{"id":"c1-beraten","level":"C1","topic":"Um Rat bitten","karten":10},{"id":"c1-perspektive","level":"C1","topic":"Eine Quartierstrasse umgestalten","karten":10},{"id":"c1-leser","level":"C1","topic":"Leserbrief überarbeiten","karten":10},{"id":"c1-angebote","level":"C1","topic":"Zwei Lehrstellen vergleichen","karten":10},{"id":"c1-sprache","level":"C1","topic":"Mundart im Kundendienst","karten":10},{"id":"c1-fragen","level":"C1","topic":"Im Publikum nachhaken","karten":10},{"id":"c1-umbau","level":"C1","topic":"Während des Umbaus arbeiten","karten":10},{"id":"c1-geschichte","level":"C1","topic":"Ein Fund aus dem Archiv","karten":10},{"id":"c1-vertretung","level":"C1","topic":"Ein Mandat abgrenzen","karten":10},{"id":"c1-vorschuss","level":"C1","topic":"Einen Vorschlag entschärfen","karten":10},{"id":"c1-revision","level":"C1","topic":"Eine Meinung revidieren","karten":10},{"id":"c1-pilot","level":"C1","topic":"Kursmeldungen auswerten","karten":10},{"id":"c1-handlung","level":"C1","topic":"Hinweise im Verein formulieren","karten":10},{"id":"c1-zusage","level":"C1","topic":"Eine Einladung offenlassen","karten":10},{"id":"c1-mitfahrt","level":"C1","topic":"Eine Fahrgemeinschaft organisieren","karten":10},{"id":"c1-nachbesprechung","level":"C1","topic":"Eine Panne auswerten","karten":10},{"id":"c1-mietraum","level":"C1","topic":"Zwischennutzung eines Raums","karten":10},{"id":"c1-moral","level":"C1","topic":"Ein Missverständnis beim Duzen","karten":10},{"id":"c1-standpunkt","level":"C1","topic":"Gegenrede im Elternrat","karten":10},{"id":"c1-these","level":"C1","topic":"Eine These belegen","karten":10,"nur":"zh"},{"id":"c1-statistik","level":"C1","topic":"Eine Statistik hinterfragen","karten":10,"nur":"zh"},{"id":"c1-tuerig","level":"C1","topic":"Alles wird teurer","karten":10,"nur":"zh"},{"id":"c1-ueberstunde","level":"C1","topic":"Überstunden ansprechen","karten":10,"nur":"zh"},{"id":"c1-mietzins","level":"C1","topic":"Den Mietzins anfechten","karten":10,"nur":"zh"},{"id":"c1-verdichte","level":"C1","topic":"Verdichtet bauen","karten":10,"nur":"zh"},{"id":"c1-stau","level":"C1","topic":"Im Stau am Gotthard","karten":10,"nur":"zh"},{"id":"c1-referendum","level":"C1","topic":"Unterschriften sammeln","karten":10,"nur":"zh"},{"id":"c1-roestigrabe","level":"C1","topic":"Über den Röstigraben","karten":10,"nur":"zh"},{"id":"c1-dialaekt","level":"C1","topic":"Dialekte erkennen","karten":10,"nur":"zh"},{"id":"c1-ufklaerig","level":"C1","topic":"Vor der Operation","karten":10,"nur":"zh"},{"id":"c1-erschoepfig","level":"C1","topic":"Am Anschlag","karten":10,"nur":"zh"},{"id":"c1-erziehig","level":"C1","topic":"Erziehung ohne Drohen","karten":10,"nur":"zh"},{"id":"c1-erbschaft","level":"C1","topic":"Eine Erbschaft teilen","karten":10,"nur":"zh"},{"id":"c1-film","level":"C1","topic":"Einen Film verreissen","karten":10,"nur":"zh"},{"id":"c1-uusstellig","level":"C1","topic":"In der Ausstellung","karten":10,"nur":"zh"},{"id":"c1-studie","level":"C1","topic":"Eine Studie lesen","karten":10,"nur":"zh"},{"id":"c1-ki","level":"C1","topic":"KI am Arbeitsplatz","karten":10,"nur":"zh"},{"id":"c1-datelischte","level":"C1","topic":"Datenschutz im Verein","karten":10,"nur":"zh"},{"id":"c1-verzug","level":"C1","topic":"Das Projekt ist im Verzug","karten":10,"nur":"zh"},{"id":"c1-fuehrig","level":"C1","topic":"Ein Team führen","karten":10,"nur":"zh"},{"id":"c1-stimmrecht","level":"C1","topic":"Als die Frauen stimmen durften","karten":10,"nur":"zh"},{"id":"c1-neutralitaet","level":"C1","topic":"Neutral sein","karten":10,"nur":"zh"},{"id":"c1-bueroredensart","level":"C1","topic":"Redensarten im Büro","karten":10,"nur":"zh"},{"id":"c1-kulturschock","level":"C1","topic":"Neu in der Schweiz","karten":10,"nur":"zh"},{"id":"c1-freundschaft","level":"C1","topic":"Eine alte Freundschaft","karten":10,"nur":"zh"},{"id":"c1-erklaere","level":"C1","topic":"Kompliziertes einfach erklären","karten":10,"nur":"zh"},{"id":"c1-gfuehl","level":"C1","topic":"Gefühle genau benennen","karten":10,"nur":"zh"},{"id":"c1-rede","level":"C1","topic":"Eine Rede halten","karten":10,"nur":"zh"},{"id":"c1-occasion","level":"C1","topic":"Eine Occasion verhandeln","karten":10,"nur":"zh"},{"id":"c1-tourischte","level":"C1","topic":"Zu viele Touristen","karten":10,"nur":"zh"},{"id":"c1-wolf","level":"C1","topic":"Der Wolf ist zurück","karten":10,"nur":"zh"},{"id":"c1-wonigsnot","level":"C1","topic":"Wohnungsnot","karten":10,"nur":"zh"},{"id":"c1-genossenschaft","level":"C1","topic":"In der Genossenschaft","karten":10,"nur":"zh"},{"id":"c1-patient","level":"C1","topic":"Die Patientenverfügung","karten":10,"nur":"zh"},{"id":"c1-verdingchind","level":"C1","topic":"Verdingkinder","karten":10,"nur":"zh"},{"id":"c1-fachchraft","level":"C1","topic":"Fachkräfte fehlen","karten":10,"nur":"zh"},{"id":"c1-lieferig","level":"C1","topic":"Die Lieferung verspätet sich","karten":10,"nur":"zh"},{"id":"c1-velo","level":"C1","topic":"Velo gegen Auto","karten":10,"nur":"zh"},{"id":"c1-verein","level":"C1","topic":"Der Verein stirbt aus","karten":10,"nur":"zh"},{"id":"c2-umweg","level":"C2","topic":"Ein Umweg mit Aussicht","karten":10},{"id":"c2-unterton","level":"C2","topic":"Lob mit einem Haken","karten":10},{"id":"c2-doppelsinn","level":"C2","topic":"«Das geht schon»","karten":10},{"id":"c2-puenktlich","level":"C2","topic":"Eine Spitze entschärfen","karten":10},{"id":"c2-zitat","level":"C2","topic":"Ein Zitat geraderücken","karten":10},{"id":"c2-absicht","level":"C2","topic":"Absicht und Wirkung","karten":10},{"id":"c2-vermutung","level":"C2","topic":"Staunen oder zweifeln?","karten":10},{"id":"c2-absage","level":"C2","topic":"Eine Absage zwischen den Zeilen","karten":10},{"id":"c2-tiefstapeln","level":"C2","topic":"Sich kleiner machen","karten":10},{"id":"c2-umdeuten","level":"C2","topic":"Eine Ausrede durchschauen","karten":10},{"id":"c2-protest","level":"C2","topic":"Zustimmung mit Vorbehalt","karten":10},{"id":"c2-zaun","level":"C2","topic":"Streit am Gartenzaun","karten":10},{"id":"c2-nur","level":"C2","topic":"Was «nur» verändert","karten":10},{"id":"c2-eh","level":"C2","topic":"Ein beiläufiges «sowieso»","karten":10},{"id":"c2-antwort","level":"C2","topic":"Ein Kompliment annehmen","karten":10},{"id":"c2-freitag","level":"C2","topic":"Später als gedacht","karten":10},{"id":"c2-ablehnung","level":"C2","topic":"«Ich schaue mal»","karten":10},{"id":"c2-wortlaut","level":"C2","topic":"Eine Entschuldigung prüfen","karten":10},{"id":"c2-gestuerm","level":"C2","topic":"«Gschtürm» am Familientisch","karten":10},{"id":"c2-auswahl","level":"C2","topic":"Ein Wort falsch verstanden","karten":10},{"id":"c2-chabis","level":"C2","topic":"Eine Bemerkung parieren","karten":10},{"id":"c2-smalltalk","level":"C2","topic":"Ein Gespräch beenden","karten":10},{"id":"c2-nachsatz","level":"C2","topic":"Der Nachsatz zählt","karten":10},{"id":"c2-zuerst","level":"C2","topic":"Ein Kompliment zurückgeben","karten":10},{"id":"c2-fremdworte","level":"C2","topic":"«Büez» und «Arbeit»","karten":10},{"id":"c2-schnitt","level":"C2","topic":"Eine Redewendung erklären","karten":10},{"id":"c2-geschenkt","level":"C2","topic":"«Das wäre doch nicht nötig gewesen»","karten":10},{"id":"c2-wahl","level":"C2","topic":"Die Wahl höflich überlassen","karten":10},{"id":"c2-kollege","level":"C2","topic":"Wie gut kennt ihr euch?","karten":10},{"id":"c2-zumuten","level":"C2","topic":"Ein hartnäckiges Angebot","karten":10},{"id":"c2-gell","level":"C2","topic":"Eine Antwort nahelegen","karten":10},{"id":"c2-ja","level":"C2","topic":"Das wusstest du doch","karten":10},{"id":"c2-halt","level":"C2","topic":"«Dann halt nicht»","karten":10},{"id":"c2-stets","level":"C2","topic":"Wie immer, oder?","karten":10},{"id":"c2-scho","level":"C2","topic":"Ein zögerliches «schon»","karten":10},{"id":"c2-erst","level":"C2","topic":"Erst oder schon?","karten":10},{"id":"c2-nahe","level":"C2","topic":"Nähe und Distanz beim Du","karten":10},{"id":"c2-vertagen","level":"C2","topic":"Entscheiden oder aufschieben?","karten":10},{"id":"c2-selbst","level":"C2","topic":"Wer war «wir»?","karten":10},{"id":"c2-preis","level":"C2","topic":"Das günstigste Angebot","karten":10},{"id":"c2-absichern","level":"C2","topic":"Ein Gerücht im Dorf","karten":10},{"id":"c2-vielleicht","level":"C2","topic":"Ein «vielleicht» als Bitte","karten":10},{"id":"c2-glaube","level":"C2","topic":"Ein vorsichtiges «glaube ich»","karten":10},{"id":"c2-perspektive","level":"C2","topic":"Ein Auftrag im Wir-Ton","karten":10},{"id":"c2-telefon","level":"C2","topic":"Am Telefon ausweichen","karten":10},{"id":"c2-korrigieren","level":"C2","topic":"Fehler ohne Gesichtsverlust","karten":10},{"id":"c2-frageform","level":"C2","topic":"Eine rhetorische Frage","karten":10},{"id":"c2-berichtigen","level":"C2","topic":"Eine Schlagzeile einordnen","karten":10},{"id":"c2-bestellung","level":"C2","topic":"Ein grosszügiges Angebot","karten":10},{"id":"c2-fair","level":"C2","topic":"Eine Enttäuschung auffangen","karten":10},{"id":"c2-umkehr","level":"C2","topic":"Die Frage zurückgeben","karten":10},{"id":"c2-abgang","level":"C2","topic":"Eine Rede elegant beenden","karten":10},{"id":"c2-fuder","level":"C2","topic":"S Fuder überlade","karten":10,"nur":"zh"},{"id":"c2-hose","level":"C2","topic":"Mit abgsägte Hose","karten":10,"nur":"zh"},{"id":"c2-heu","level":"C2","topic":"S Heu uf de gliiche Büni","karten":10,"nur":"zh"},{"id":"c2-heiri","level":"C2","topic":"Hans was Heiri","karten":10,"nur":"zh"},{"id":"c2-esel","level":"C2","topic":"Wie de Esel am Bärg","karten":10,"nur":"zh"},{"id":"c2-fuchs","level":"C2","topic":"Für d Füchs","karten":10,"nur":"zh"},{"id":"c2-tisch","level":"C2","topic":"Über de Tisch zoge","karten":10,"nur":"zh"},{"id":"c2-zwaenzger","level":"C2","topic":"De Zwänzger isch gheit","karten":10,"nur":"zh"},{"id":"c2-koerper","level":"C2","topic":"Redensarten mit dem Körper","karten":10,"nur":"zh"},{"id":"c2-tier","level":"C2","topic":"Redensarten mit Tieren","karten":10,"nur":"zh"},{"id":"c2-suppe","level":"C2","topic":"Redensarten aus der Küche","karten":10,"nur":"zh"},{"id":"c2-stutz","level":"C2","topic":"Wörter für Geld","karten":10,"nur":"zh"},{"id":"c2-waetterwort","level":"C2","topic":"Wörter für schlechtes Wetter","karten":10,"nur":"zh"},{"id":"c2-sprichwort","level":"C2","topic":"Sprichwörter zum Trösten","karten":10,"nur":"zh"},{"id":"c2-nachgeben","level":"C2","topic":"Sprichwörter zum Nachgeben","karten":10,"nur":"zh"},{"id":"c2-schimpfe","level":"C2","topic":"Mild schimpfen","karten":10,"nur":"zh"},{"id":"c2-schatz","level":"C2","topic":"Zärtliche Wörter","karten":10,"nur":"zh"},{"id":"c2-chliises","level":"C2","topic":"Verkleinerungen mit Hintersinn","karten":10,"nur":"zh"},{"id":"c2-altiwoerter","level":"C2","topic":"Alte Zürcher Wörter","karten":10,"nur":"zh"},{"id":"c2-luut","level":"C2","topic":"Wörter, die nach Geräusch klingen","karten":10,"nur":"zh"},{"id":"c2-hinnaeh","level":"C2","topic":"«Halt» nimmt es gelassen","karten":10,"nur":"zh"},{"id":"c2-aebe","level":"C2","topic":"«Äbe» gibt recht","karten":10,"nur":"zh"},{"id":"c2-eigentlich","level":"C2","topic":"«Eigentlich» lässt eine Tür offen","karten":10,"nur":"zh"},{"id":"c2-versprich","level":"C2","topic":"«Gäll» bittet um ein Versprechen","karten":10,"nur":"zh"},{"id":"c2-oeppe","level":"C2","topic":"«Öppe» ist nie genau","karten":10,"nur":"zh"},{"id":"c2-amtlich","level":"C2","topic":"Amtsdeutsch übersetzen","karten":10,"nur":"zh"},{"id":"c2-zwueschetoen","level":"C2","topic":"Politische Zwischentöne","karten":10,"nur":"zh"},{"id":"c2-stammtisch","level":"C2","topic":"Ironie am Stammtisch","karten":10,"nur":"zh"},{"id":"c2-witz","level":"C2","topic":"Einen Witz erklären","karten":10,"nur":"zh"},{"id":"c2-trost","level":"C2","topic":"Trösten ohne Ratschlag","karten":10,"nur":"zh"},{"id":"c2-schwiige","level":"C2","topic":"Schweigen deuten","karten":10,"nur":"zh"},{"id":"c2-fuefer","level":"C2","topic":"De Füfer zwäimal dräie","karten":10,"nur":"zh"},{"id":"c2-chile","level":"C2","topic":"D Chile im Dorf laa","karten":10,"nur":"zh"},{"id":"c2-buero","level":"C2","topic":"Es Büro uuftue","karten":10,"nur":"zh"},{"id":"c2-fuefi","level":"C2","topic":"Füfi la grad sii","karten":10,"nur":"zh"},{"id":"c2-schluuch","level":"C2","topic":"Uf em Schluuch staa","karten":10,"nur":"zh"},{"id":"c2-fuscht","level":"C2","topic":"D Fuscht im Sack","karten":10,"nur":"zh"},{"id":"c2-ghupft","level":"C2","topic":"Ghupft wie gsprunge","karten":10,"nur":"zh"},{"id":"c2-peter","level":"C2","topic":"De Schwarz Peter","karten":10,"nur":"zh"},{"id":"c2-zuunpfaal","level":"C2","topic":"En Wink mit em Zuunpfaal","karten":10,"nur":"zh"},{"id":"c2-rank","level":"C2","topic":"De Rank finde","karten":10,"nur":"zh"},{"id":"c2-undertriibe","level":"C2","topic":"Untertreibung als Lob","karten":10,"nur":"zh"},{"id":"c2-dirakt","level":"C2","topic":"Höflich oder direkt?","karten":10,"nur":"zh"},{"id":"c2-offe","level":"C2","topic":"Sätze, die keine Antwort wollen","karten":10,"nur":"zh"}],"Assessment":{"version":1,"skills":["Wortschatz","Einzelheiten","Zusammenhänge","Absicht und Ton"],"stages":{"A1":{"topic":"Erste Kontakte","details":["Alltagswörter im Satz","Namen, Orte und Zeiten","Personen und Dinge zuordnen","Gruss, Bitte und Einladung"],"items":[{"id":"A1-01","skill":0,"zh":"Ich nimm es Weggli.","be":"I nime es Mütschli.","task":"Was wird bestellt?","options":["Ein Brötchen","Ein Stück Käse","Ein Apfel","Ein Kaffee"],"reason":"Gemeint ist ein kleines, weiches Brot."},{"id":"A1-02","skill":0,"zh":"Da isch dis Brot. Wotsch na Anke dezue?","be":"Hie isch dis Brot. Wosch no Anke derzue?","task":"Was wird angeboten?","options":["Butter","Honig","Salz","Konfitüre"],"reason":"Die Frage bezieht sich auf Butter als Brotaufstrich."},{"id":"A1-03","skill":0,"zh":"Ich ha Durscht. Gisch mer es Glas Wasser?","be":"I ha Durscht. Gisch mir es Glas Wasser?","task":"Was braucht die Person?","options":["Etwas zu trinken","Etwas zu essen","Etwas zum Lesen","Eine kurze Pause"],"reason":"Das Wasser soll den Durst löschen."},{"id":"A1-04","skill":0,"zh":"Wo isch mis Velo?","be":"Wo isch mis Velo itz?","task":"Wonach sucht die Person?","options":["Nach dem Fahrrad","Nach dem Schlüssel","Nach dem Koffer","Nach dem Auto"],"reason":"Gesucht ist ein Fahrrad."},{"id":"A1-05","skill":0,"zh":"Mis Mami isch da.","be":"Mis Mami isch hie.","task":"Wer ist da?","options":["Die Mutter","Die Tochter","Die Freundin","Die Schwester"],"reason":"Die Person spricht von ihrer eigenen Mutter."},{"id":"A1-06","skill":1,"zh":"Ich bi d Nora. Das isch de Leo.","be":"I bi d Nora. Das isch dr Leo.","task":"Wer stellt sich selbst vor?","options":["Nora","Leo","Nora und Leo gemeinsam","Eine dritte Person"],"reason":"Nora nennt zuerst ihren eigenen Namen und stellt dann Leo vor."},{"id":"A1-07","skill":1,"zh":"Mir träffed eus am Bahnhof.","be":"Mir träffe üs am Bahnhof.","task":"Wo ist der Treffpunkt?","options":["Am Bahnhof","Am See","Im Café","Bei der Post"],"reason":"Die beiden verabreden sich am Bahnhof."},{"id":"A1-08","skill":1,"zh":"Ich chum morn am Morge.","be":"I chume morn am Morge.","task":"Wann kommt die Person?","options":["Morgen früh","Heute früh","Heute Abend","Morgen Abend"],"reason":"Die erste Zeitangabe meint den nächsten Tag, die zweite den Morgen."},{"id":"A1-09","skill":1,"zh":"En Kafi und es Glas Wasser, bitte.","be":"Es Kafi u nes Glas Wasser, bitte.","task":"Was kommt zum Kaffee dazu?","options":["Ein Glas Wasser","Eine Tasse Milch","Ein Glas Saft","Ein zweiter Kaffee"],"reason":"Nach dem Kaffee wird noch Wasser im Glas bestellt."},{"id":"A1-10","skill":1,"zh":"Ich wohne jetzt z Basel.","be":"I wone itz z Basel.","task":"Was erfahren wir über Basel?","options":["Die Person wohnt jetzt dort.","Die Person fährt heute hin.","Die Person arbeitet dort.","Die Person ist dort geboren."],"reason":"Die Aussage nennt den aktuellen Wohnort."},{"id":"A1-11","skill":2,"zh":"Ich häisse Ida. Und du?","be":"I heisse Ida. U du?","task":"Was möchte Ida von dir wissen?","options":["Wie du heisst","Wo du wohnst","Wie es dir geht","Woher du kommst"],"reason":"Die kurze Rückfrage greift die Vorstellung mit Namen auf."},{"id":"A1-12","skill":2,"zh":"De Tee isch für mich. De Kafi für dich.","be":"Dr Tee isch für mi. Ds Kafi für di.","task":"Welches Getränk bekommst du?","options":["Den Kaffee","Den Tee","Beide Getränke","Keines der Getränke"],"reason":"Die erste Person nimmt den Tee selbst und gibt dir den Kaffee."},{"id":"A1-13","skill":2,"zh":"Das isch de Nino. Er isch min Brüeder.","be":"Das isch dr Nino. Är isch mi Brueder.","task":"Wer ist Nino für die Person, die spricht?","options":["Ihr Bruder","Ihr Vater","Ihr Sohn","Ihr Freund"],"reason":"Der zweite Satz erklärt, in welcher Beziehung die beiden stehen."},{"id":"A1-14","skill":2,"zh":"Ich bi im Park. Chunsch au da ane?","be":"I bi im Park. Chunnsch ou hie häre?","task":"Wohin sollst du kommen?","options":["In den Park","Nach Hause","In die Schule","An den Bahnhof"],"reason":"Der zweite Satz verweist auf den Ort aus dem ersten Satz."},{"id":"A1-15","skill":2,"zh":"D Lea isch da. De Tim chunnt spööter.","be":"D Lea isch hie. Dr Tim chunnt speter.","task":"Wer ist schon da?","options":["Nur Lea von den beiden","Nur Tim von den beiden","Beide","Noch niemand von den beiden"],"reason":"Lea ist anwesend. Tim wird erst später erwartet."},{"id":"A1-16","skill":3,"zh":"Grüezi mitenand! Ich bi d Vera.","be":"Grüessech mitenang! I bi d Vera.","task":"Was macht Vera?","options":["Sie begrüsst eine Gruppe.","Sie verabschiedet eine Gruppe.","Sie dankt einer Person.","Sie sucht eine Person."],"reason":"Vera eröffnet das Gespräch und spricht alle gemeinsam an."},{"id":"A1-17","skill":3,"zh":"Chunsch hüt au zum Znacht?","be":"Chunnsch hütt ou zum Znacht?","task":"Wozu wirst du eingeladen?","options":["Zum Abendessen","Zum Frühstück","Zum Mittagessen","Zum Nachmittagsimbiss"],"reason":"Die Einladung gilt der Mahlzeit am Abend."},{"id":"A1-18","skill":3,"zh":"Chönd Si mir bitte hälfe?","be":"Chöit Dihr mir bitte häufe?","task":"Was bezweckt die Frage?","options":["Um Hilfe bitten","Hilfe anbieten","Sich für Hilfe bedanken","Hilfe ablehnen"],"reason":"Die sprechende Person braucht selbst Unterstützung."},{"id":"A1-19","skill":3,"zh":"Merci vilmal für de Kafi!","be":"Merci viumau fürs Kafi!","task":"Was drückt die Person aus?","options":["Dank","Eine Bestellung","Eine Entschuldigung","Eine Einladung"],"reason":"Die Person bedankt sich für den Kaffee."},{"id":"A1-20","skill":3,"zh":"Ich mues jetzt gaa. Bis morn!","be":"I muess itz gah. Bis morn!","task":"Was passiert gerade?","options":["Jemand verabschiedet sich.","Jemand kommt an.","Jemand sagt für morgen ab.","Jemand stellt sich vor."],"reason":"Die Person geht und rechnet mit einem Wiedersehen am nächsten Tag."}]},"A2":{"topic":"Einkäufe und Termine","details":["Mahlzeiten und Mengen","Zahlen und Korrekturen","Reihenfolge und Verteilung","Nachfragen und Wünsche"],"items":[{"id":"A2-01","skill":0,"zh":"Zum Znüni nimm ich en Öpfel mit.","be":"Zum Znüni nime i ne Öpfu mit.","task":"Für welche Pause ist der Apfel gedacht?","options":["Für die Pause am Vormittag","Für die Mittagspause","Für die Pause am Nachmittag","Für die Pause am Abend"],"reason":"Die genannte Zwischenmahlzeit liegt zwischen Frühstück und Mittagessen."},{"id":"A2-02","skill":0,"zh":"Zum Zvieri git’s hüt Chueche.","be":"Zum Zvieri git’s hütt Chueche.","task":"Wann gibt es Kuchen?","options":["Am Nachmittag","Beim Frühstück","Um Mitternacht","Zum Mittagessen"],"reason":"Die genannte Zwischenmahlzeit fällt auf den Nachmittag."},{"id":"A2-03","skill":0,"zh":"Ich bruuche nume es bitzeli Milch.","be":"I bruuche nume e chly Miuch.","task":"Welche Menge ist gewünscht?","options":["Ein wenig","Eine ganze Flasche","So viel wie möglich","Genau die Hälfte"],"reason":"Gewünscht ist eine kleine, nicht genauer bestimmte Menge."},{"id":"A2-04","skill":0,"zh":"Ich wett de Chäs lieber am Stuck.","be":"I wett dr Chäs lieber am Stück.","task":"Wie soll der Käse verpackt werden?","options":["In einem Stück","In feinen Scheiben","Gerieben","In kleinen Würfeln"],"reason":"Der Käse soll ganz bleiben."},{"id":"A2-05","skill":0,"zh":"D Fläsche isch läär. Häsch na äini?","be":"D Fläsche isch läär. Hesch no eini?","task":"Was fehlt?","options":["Eine weitere Flasche","Ein grösseres Glas","Ein neuer Deckel","Eine leere Tasche"],"reason":"Die Person fragt nach einer weiteren Flasche, weil die erste leer ist."},{"id":"A2-06","skill":1,"zh":"Drüü Brot, bitte. Näi, wart, doch nume zwäi.","be":"Drü Brot, bitte. Nei, wart, doch nume zwöi.","task":"Wie viele Brote kommen in die Tasche?","options":["Zwei","Drei","Eines","Fünf"],"reason":"Die zweite Mengenangabe ersetzt die erste."},{"id":"A2-07","skill":1,"zh":"De Code isch sächs, föif, nüün.","be":"Dr Code isch sächs, füf, nün.","task":"Wie lautet der Code?","options":["659","569","695","956"],"reason":"Die Ziffern stehen in der Reihenfolge sechs, fünf, neun."},{"id":"A2-08","skill":1,"zh":"Ich ha am Friitig frei, am Samschtig schaff ich.","be":"I ha am Frytig frei, am Samschtig schaffe i.","task":"Wann arbeitet die Person laut Nachricht?","options":["Am Samstag","Am Freitag","An beiden Tagen","An keinem der beiden Tage"],"reason":"Für Freitag ist frei eingetragen und für Samstag Arbeit."},{"id":"A2-09","skill":1,"zh":"Mir träffed eus am Namittag am halbi föifi.","be":"Mir träffe üs am Namittag am haubi füfi.","task":"Wann ist das Treffen?","options":["16.30 Uhr","17.30 Uhr","16.15 Uhr","17.00 Uhr"],"reason":"Es fehlt noch eine halbe Stunde bis fünf Uhr nachmittags."},{"id":"A2-10","skill":1,"zh":"D Öpfel choschted drüü Franke s Kilo. D Bire vier.","be":"D Öpfu choschte drü Franke ds Kilo. D Bire vier.","task":"Was kostet ein Kilo Birnen?","options":["Vier Franken","Drei Franken","Sieben Franken","Ein Franken"],"reason":"Die zweite Preisangabe bezieht sich auf die Birnen."},{"id":"A2-11","skill":2,"zh":"Für d Suppe ha ich Rüebli und Härdöpfel. Chasch du na Salz mitbringe?","be":"Für d Suppe han i Rüebli u Härdöpfu. Chasch du no Sauz mitbringe?","task":"Was sollst du besorgen?","options":["Salz","Kartoffeln","Karotten","Eine fertige Suppe"],"reason":"Die beiden Gemüsesorten sind schon vorhanden."},{"id":"A2-12","skill":2,"zh":"Mir sind sächs. Vier händ scho es Billett.","be":"Mir si sächs. Vier hei scho nes Billet.","task":"Wie viele Personen brauchen noch eine Fahrkarte?","options":["Zwei","Vier","Sechs","Drei"],"reason":"Von den sechs Personen haben vier schon eine Karte."},{"id":"A2-13","skill":2,"zh":"Zerscht gang ich zur Poscht und nachher go poschte.","be":"Zersch gah i zur Poscht u nachhär ga ychoufe.","task":"Was passiert nach dem Postbesuch?","options":["Die Person geht einkaufen.","Die Person geht zur Arbeit.","Die Person geht nach Hause.","Die Person geht essen."],"reason":"Die Post ist das erste Ziel, der Einkauf folgt danach."},{"id":"A2-14","skill":2,"zh":"Ich ha d Brötli i zwäi Säckli taa. S chliine isch für dich, s grosse fürs Büro.","be":"I ha d Mütschli i zwöi Säckli ta. Ds chlyne isch für di, ds grosse fürs Büro.","task":"Welche Tüte ist für dich?","options":["Die kleine","Die grosse","Beide","Die aus dem Büro"],"reason":"Das kleinere der beiden Säckchen ist für die angesprochene Person."},{"id":"A2-15","skill":2,"zh":"D Lina bringt s Brot. Ich nimm de Chäs mit. D Lina hät au na Anke.","be":"D Lina bringt ds Brot. I nime dr Chäs mit. D Lina het ou no Anke.","task":"Was hat Lina ausser Brot noch?","options":["Butter","Käse","Milch","Eier"],"reason":"Der Käse kommt von der anderen Person. Lina hat zusätzlich Butter."},{"id":"A2-16","skill":3,"zh":"Chönnted Si mir das bitte na mal langsam säge?","be":"Chönntet Dihr mir das bitte no einisch langsam säge?","task":"Was wird erbeten?","options":["Eine langsamere Wiederholung","Eine schriftliche Bestellung","Eine kürzere Antwort","Eine Übersetzung"],"reason":"Die Person möchte dieselbe Aussage noch einmal und in ruhigerem Tempo hören."},{"id":"A2-17","skill":3,"zh":"Deet bim Fänschter wär na frei. Wänd Si deet sitze?","be":"Dert bim Fänschter wär no frei. Wöit Dihr dert sitze?","task":"Welche Wahl bietet der Service an?","options":["Einen Platz am Fenster","Einen Platz draussen","Einen Tisch für später","Ein anderes Zimmer"],"reason":"Die Person weist auf einen freien Platz hin und bietet ihn direkt an."},{"id":"A2-18","skill":3,"zh":"Chasch mer de Priis vo beidne zäme säge?","be":"Chasch mir dr Prys vo beidne zäme säge?","task":"Welche Auskunft wird gesucht?","options":["Der Gesamtpreis","Der Preis pro Kilo","Der Rabatt auf das zweite Stück","Der Preisunterschied"],"reason":"Gefragt ist, was beide Dinge zusammen kosten."},{"id":"A2-19","skill":3,"zh":"Am Morge gaats mer nöd. Wie wär’s nach em Zmittag?","be":"Am Morge geit’s mir nid. Wi wär’s nach em Zmittag?","task":"Wie soll der Termin geändert werden?","options":["Sich später am Tag treffen","Das Treffen ganz absagen","Sich zum Frühstück treffen","Vor dem Mittagessen kommen"],"reason":"Auf die Absage für den Morgen folgt ein anderer Zeitvorschlag."},{"id":"A2-20","skill":3,"zh":"Es Säckli bruuch ich käis, merci. Ich ha sälber äis debii.","be":"Es Säckli bruuche i keis, merci. I ha säuber eis derbi.","task":"Was möchte die Person?","options":["Auf eine Tüte verzichten","Noch eine Tüte kaufen","Die eigene Tüte zurückgeben","Alles in zwei Tüten aufteilen"],"reason":"Die Person lehnt das Angebot ab, weil sie selbst eine Tasche mitgebracht hat."}]},"B1":{"topic":"Absprachen im Alltag","details":["Wendungen auf Reisen und im Betrieb","Verbindliche Angaben im Gespräch","Änderungen und ihre Folgen","Vorschläge und Rückfragen"],"fragen":20},"B2":{"topic":"Arbeit und Wohnen","details":["Redewendungen im Berufsalltag","Fristen, Kosten und Ausnahmen","Bedingungen und Alternativen","Einwände und Verhandlungen"],"fragen":20},"C1":{"topic":"Zwischentöne im Beruf","details":["Bildhafte Wendungen im Kontext","Reichweite von Zusagen","Begründungen und Vorbehalte","Ironie und indirekte Bitten"],"fragen":20},"C2":{"topic":"Mehrdeutige Aussagen","details":["Doppelsinn und Bedeutungswechsel","Zitate und Einschränkungen","Indirekte Rede und Schlussfolgerungen","Verdeckte Kritik und Sprachwitz"],"fragen":20}},"layout":{"mark":{"x":48,"y":38,"width":240,"height":44,"scale":0.81,"shapes":[{"color":"E51824","commands":[{"op":"M","p":[0,0]},{"op":"L","p":[44,0]},{"op":"L","p":[44,44]},{"op":"L","p":[0,44]},{"op":"Z","p":[]}]},{"color":"FFFFFF","commands":[{"op":"M","p":[17.875,8.25]},{"op":"L","p":[26.125,8.25]},{"op":"L","p":[26.125,17.875]},{"op":"L","p":[35.75,17.875]},{"op":"L","p":[35.75,26.125]},{"op":"L","p":[26.125,26.125]},{"op":"L","p":[26.125,35.75]},{"op":"L","p":[17.875,35.75]},{"op":"L","p":[17.875,26.125]},{"op":"L","p":[8.25,26.125]},{"op":"L","p":[8.25,17.875]},{"op":"L","p":[17.875,17.875]},{"op":"Z","p":[]}]},{"color":"151515","commands":[{"op":"M","p":[53,26.7]},{"op":"L","p":[60.1,26.7]},{"op":"C","p":[60.5,30,62.8,31.6,66.3,31.6]},{"op":"C","p":[69.9,31.6,71.6,30.4,71.6,28.4]},{"op":"C","p":[71.6,26.1,69.7,25.7,64.3,24.4]},{"op":"C","p":[58.4,23.1,53.8,21.1,53.8,15.1]},{"op":"C","p":[53.8,9.7,58.6,6.1,65.7,6.1]},{"op":"C","p":[72.6,6.1,77.6,9.5,78.1,15.7]},{"op":"L","p":[71,15.7]},{"op":"C","p":[70.6,13.3,68.8,11.8,65.6,11.8]},{"op":"C","p":[62.7,11.8,61.1,12.8,61.1,14.7]},{"op":"C","p":[61.1,16.7,63.2,17.3,68.6,18.6]},{"op":"C","p":[75,20.1,79,22.1,79,28]},{"op":"C","p":[79,33.9,74.2,37.5,66.2,37.5]},{"op":"C","p":[58.1,37.5,53.5,33.8,53,26.7]},{"op":"Z","p":[]}]},{"color":"151515","commands":[{"op":"M","p":[78.5,14.6]},{"op":"L","p":[85.5,14.6]},{"op":"L","p":[89,28.5]},{"op":"L","p":[92.7,14.6]},{"op":"L","p":[98.4,14.6]},{"op":"L","p":[102.1,28.5]},{"op":"L","p":[105.6,14.6]},{"op":"L","p":[112.3,14.6]},{"op":"L","p":[105.8,36.9]},{"op":"L","p":[98.9,36.9]},{"op":"L","p":[95.4,24]},{"op":"L","p":[92,36.9]},{"op":"L","p":[85.1,36.9]},{"op":"Z","p":[]}]},{"color":"151515","commands":[{"op":"M","p":[114,14.6]},{"op":"L","p":[120.7,14.6]},{"op":"L","p":[120.7,36.9]},{"op":"L","p":[114,36.9]},{"op":"Z","p":[]},{"op":"M","p":[114,6.5]},{"op":"L","p":[120.7,6.5]},{"op":"L","p":[120.7,12.1]},{"op":"L","p":[114,12.1]},{"op":"Z","p":[]}]},{"color":"151515","commands":[{"op":"M","p":[122.5,29.9]},{"op":"L","p":[128.9,29.9]},{"op":"C","p":[129.2,31.9,130.7,32.9,133.2,32.9]},{"op":"C","p":[135.5,32.9,136.5,32.2,136.5,31]},{"op":"C","p":[136.5,29.5,134.8,29.2,131.3,28.5]},{"op":"C","p":[126.8,27.7,123.2,26.2,123.2,21.5]},{"op":"C","p":[123.2,16.8,127.2,14,132.7,14]},{"op":"C","p":[138.7,14,141.9,16.7,142.5,21.3]},{"op":"L","p":[136.1,21.3]},{"op":"C","p":[135.9,19.5,134.6,18.7,132.6,18.7]},{"op":"C","p":[130.6,18.7,129.6,19.4,129.6,20.6]},{"op":"C","p":[129.6,22,131.1,22.3,134.5,23]},{"op":"C","p":[139.6,24,143.1,25.3,143.1,30]},{"op":"C","p":[143.1,34.7,139.1,37.5,133.1,37.5]},{"op":"C","p":[126.9,37.5,122.9,34.6,122.5,29.9]},{"op":"Z","p":[]}]},{"color":"151515","commands":[{"op":"M","p":[144,29.9]},{"op":"L","p":[150.4,29.9]},{"op":"C","p":[150.7,31.9,152.2,32.9,154.7,32.9]},{"op":"C","p":[157,32.9,158,32.2,158,31]},{"op":"C","p":[158,29.5,156.3,29.2,152.8,28.5]},{"op":"C","p":[148.3,27.7,144.7,26.2,144.7,21.5]},{"op":"C","p":[144.7,16.8,148.7,14,154.2,14]},{"op":"C","p":[160.2,14,163.4,16.7,164,21.3]},{"op":"L","p":[157.6,21.3]},{"op":"C","p":[157.4,19.5,156.1,18.7,154.1,18.7]},{"op":"C","p":[152.1,18.7,151.1,19.4,151.1,20.6]},{"op":"C","p":[151.1,22,152.6,22.3,156,23]},{"op":"C","p":[161.1,24,164.6,25.3,164.6,30]},{"op":"C","p":[164.6,34.7,160.6,37.5,154.6,37.5]},{"op":"C","p":[148.4,37.5,144.4,34.6,144,29.9]},{"op":"Z","p":[]}]},{"color":"151515","commands":[{"op":"M","p":[161.2,6.7]},{"op":"L","p":[186.9,6.7]},{"op":"L","p":[186.9,12.8]},{"op":"L","p":[177.7,12.8]},{"op":"L","p":[177.7,36.9]},{"op":"L","p":[170.4,36.9]},{"op":"L","p":[170.4,12.8]},{"op":"L","p":[161.2,12.8]},{"op":"Z","p":[]}]},{"color":"151515","commands":[{"op":"M","p":[182,21.9]},{"op":"C","p":[182.4,17.1,186.4,14,192.8,14]},{"op":"C","p":[199.5,14,202.7,17,202.7,22.5]},{"op":"L","p":[202.7,36.9]},{"op":"L","p":[196.3,36.9]},{"op":"L","p":[196.3,34.5]},{"op":"C","p":[194.9,36.5,192.6,37.5,189.2,37.5]},{"op":"C","p":[184.5,37.5,181.3,34.7,181.3,30.6]},{"op":"C","p":[181.3,26.3,184.2,24.2,189.6,23.5]},{"op":"L","p":[196.1,22.6]},{"op":"L","p":[196.1,22.2]},{"op":"C","p":[196.1,20.1,194.9,19.1,192.6,19.1]},{"op":"C","p":[190.4,19.1,189.1,20,188.7,21.9]},{"op":"Z","p":[]},{"op":"M","p":[196.1,26.9]},{"op":"L","p":[191.8,27.6]},{"op":"C","p":[189.2,28,188,28.7,188,30.2]},{"op":"C","p":[188,31.9,189.1,32.7,191.1,32.7]},{"op":"C","p":[194,32.7,196.1,30.8,196.1,28.2]},{"op":"Z","p":[]}]},{"color":"151515","commands":[{"op":"M","p":[206,6.7]},{"op":"L","p":[212.7,6.7]},{"op":"L","p":[212.7,36.9]},{"op":"L","p":[206,36.9]},{"op":"Z","p":[]}]},{"color":"151515","commands":[{"op":"M","p":[216.2,6.7]},{"op":"L","p":[222.9,6.7]},{"op":"L","p":[222.9,22.8]},{"op":"L","p":[230.5,14.6]},{"op":"L","p":[238.7,14.6]},{"op":"L","p":[230.2,23.5]},{"op":"L","p":[239.8,36.9]},{"op":"L","p":[231.4,36.9]},{"op":"L","p":[225.7,28.1]},{"op":"L","p":[222.9,31.1]},{"op":"L","p":[222.9,36.9]},{"op":"L","p":[216.2,36.9]},{"op":"Z","p":[]}]}]}}},"Adventures":[{"id":"adv-a1-tee","level":"A1","title":"Tee für unterwegs","person":"Verkäuferin am Kiosk","goal":"Bestelle höflich einen Tee zum Mitnehmen, ohne Zucker.","nodes":{"a":{"line":{"zh":"Grüezi, was dörfs sii?","be":"Grüessech, was darfs sy?","de":"Guten Tag, was darf es sein?"},"choices":[{"say":{"zh":"Hoi, häsch grad en Tee für mich?","be":"Salü, hesch grad e Tee für mi?","de":"Hallo, hast du gerade einen Tee für mich?"},"next":"c","tip":"«Grüezi» und «Grüessech» sind hier förmliche Grüsse. Frag mit der Höflichkeitsform oder bestelle direkt mit «bitte».","good":false},{"say":{"zh":"Grüezi, en Tee, bitte.","be":"Grüessech, e Tee, bitte.","de":"Guten Tag, einen Tee, bitte."},"next":"b","tip":"Du grüsst zurück und bestellst mit «bitte». Das passt am Kiosk.","good":true}]},"b":{"line":{"zh":"Gärn. Für da oder zum Mitnäh?","be":"Gärn. Für hie oder zum Mitnäh?","de":"Gerne. Für hier oder zum Mitnehmen?"},"choices":[{"say":{"zh":"Zum Mitnäh, bitte.","be":"Zum Mitnäh, bitte.","de":"Zum Mitnehmen, bitte."},"next":"d","tip":"«Zum Mitnäh» reicht als Antwort auf diese Auswahlfrage.","good":true},{"say":{"zh":"Ich bliibe da am Fänschter, merci.","be":"I blybe hie am Fänschter, merci.","de":"Ich bleibe hier am Fenster, danke."},"next":"e","tip":"Damit bestellst du für hier. Gleich kannst du noch um einen Becher bitten.","good":false}]},"c":{"line":{"zh":"Ja, mir händ Tee. Trinked Si de da?","be":"Ja, mir hei Tee. Trinket Dihr dä hie?","de":"Ja, wir haben Tee. Trinken Sie ihn hier?"},"choices":[{"say":{"zh":"Ja, da.","be":"Ja, hie.","de":"Ja, hier."},"next":"e","tip":"Damit sagst du, dass du bleibst. Bitte gleich um einen Tee zum Mitnehmen.","good":false},{"say":{"zh":"Näi, zum Mitnäh, bitte.","be":"Nei, zum Mitnäh, bitte.","de":"Nein, zum Mitnehmen, bitte."},"next":"d","tip":"Du verneinst die Frage, sagst deinen Wunsch und wechselst zu einem höflichen Ton.","good":true}]},"d":{"line":{"zh":"En Tee im Becher. Wänd Si Zucker?","be":"E Tee im Becher. Weit Dihr Zucker?","de":"Einen Tee im Becher. Möchten Sie Zucker?"},"choices":[{"say":{"zh":"Ja, gärn. Aber nume es bitzeli, bitte.","be":"Ja, gärn. Aber nume chly, bitte.","de":"Ja, gern. Aber nur ein wenig, bitte."},"next":null,"tip":"Auch «ein wenig» bedeutet Zucker. Lehne mit «Nein, danke» ab.","good":false},{"say":{"zh":"Näi, merci. Ohni Zucker.","be":"Nei, merci. Ohni Zucker.","de":"Nein, danke. Ohne Zucker."},"next":null,"tip":"Du lehnst freundlich ab. Der Tee kommt ohne Zucker in den Becher.","good":true}]},"e":{"line":{"zh":"Dänn gib ich Ine e Tasse. Mit Zucker?","be":"De gib i Öich e Tasse. Mit Zucker?","de":"Dann gebe ich Ihnen eine Tasse. Mit Zucker?"},"choices":[{"say":{"zh":"Äxgüsi, doch zum Mitnäh. Ohni Zucker, bitte.","be":"Pardon, doch zum Mitnäh. Ohni Zucker, bitte.","de":"Entschuldigung, doch zum Mitnehmen. Ohne Zucker, bitte."},"next":null,"tip":"Mit «doch» korrigierst du deine Wahl. Die Verkäuferin kennt jetzt beide Wünsche.","good":true},{"say":{"zh":"Ohni Zucker. D Tasse isch guet, merci.","be":"Ohni Zucker. D Tasse isch guet, merci.","de":"Ohne Zucker. Die Tasse ist gut, danke."},"next":null,"tip":"Der Zucker ist geklärt. Ohne Korrektur bekommst du aber eine Tasse für hier.","good":false}]}}},{"id":"adv-a1-fenster","level":"A1","title":"Zwei Plätze am Fenster","person":"Mitreisender im Zug","wege":8},{"id":"adv-a1-badi","level":"A1","title":"Treffpunkt vor der Badi","person":"Freundin aus dem Sprachkurs","wege":8},{"id":"adv-a2-coiffeur","level":"A2","title":"Freitag beim Coiffeur","person":"Empfang im Coiffeursalon","wege":10},{"id":"adv-a2-kasse","level":"A2","title":"Ein Joghurt zu viel","person":"Kassiererin im Quartierladen","wege":12},{"id":"adv-a2-lieferung","level":"A2","title":"Das Paket kommt früher","person":"Paketbote am Telefon","wege":10},{"id":"adv-b1-zmittag","level":"B1","title":"Suppe statt Salat","person":"Gast am Mittagstisch","wege":26},{"id":"adv-b1-aula","level":"B1","title":"Der falsche Raum","person":"Kursleiterin am Telefon","wege":26},{"id":"adv-b1-einsatz","level":"B1","title":"Hilfe am Vereinsfest","person":"Kollegin vom Sportverein","wege":20},{"id":"adv-b2-blumen","level":"B2","title":"Sechs Sträusse fehlen","person":"Floristin am Telefon","wege":52},{"id":"adv-b2-anrede","level":"B2","title":"Plötzlich per Du","person":"Neue Kollegin in der Werkstatt","wege":20},{"id":"adv-b2-probe","level":"B2","title":"Der Bass geht durch die Decke","person":"Nachbar im Treppenhaus","wege":26},{"id":"adv-c1-stelle","level":"C1","title":"Die offene Stelle","person":"Kollege in der Kaffeepause","wege":26},{"id":"adv-c1-beschwerde","level":"C1","title":"Die verpasste Führung","person":"Besucherin am Museumsschalter","wege":26},{"id":"adv-c1-atelier","level":"C1","title":"Das Atelier am Samstag","person":"Vermieterin am Telefon","wege":26},{"id":"adv-c2-puenktlich","level":"C2","title":"«Schön, dass du auch kommst»","person":"Freund vor dem Konzert","wege":42},{"id":"adv-c2-zitat","level":"C2","title":"Ein Satz für das Quartierblatt","person":"Redaktorin am Telefon","wege":42},{"id":"adv-c2-fest","level":"C2","title":"«Du machst das doch so gut»","person":"Dein Bruder Tom","wege":42}],"voice":{"split":{"Heidi-1":[0,1.17,2.38,5.19,7.6],"Heidi-2":[0,1.2,2.27,5.02,7.36],"Dominic-tief-1":[0,1.35,2.58,5.29,7.84],"Dominic-tief-2":[0,1.3,2.46,5.2,7.76]},"bars":{"Heidi-1":[0.304,0.854,0.37,0.816,0.533,0.734,0.452,0.193,0.085,0.014,0.037,0.562,0.592,0.365,0.879,0.625,0.481,0.06,0.005,0.022,0.042,0.32,0.708,0.557,0.89,0.851,0.453,0.078,0.492,0.08,0.581,0.531,0.587,0.601,0.266,0.801,0.298,0.382,0.257,0.329,0.141,0.006,0.004,0.004,0.649,0.636,0.549,0.676,0.834,1,0.363,0.265,0.583,0.506,0.306,0.826,0.794,0.545,0.655,0.261,0.102,0.022],"Heidi-2":[0.171,0.833,0.448,0.686,0.668,0.623,0.572,0.298,0.057,0.059,0.011,0.456,0.339,0.575,0.865,0.584,0.485,0.106,0.006,0.024,0.043,0.052,0.521,0.696,0.517,0.911,0.559,0.093,0.522,0.133,0.522,0.58,0.552,0.635,0.413,0.602,0.213,0.393,0.284,0.294,0.201,0.008,0.005,0.005,0.719,0.494,0.548,0.636,0.788,1,0.503,0.133,0.436,0.349,0.295,0.825,0.697,0.447,0.78,0.261,0.075,0.019],"Dominic-tief-1":[0.397,1,0.902,0.273,0.988,0.513,0.85,0.524,0.23,0.256,0.076,0.161,0.845,0.547,0.766,0.835,0.685,0.628,0.392,0.069,0.026,0.022,0.674,0.872,0.489,0.91,0.813,0.433,0.639,0.484,0.729,0.743,0.75,0.685,0.577,0.52,0.484,0.28,0.111,0.307,0.08,0.02,0.021,0.737,0.806,0.689,0.808,0.921,0.824,0.469,0.775,0.697,0.41,0.8,0.606,0.835,0.727,0.791,0.612,0.244,0.039,0.004],"Dominic-tief-2":[0.397,0.976,0.812,0.313,1,0.561,0.783,0.469,0.302,0.228,0.057,0.701,0.765,0.797,0.86,0.808,0.572,0.667,0.168,0.033,0.02,0.424,0.829,0.805,0.756,0.791,0.806,0.224,0.723,0.227,0.799,0.814,0.795,0.632,0.564,0.458,0.527,0.301,0.269,0.274,0.044,0.017,0.018,0.856,0.743,0.698,0.807,0.879,0.854,0.721,0.712,0.783,0.274,0.769,0.719,0.83,0.876,0.539,0.561,0.273,0.314,0.037]},"phrases":{"Heidi-1":[[0.003,0.003,0.003,0.004,0.003,0.03,0.041,0.212,0.122,0.588,0.616,0.377,0.761,1,0.967,0.863,0.729,0.681,0.69,0.754,0.74,0.312,0.08,0.057,0.014,0.036,0.071,0.08,0.125,0.137,0.135,0.395,0.645,0.785,0.72,0.759,0.856,0.847,0.849,0.795,0.784,0.805,0.664,0.385,0.169,0.042,0.021,0.008,0.007,0.06,0.108,0.555,0.86,0.915,0.756,0.515,0.559,0.562,0.551,0.681,0.626,0.517,0.452,0.343,0.399,0.326,0.382,0.297,0.34,0.228,0.29,0.248,0.272,0.167,0.111,0.032,0.009,0.005,0.006,0.085,0.069,0.066,0.073,0.093,0.094,0.08,0.085,0.08,0.066,0.059,0.05,0.018,0.011,0.009,0.007,0.007],[0.007,0.006,0.005,0.003,0.003,0.004,0.003,0.005,0.005,0.02,0.069,0.017,0.013,0.035,0.44,0.639,0.639,0.644,0.562,0.312,0.398,0.46,0.442,0.329,0.196,0.046,0.015,0.018,0.074,0.089,0.591,0.857,0.813,0.7,0.31,0.086,0.03,0.022,0.013,0.025,0.144,0.554,0.447,0.283,0.53,0.816,1,0.919,0.901,0.857,0.83,0.795,0.648,0.414,0.56,0.587,0.567,0.617,0.592,0.54,0.538,0.557,0.682,0.728,0.565,0.408,0.491,0.341,0.307,0.26,0.19,0.112,0.094,0.099,0.045,0.012,0.01,0.008,0.007,0.005,0.005,0.005,0.005,0.005,0.005,0.004,0.004,0.004,0.004,0.004,0.004,0.005,0.024,0.02,0.009,0.012],[0.015,0.023,0.032,0.035,0.038,0.04,0.05,0.055,0.006,0.003,0.559,0.678,0.33,0.319,0.91,0.832,0.288,0.044,0.066,0.032,0.6,0.959,0.953,1,0.922,0.801,0.467,0.465,0.345,0.32,0.561,0.283,0.084,0.073,0.076,0.006,0.118,0.605,0.529,0.316,0.028,0.007,0.032,0.105,0.119,0.617,0.552,0.541,0.562,0.582,0.475,0.435,0.325,0.356,0.552,0.673,0.531,0.505,0.699,0.534,0.46,0.119,0.173,0.321,0.269,0.33,0.663,0.983,0.765,0.154,0.078,0.109,0.152,0.521,0.455,0.235,0.071,0.339,0.342,0.177,0.008,0.005,0.005,0.108,0.397,0.364,0.251,0.116,0.084,0.021,0.008,0.006,0.006,0.004,0.004,0.004],[0.004,0.004,0.004,0.004,0.004,0.004,0.004,0.004,0.006,0.181,0.409,0.705,0.83,0.921,0.538,0.217,0.114,0.063,0.093,0.529,0.735,0.384,0.114,0.1,0.725,0.715,0.62,0.559,0.581,0.707,0.716,0.84,1,0.969,0.93,0.879,0.789,0.649,0.368,0.272,0.181,0.173,0.077,0.007,0.042,0.008,0.346,0.563,0.625,0.519,0.487,0.38,0.183,0.475,0.521,0.478,0.478,0.354,0.158,0.246,0.261,0.244,0.245,0.212,0.867,0.983,0.837,0.77,0.65,0.572,0.734,0.775,0.712,0.404,0.025,0.016,0.092,0.719,0.794,0.455,0.35,0.317,0.302,0.223,0.064,0.009,0.039,0.136,0.088,0.067,0.06,0.034,0.018,0.005,0.003,0.003]],"Heidi-2":[[0.002,0.002,0.003,0.003,0.002,0.003,0.042,0.197,0.22,0.48,0.721,0.443,0.406,0.743,0.935,1,0.821,0.699,0.541,0.585,0.603,0.568,0.275,0.057,0.02,0.013,0.034,0.051,0.094,0.108,0.127,0.176,0.545,0.725,0.786,0.753,0.704,0.728,0.709,0.673,0.741,0.709,0.689,0.625,0.312,0.099,0.05,0.025,0.017,0.018,0.08,0.107,0.597,0.87,0.802,0.604,0.416,0.471,0.466,0.491,0.671,0.66,0.502,0.49,0.322,0.333,0.352,0.316,0.344,0.252,0.273,0.242,0.273,0.227,0.154,0.052,0.015,0.008,0.006,0.03,0.069,0.045,0.053,0.067,0.064,0.06,0.061,0.052,0.097,0.04,0.013,0.011,0.009,0.01,0.009,0.009],[0.006,0.004,0.003,0.003,0.003,0.003,0.003,0.005,0.021,0.014,0.005,0.003,0.002,0.082,0.278,0.622,0.539,0.611,0.539,0.307,0.349,0.489,0.505,0.348,0.247,0.088,0.034,0.026,0.014,0.025,0.093,0.205,0.786,0.815,0.74,0.603,0.257,0.117,0.028,0.019,0.015,0.013,0.029,0.149,0.73,0.75,1,0.983,0.937,0.914,0.889,0.814,0.714,0.615,0.474,0.496,0.512,0.52,0.537,0.508,0.497,0.502,0.46,0.495,0.55,0.606,0.616,0.397,0.415,0.302,0.313,0.25,0.294,0.136,0.155,0.156,0.132,0.069,0.027,0.015,0.011,0.006,0.007,0.005,0.004,0.005,0.004,0.004,0.004,0.004,0.004,0.004,0.004,0.005,0.011,0.032],[0.023,0.016,0.023,0.028,0.034,0.039,0.041,0.059,0.076,0.04,0.003,0.013,0.557,0.661,0.395,0.358,0.596,0.964,0.648,0.123,0.064,0.065,0.047,0.65,1,0.99,0.89,0.852,0.479,0.522,0.569,0.64,0.419,0.082,0.077,0.069,0.016,0.06,0.412,0.709,0.54,0.177,0.03,0.014,0.069,0.121,0.105,0.708,0.567,0.576,0.671,0.632,0.411,0.44,0.419,0.517,0.608,0.689,0.484,0.603,0.698,0.68,0.524,0.093,0.263,0.285,0.272,0.293,0.747,0.761,0.188,0.113,0.107,0.219,0.543,0.439,0.204,0.105,0.373,0.346,0.18,0.007,0.004,0.004,0.076,0.401,0.399,0.22,0.069,0.044,0.017,0.009,0.007,0.005,0.005,0.005],[0.004,0.003,0.004,0.004,0.004,0.004,0.004,0.004,0.016,0.318,0.551,0.801,0.749,0.696,0.459,0.228,0.105,0.062,0.08,0.444,0.72,0.41,0.122,0.085,0.503,0.676,0.61,0.57,0.524,0.59,0.661,0.695,0.933,0.87,0.871,0.864,0.845,0.762,0.509,0.46,0.329,0.194,0.089,0.011,0.007,0.004,0.137,0.353,0.406,0.418,0.344,0.343,0.279,0.196,0.311,0.357,0.311,0.306,0.333,0.181,0.153,0.193,0.205,0.212,0.461,0.972,1,0.785,0.449,0.406,0.441,0.628,0.56,0.169,0.021,0.014,0.267,0.809,0.839,0.636,0.439,0.366,0.312,0.18,0.027,0.006,0.012,0.099,0.059,0.047,0.041,0.03,0.014,0.005,0.003,0.003]],"Dominic-tief-1":[[0.003,0.003,0.003,0.003,0.003,0.01,0.027,0.255,0.596,0.572,0.508,0.703,0.66,0.741,1,0.711,0.584,0.779,0.76,0.741,0.63,0.577,0.582,0.716,0.701,0.616,0.364,0.18,0.137,0.125,0.102,0.139,0.202,0.196,0.291,0.248,0.791,0.649,0.667,0.511,0.519,0.786,0.892,0.761,0.66,0.536,0.486,0.499,0.23,0.184,0.204,0.18,0.204,0.301,0.607,0.808,0.609,0.465,0.584,0.671,0.574,0.581,0.503,0.505,0.458,0.442,0.323,0.402,0.336,0.255,0.234,0.157,0.26,0.233,0.127,0.157,0.107,0.041,0.05,0.135,0.12,0.166,0.177,0.208,0.213,0.186,0.168,0.242,0.122,0.08,0.073,0.057,0.061,0.052,0.056,0.048],[0.045,0.039,0.036,0.03,0.029,0.031,0.041,0.096,0.213,0.099,0.098,0.045,0.035,0.021,0.017,0.037,0.47,1,0.507,0.527,0.526,0.538,0.503,0.381,0.501,0.511,0.481,0.358,0.156,0.124,0.105,0.087,0.061,0.216,0.746,0.673,0.567,0.618,0.52,0.274,0.219,0.217,0.158,0.586,0.765,0.682,0.525,0.443,0.458,0.435,0.559,0.464,0.448,0.645,0.504,0.59,0.536,0.484,0.311,0.168,0.155,0.136,0.106,0.098,0.072,0.056,0.138,0.589,0.434,0.472,0.641,0.42,0.388,0.204,0.417,0.15,0.297,0.129,0.219,0.078,0.099,0.085,0.069,0.057,0.049,0.049,0.047,0.035,0.028,0.026,0.027,0.022,0.022,0.021,0.022,0.015],[0.022,0.018,0.017,0.019,0.016,0.021,0.018,0.027,0.077,0.048,0.875,0.678,0.481,0.453,1,0.772,0.685,0.343,0.278,0.263,0.12,0.791,0.94,0.762,0.674,0.699,0.566,0.663,0.769,0.698,0.431,0.228,0.191,0.206,0.077,0.062,0.46,0.741,0.72,0.546,0.239,0.138,0.117,0.143,0.236,0.456,0.976,0.524,0.659,0.654,0.597,0.672,0.716,0.664,0.674,0.53,0.432,0.725,0.6,0.595,0.255,0.153,0.655,0.506,0.412,0.467,0.504,0.502,0.39,0.282,0.187,0.308,0.58,0.431,0.186,0.075,0.282,0.303,0.213,0.101,0.056,0.04,0.044,0.245,0.351,0.279,0.116,0.113,0.109,0.038,0.025,0.018,0.017,0.017,0.018,0.017],[0.02,0.017,0.019,0.018,0.019,0.019,0.022,0.087,0.752,0.931,0.856,0.805,0.828,0.512,0.455,0.186,0.241,0.843,0.777,0.378,0.244,0.922,0.776,0.745,0.617,0.741,0.875,0.903,0.823,0.789,0.699,0.813,0.641,0.742,0.553,0.557,0.344,0.12,0.058,0.271,0.575,0.88,0.787,0.709,0.598,0.734,0.682,0.406,0.29,0.27,0.191,0.277,0.544,0.847,0.643,0.787,0.654,0.498,0.46,0.554,0.606,0.561,0.469,0.928,0.828,0.688,0.591,0.574,0.727,0.786,0.671,0.272,0.196,0.158,1,0.775,0.63,0.54,0.605,0.649,0.47,0.255,0.132,0.102,0.348,0.154,0.088,0.033,0.016,0.005,0.004,0.004,0.004,0.004,0.004,0.004]],"Dominic-tief-2":[[0.007,0.017,0.029,0.382,0.355,0.326,0.354,0.384,0.294,0.846,0.598,0.706,0.909,0.809,0.66,0.698,0.758,0.702,0.754,0.616,0.653,0.612,0.67,0.593,0.714,0.719,0.503,0.191,0.168,0.176,0.159,0.167,0.22,0.223,0.281,0.306,0.372,1,0.831,0.736,0.772,0.749,0.717,0.803,0.653,0.661,0.642,0.65,0.348,0.139,0.227,0.236,0.23,0.213,0.394,0.69,0.806,0.597,0.591,0.38,0.532,0.686,0.535,0.576,0.48,0.476,0.462,0.202,0.38,0.427,0.404,0.192,0.278,0.133,0.366,0.305,0.15,0.203,0.103,0.079,0.17,0.193,0.242,0.276,0.227,0.186,0.164,0.136,0.178,0.159,0.082,0.067,0.052,0.065,0.046,0.037],[0.032,0.031,0.034,0.04,0.038,0.029,0.041,0.202,0.182,0.057,0.064,0.037,0.031,0.019,0.094,1,0.704,0.634,0.659,0.592,0.611,0.493,0.417,0.504,0.386,0.332,0.135,0.109,0.124,0.104,0.095,0.812,0.842,0.547,0.564,0.576,0.376,0.303,0.215,0.197,0.566,0.947,0.82,0.535,0.464,0.449,0.509,0.484,0.568,0.487,0.751,0.671,0.649,0.614,0.59,0.338,0.188,0.196,0.159,0.145,0.158,0.139,0.121,0.104,0.084,0.061,0.662,0.691,0.422,0.737,0.569,0.527,0.476,0.283,0.361,0.353,0.147,0.161,0.202,0.161,0.197,0.14,0.09,0.079,0.06,0.046,0.042,0.041,0.029,0.031,0.026,0.022,0.024,0.023,0.019,0.018],[0.024,0.023,0.017,0.014,0.017,0.016,0.033,0.042,0.021,0.068,0.95,0.79,0.592,0.486,0.456,0.896,0.738,0.627,0.239,0.28,0.306,0.14,0.734,1,0.669,0.639,0.669,0.603,0.653,0.724,0.777,0.609,0.281,0.207,0.222,0.09,0.068,0.471,0.737,0.722,0.508,0.24,0.146,0.142,0.17,0.264,0.705,0.921,0.465,0.624,0.665,0.708,0.675,0.664,0.755,0.613,0.448,0.763,0.685,0.709,0.497,0.258,0.452,0.517,0.41,0.445,0.51,0.527,0.447,0.315,0.18,0.301,0.493,0.601,0.33,0.143,0.235,0.325,0.288,0.119,0.054,0.047,0.034,0.205,0.356,0.331,0.239,0.146,0.125,0.059,0.037,0.026,0.017,0.016,0.015,0.014],[0.014,0.013,0.015,0.014,0.013,0.016,0.026,0.061,0.739,0.878,0.819,0.878,0.713,0.809,0.426,0.277,0.18,0.225,0.516,0.91,0.577,0.313,0.329,1,0.752,0.685,0.75,0.723,0.801,0.776,0.88,0.788,0.659,0.758,0.66,0.821,0.618,0.606,0.513,0.352,0.128,0.051,0.534,0.93,0.801,0.717,0.704,0.675,0.551,0.358,0.222,0.249,0.111,0.061,0.041,0.779,0.794,0.667,0.711,0.55,0.412,0.692,0.731,0.719,0.658,0.668,0.783,0.79,0.746,0.743,0.678,0.831,0.776,0.663,0.378,0.147,0.095,0.147,0.624,0.587,0.426,0.383,0.17,0.285,0.243,0.14,0.05,0.088,0.46,0.147,0.092,0.061,0.028,0.014,0.007,0.004]]}},"offline":true,"version":1,"media":{"Speech.png":"medien/speech.webp","Uetliberg.jpg":"uetliberg.webp","Rigi.jpg":"rigi.webp","Saentis.jpg":"saentis.webp","Titlis.jpg":"titlis.webp","Jungfrau.jpg":"jungfrau.webp","Peak.jpg":"peak.webp","Zurich.jpg":"zurich.webp","Bern.jpg":"bern.webp","Bakery.jpg":"bakery.webp","North.jpg":"north.webp","Dusk.jpg":"dusk.webp","Heidi-1.mp3":"medien/heidi-1.mp3","Heidi-2.mp3":"medien/heidi-2.mp3","Dominic-tief-1.mp3":"medien/dominic-tief-1.mp3","Dominic-tief-2.mp3":"medien/dominic-tief-2.mp3","be-g01.mp3":"medien/be-g01.mp3","be-g02.mp3":"medien/be-g02.mp3","be-g05.mp3":"medien/be-g05.mp3","be-g09.mp3":"medien/be-g09.mp3","be-g12.mp3":"medien/be-g12.mp3","zh-g01.mp3":"medien/zh-g01.mp3","zh-g02.mp3":"medien/zh-g02.mp3","zh-g05.mp3":"medien/zh-g05.mp3","zh-g09.mp3":"medien/zh-g09.mp3","zh-g12.mp3":"medien/zh-g12.mp3","abzeichen.wav":"medien/abzeichen.mp3","aufgabe.wav":"medien/aufgabe.mp3","feuer.wav":"medien/feuer.mp3","hoehe.wav":"medien/hoehe.mp3","knall.wav":"medien/knall.mp3","premium.wav":"medien/premium.mp3","rakete.wav":"medien/rakete.mp3","retry.wav":"medien/retry.mp3","retry2.wav":"medien/retry2.mp3","ruhe.wav":"medien/ruhe.mp3","runde.wav":"medien/runde.mp3","stage.wav":"medien/stage.mp3","summit.wav":"medien/summit.mp3","ton1.wav":"medien/ton1.mp3","ton10.wav":"medien/ton10.mp3","ton2.wav":"medien/ton2.mp3","ton3.wav":"medien/ton3.mp3","ton4.wav":"medien/ton4.mp3","ton5.wav":"medien/ton5.mp3","ton6.wav":"medien/ton6.mp3","ton7.wav":"medien/ton7.mp3","ton8.wav":"medien/ton8.mp3","ton9.wav":"medien/ton9.mp3","ziel.wav":"medien/ziel.mp3","Morning.jpg":"morning.webp","PrintA1.jpg":"printa1.webp","PrintA2.jpg":"printa2.webp","PrintB1.jpg":"printb1.webp","PrintB2.jpg":"printb2.webp","PrintC1.jpg":"printc1.webp","PrintC2.jpg":"printc2.webp"}};
let webNr=0;
const webLeer=()=>{let t='…',n=++webNr;for(;n;n=Math.floor(n/4))t+='\u200b\u200c\u2060\u2063'[n%4];return t};
const webZwei=nur=>nur?{[nur]:webLeer()}:{zh:webLeer(),be:webLeer()},webDrei=nur=>({de:webLeer(),...webZwei(nur)});
const webMal=(n,f)=>Array.from({length:n},(_,i)=>f(i));
D.Course=D.Course.map(s=>s.karten?{title:s.title,cards:s.karten.map(id=>({id,...webDrei(),example:webZwei()})),...s.regal?{shelf:s.regal.map(id=>({id,...webDrei(),example:webZwei()}))}:{}}:s);
D.Scenes=D.Scenes.map(s=>s.titel?{level:s.level,...webZwei(),sources:[],de:[s.titel,...webMal(s.fragen,webLeer)]}:s);
D.Encounters=D.Encounters.map(s=>s.runden?{name:s.name,icon:s.icon,goal:webLeer(),tip:webLeer(),turns:webMal(s.runden,()=>({partner:webZwei(),answer:webZwei(),other:webZwei(),repair:webZwei()})),end:webZwei(),sources:[]}:s);
D.Speaking=D.Speaking.map(s=>s.runden?{chapter:s.chapter,id:s.id,skill:s.skill,turns:webMal(s.runden,()=>({prompt:webZwei(),example:webZwei(),directions:{de:webLeer()}}))}:s);
D.Everyday=D.Everyday.map(u=>{
if(!u.karten)return u;
const saetze=webMal(u.karten,()=>webDrei(u.nur)),paare=(u.paare||'0,0,2,2,4,4,6,6,8,8').split(',');
return {id:u.id,level:u.level,topic:u.topic,task:webLeer(),partner:webZwei(u.nur),reply:webZwei(u.nur),cards:webMal(u.karten,i=>({id:'w-'+u.id+'-'+String(i+1).padStart(2,'0'),...webDrei(u.nur),example:saetze[paare[i]??i]}))}
});
D.Adventures=D.Adventures.map(s=>s.wege?{id:s.id,level:s.level,title:s.title,person:s.person,goal:webLeer(),nodes:{a:{line:webDrei(),choices:webMal(s.wege,()=>({say:webDrei(),tip:webLeer(),next:null,good:false}))}}}:s);
for(const s of Object.values(D.Assessment.stages))if(s.fragen)s.items=webMal(s.fragen,i=>({id:'leer-'+i,skill:i%4,...webZwei(),task:webLeer(),options:webMal(4,webLeer),reason:webLeer()}));
{const gross=Math.min(innerWidth,520)*devicePixelRatio>800;for(const [k,f] of Object.entries(D.media))if(!f.includes('/'))D.media[k]='medien/'+f.replace('.webp','-'+(gross?k==='Peak.jpg'?2200:1200:760)+'.webp')}
D.store=document.documentElement.dataset.store||'';
if(!matchMedia('(pointer:coarse)').matches)try{Object.defineProperty(navigator,'vibrate',{value:undefined,configurable:true})}catch{}

const $=q=>document.querySelector(q),all=q=>[...document.querySelectorAll(q)];
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const codes=D.Mountains.map(x=>x.code.toLowerCase()),clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const levels=['A1','A2','B1','B2','C1','C2'],names=['Züri','Bärn'],dialects=['zh','be'];
const images=['#d8e6e4','#dddfe6','#d9e5ee','#dbe2e8','#d7deeb','#ebdfe0'];
const svg={
target:'M2 12h4m12 0h4M12 2v4m0 12v4m8-10a8 8 0 1 1-16 0 8 8 0 0 1 16 0m-6 0a2 2 0 1 1-4 0 2 2 0 1 1 4 0',
rise:'M2 17h20M5 21h14M6.5 17a5.5 5.5 0 1 1 11 0M12 3v4M4 8l2 2m12 0 2-2',
palette:'M21.5 10c0-4-4.5-7.7-9.5-7.7A9.9 9.9 0 1 0 12 22c2 0 2.6-1.5 1.7-3.2-1.1-2.1.3-3.6 2.9-3.6 3.4 0 4.9-2.6 4.9-5.2ZM6 13.8v-.1M8 8.4v-.1m5-1.8v-.1m4.5 3.4v-.1',
mix:'M3 6h3c6 0 6 12 12 12h3m-3-3 3 3-3 3M3 18h3c2.8 0 4.3-2 5-3m2-6c1.4-2.2 2.5-3 5-3h3m-3-3 3 3-3 3',
chart:'M4 21V13m5 8V8m5 13V3m5 18V11',
cert:'M12 15.5a6.5 6.5 0 1 1 0-13 6.5 6.5 0 1 1 0 13ZM8 14l-2 8 6-3 6 3-2-8M9.5 9.3l1.6 1.6L15 7',
mute:'M11 4 5.7 9H2v6h3.7l5.3 5zM16 9l6 6m0-6-6 6',
back:'M15.5 4.5 8 12l7.5 7.5',next:'M8.5 4.5 16 12l-7.5 7.5',down:'M5 9l7 7 7-7',close:'M5 5l14 14M5 19 19 5',
full:'M4 9V4h5m6 0h5v5M4 15v5h5m6 0h5v-5',small:'M9 4v5H4m11-5v5h5M4 15h5v5m6 0v-5h5',
info:'M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0M12 11v6m0-10v.3',plus:'M5 12h14M12 5v14',
check:'m4 13 5 5L20 6',done:'M21.9 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0M7.5 12l3.2 3.5 6-6.5',
tour:'M2 19 10 5l4 7 3-5 5 12H2ZM6.5 11l3 1.5L12 10M11 19l3-7',map:'M2 6l7-3 6 3 7-3v15l-7 3-6-3-7 3zM9 3v15m6-12v15',
practice:'M7 7 3 3 1 5l4 4m12 8 4 4 2-2-4-4M4 12l8-8m0 16 8-8M6 10l8 8m-4-12 8 8',
brain:'M3.5 9a9 9 0 0 1 17 0M3.5 15a9 9 0 0 0 17 0M2 5l1 5 5-1m8 6 5-1 1 5M10 12h4',
book:'M12 6C9 4 6 3.7 2 4.6v14C6 17.6 9 18 12 20c3-2 6-2.4 10-1.4v-14C18 3.7 15 4 12 6ZM12 6v14',
word:'M5 5V3h14v2M5 1.5h14M3 8h18v13H3zM9 17l3-6 3 6m-5-2h4',
pass:'M2 5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v4a3 3 0 0 0 0 6v4a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2v-4a3 3 0 0 0 0-6ZM15.5 4v2m0 5v2m0 5v2M6 12h6m-3-3v6',
talk:'M16 11c0 3.6-3.2 6-7.1 6-.8 0-1.6-.1-2.3-.3L2 19l1-4.5C2.4 13.5 2 12.3 2 11c0-4 3.4-6.5 7-6.5 4 0 7 2.6 7 6.5ZM13 17.7c1.2.6 2.5.8 4 .5l4 2.1-.8-3.6a5.8 5.8 0 0 0 1.3-4c0-2-1.4-4.1-3.2-4.7',
mic:'M8.5 6a3.5 3.5 0 1 1 7 0v6a3.5 3.5 0 0 1-7 0ZM5 11v1a7 7 0 0 0 14 0v-1M12 19v3',
sound:'M2.5 10v4m4-8v12m3.8-15v18m4-13v8m3.8-12v16m3.6-11v6',
phones:'M3 16v-5a9 9 0 1 1 18 0v5M3 13a2 2 0 0 1 2-2h1a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2ZM16 13a2 2 0 0 1 2-2h1a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2Z',
bookmark:'M5 4a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1v17l-7-5-7 5Z',
list:'M8 5h13M8 12h13M8 19h13M3 5h.2M3 12h.2M3 19h.2',
search:'M18 10a8 8 0 1 1-16 0 8 8 0 0 1 16 0m-2 6 6 6',
play:'M7 4 20 12 7 20Z',stop:'M6 6h12v12H6Z',pause:'M8 5v14m8-14v14',
swap:'M3 8h17l-5-5M21 16H4l5 5',star:'m12 2 3 6.7 7 .6-5.4 4.9 1.8 7-6.4-3.7-6.4 3.7 1.8-7L2 9.3l7-.6Z',
flag:'M5 22V4c4-5 9 4 16-1v11c-7 5-12-4-16 1',cal:'M5 5h14q2 0 2 2v12q0 2-2 2H5q-2 0-2-2V7q0-2 2-2M3 10h18m-5-8v5M8 2v5m0 8 3 3 5-5',
fire:'M13.4 2c1 6.4-5.6 6.6-4.8 12-2.1-1.4-2.7-3.6-2.5-5.4-2 2.1-3.2 4.4-2.5 7.5C4.5 20 8 22 12 22c5 0 8-3.8 8-8.1 0-5.6-3.6-10-6.6-11.9Z',
turn:'M3 8V3m0 5h5m-5 0a9.2 9.2 0 1 1 .7 9',hint:'M9 17c0-3-4-4-4-8a7 7 0 0 1 14 0c0 4-4 5-4 8Zm0 4h6',
};
function ico(k,n=23,solid=false){return `<svg aria-hidden="true" class="ico" width="${n}" height="${n}" viewBox="0 0 24 24"><path d="${svg[k]}" ${solid?'fill="currentColor"':''}/></svg>`}
const btn=(a,label,cls='',alt='')=>`<button data-do="${esc(a)}" class="${cls}" ${alt?'aria-label="'+esc(alt)+'"':''}>${label}</button>`;
const round=(a,k,t)=>btn(a,ico(k,21),'round',t),primary=(a,t)=>btn(a,t,'main');
const top=(title='',right='',left=round('back','back','Zurück'))=>`<div class="topline">${left}<strong>${title}</strong>${right||'<span class="filler"></span>'}</div>`;
const flag='<i class="flag" aria-hidden="true"></i>';
const germanFlag='<i class="germanFlag" aria-hidden="true"></i>';
const streakBtn=()=>{const s=streakInfo();return btn('tag',ico('fire',19,s.done)+s.now,'pill streakBtn'+(s.done?' alight':''),'Lernserie, '+countDays(s.now)+(s.done?', heute geübt':''))};
const navTabs=[['home','tour','Wanderung'],['woerter','book','Wörter'],['fortschritt','chart','Fortschritt']];
const statusPills=()=>miniGoals()+streakBtn();
const nav=(key)=>`<div class="nav" role="navigation" aria-label="Hauptmenü">${navTabs.map(([a,k,t])=>btn(a,ico(k,22)+t,a===key?'selected':'')).join('')}</div>`;
const entry=(a,head,sub,icon,trail='')=>btn(a,`${icon?ico(icon,23):''}<span class="stretch"><b>${head}</b>${sub?'<small>'+sub+'</small>':''}</span>${trail||ico('next',16)}`,'item');
const labMode=new URLSearchParams(location.search).has('lab');
const KEY=new URLSearchParams(location.search).get('lab')==='2'?'swisstalk-sandbox-v1':labMode?'swisstalk-practice-v1':'swisstalk-website';
function getSaved_app(){try{return JSON.parse(localStorage.getItem(KEY))||{}}catch{return {}}}
const mem=getSaved();let muted=mem.mute??false;
let dialect=mem.dialect==='be'?'be':'zh',peak=clamp(mem.peak|0,0,5),place='start',trail=[],toastId,slide=0;
let today=()=>{let t=new Date();return Math.floor(Date.UTC(t.getFullYear(),t.getMonth(),t.getDate())/86400000)};
function longName(){return dialect==='be'?'Berndeutsch':'Zürichdeutsch'}
function book(){
let b=mem[dialect]??={};b.done??={};b.recall??={};b.saved??=[];b.days??={};b.misses??=[];b.speaking??={};b.quiz??={};b.tours??=[0,0,0,0,0,0];return b;
}
function storeIt(){
mem.dialect=dialect;mem.peak=peak;book().peak=peak;mem.mute=muted;
persist()
}
function persist(){
try{localStorage.setItem(KEY,JSON.stringify(mem))}catch{note('Dieser Browser speichert deinen Stand nur bis zum Schliessen.')}
}
function title(ch){return D.Scenes[ch].de[0]}
function altitude(p){return String(p.height).replace(/(\d)(\d{3})$/,'$1’$2')+' m'}
function locationName(){return dialect==='zh'?'Züri':'Bärn'}
const coreWords=D.Course.flatMap((c,i)=>[...c.cards,...(c.shelf||[])].map(p=>({...p,chapter:i})));
const shots=D.Mountains.map(p=>D.media[p.name+'.jpg']);
let pendingClimb=null;
const homeTab=()=>codes[peak], own=()=>D.Mountains[peak], other=()=>dialect==='zh'?'be':'zh';
function streak(){return streakInfo().now}
function actions(){
const last=cat[peak].length,left=typeof questsLeft==='function'?questsLeft():null;
const half=(a,value,name)=>btn(a,`<strong>${value}</strong><small>${name}</small>`,'',value+' '+name);
return `<div class="twoWays">${half('etappen',climbOpen(peak)||progress()?Math.min(stageIndex()+1,last)+' von '+last:String(last),'Etappen')}${half(left===null?'daily':'quests',left===null?'Heute':left?left+' offen':'Erledigt','Aufgaben')}</div>`
}
const dialectBtn=()=>btn('settings',flag+locationName(),'pill','Einstellungen · '+longName());
const optionsSheet=()=>settingShow(true);
const routeForm=[
{legs:5,foot:[262,468],edge:[[468,88,292],[440,92,300],[405,104,298],[372,122,280],[348,158,258],[334,186,224]]},
{legs:6,foot:[270,473],edge:[[473,78,296],[440,84,306],[405,100,298],[372,126,272],[348,158,240],[334,182,218]]},
{legs:8,foot:[281,481],edge:[[481,84,296],[445,86,302],[408,100,290],[376,130,262],[352,160,236],[336,184,220]]},
{legs:9,foot:[108,486],edge:[[486,82,306],[445,84,314],[408,94,308],[374,120,284],[350,152,252],[335,182,224]]},
{legs:11,foot:[288,491],edge:[[491,74,312],[450,76,318],[412,88,302],[380,108,272],[356,134,246],[340,164,228],[333,186,218]]},
{legs:13,foot:[292,495],edge:[[495,70,322],[468,84,312],[444,106,292],[420,126,272],[398,144,256],[376,160,242],[356,174,230],[340,188,218]]}
];
const wideForm={legs:[8,9,11,12,14,15],edge:[[566,66,322],[470,72,324],[370,88,306],[260,112,286],[170,142,262],[118,176,238]]};
const uneven=(n,k)=>{const v=Math.sin((n+1)*12.9898+(k+peak)*4.1414)*43758.5453;return v-Math.floor(v)};
const routeSet=new Map();
function routeLine(parts){
const xy=[[...parts[0][0],0]];
for(const [a,b,c,e] of parts)for(let j=1;j<=28;j++){
const t=j/28,s=1-t,[px,py]=[0,1].map(i=>s*s*s*a[i]+3*s*s*t*b[i]+3*s*t*t*c[i]+t*t*t*e[i]),[x,y,len]=xy.at(-1);
xy.push([px,py,len+Math.hypot(px-x,py-y)])
}
const length=xy.at(-1)[2];
const at=t=>{
const value=length*clamp(t,0,1);
let l=0,r=xy.length-1;
while(l+1<r){const j=(l+r)>>1;if(xy[j][2]<value)l=j;else r=j}
const a=xy[l],b=xy[r],part=(value-a[2])/(b[2]-a[2]||1);
return [0,1].map(i=>+(a[i]+(b[i]-a[i])*part).toFixed(2))
};
const r=p=>p.map(v=>+v.toFixed(1)).join(' ');
return {at,length,d:'M'+r(parts[0][0])+parts.map(([,b,c,e])=>'C'+r(b)+' '+r(c)+' '+r(e)).join('')}
}
function ribbonMap(full=false){
const raised=full?0:(!climbOpen(peak)&&progress()<total())+!!$('#case')?.classList.contains('short'),count=cat[peak].length,key=[peak,count,full,raised].join();
if(!routeSet.has(key)){
const form=routeForm[peak],legs=Math.max(full?wideForm.legs[peak]:form.legs,Math.round(count*(full?.13:.09))),edge=full?wideForm.edge:form.edge,[tx,ty]=full?[206,89]:[203,325];
let [fx,fy]=full?[form.foot[0]>200?256:150,560]:form.foot;if(raised)fy=Math.min(fy,raised>1?456:470);
const side=(y,s)=>{
const above=edge.findIndex(e=>e[0]<=y),n=above<0?edge.length-1:Math.max(1,above),[a,b]=[edge[n-1],edge[n]],t=clamp((a[0]-y)/(a[0]-b[0]),0,1),k=s<0?1:2;
return a[k]+(b[k]-a[k])*t
};
const share=Array.from({length:legs},(_,n)=>(full?n===legs-1?1.45:1.16-.32*n/(legs-1):raised&&legs>9?1.14-.28*n/(legs-1):1.34-.68*n/(legs-1))*(.9+.2*uneven(n,1))),sum=share.reduce((a,b)=>a+b);
let y=fy,s=fx>200?-1:1;const turns=[];
for(let n=0;n<legs-1;n++){
y-=share[n]*(fy-ty)/sum;
const gap=.25*(fy-ty)/sum*Math.min(share[n],share[n+1]),mid=(side(y,-1)+side(y,1))/2,x=side(y,s);
turns.push([x+(mid-x)*.34*uneven(n,2)-s*gap*1.1,y,gap,s]);s=-s
}
let from=[fx,fy];const parts=[];
for(const [x,y,gap,s] of turns){
const low=[x,y+gap],high=[x,y-gap],dx=low[0]-from[0],out=x+s*gap*1.5;
parts.push([from,[from[0]+dx*.3,from[1]-(from[1]-low[1])*.1],[low[0]-dx*.3,low[1]+(from[1]-low[1])*.1],low],[low,[out,low[1]],[out,high[1]],high]);from=high
}
parts.push([from,[from[0]+(tx-from[0])*.62,from[1]],[tx,ty+(from[1]-ty)*.55],[tx,ty]]);
routeSet.set(key,routeLine(parts))
}
return routeSet.get(key)
}
function trailWalker(){
return `<svg class="trailWalker" aria-hidden="true" viewBox="0 0 56 62" fill="none" stroke-linecap="round" stroke-linejoin="round">
 <ellipse cx="27" cy="57" rx="16" ry="3" fill="#0a193459"/>
 <g class="strideFar"><path d="m26 34 3 10 10 8" stroke="#172536" stroke-width="7"/><path d="m38 51 4 4" stroke="#151d2c" stroke-width="5"/><path d="m36 53 5 4" stroke="#d1e0e8" stroke-width="1.7"/></g>
 <g class="strideNear"><path d="m25 34-6 9-4 11" stroke="#2c3b53" stroke-width="7.8"/><path d="M15 52q1 3 4.5 2.8" stroke="#101d33" stroke-width="6"/><path d="M12 57h11" stroke="#cbd4e3" stroke-width="1.8"/></g>
 <g class="trekTorso">
 <path d="m31 21-10 1q-5 8-2 15l13 2 3-13Z" fill="#e31b32"/><path d="m19 35 12 2" stroke="#ae0f28" stroke-width="4"/>
 <g transform="rotate(10 16 25)"><rect x="8" y="15" width="15" height="20" rx="4" fill="#253754"/><rect x="7" y="17" width="13" height="6" rx="3" fill="#54729a"/><rect x="7" y="24" width="12" height="10" rx="3" fill="#364e6d"/><path d="M13 25.5v7M9.5 29h7" stroke="#f8fcff" stroke-width="2.2" stroke-linecap="butt"/></g>
 <circle cx="30" cy="14" r="8.1" fill="#edb282"/><path d="M23 12q0 7 5 8l1-6 8-1" fill="#291d20"/><path d="M21 13a8.5 8.5 0 0 1 17 0Z" fill="#ff3646"/><path d="m22 12 18 1" stroke="#ad1529" stroke-width="3"/><circle cx="34.6" cy="16.2" r="1.1" fill="#1c1721"/>
 <path d="m23 20 10 3" stroke="#f7faff" stroke-width="3.4"/>
 <g class="trekPole"><path d="m43 26 5 29" stroke="#445573" stroke-width="2.4"/><path d="m43 28 4 20" stroke="#ecf2fa" stroke-width="1.3"/><path d="m46 53 5-1" stroke="#1c2838" stroke-width="1.7"/>
 <path d="m29 26 5 7 8-3" stroke="#fa4252" stroke-width="6.5"/><circle cx="43" cy="30" r="3.4" fill="#122139"/></g></g></svg>`
}
function walkerBadge(n,last,line){
const heading=line.at(Math.min(1,(n+.45)/total()))[0]-line.at(n/total())[0];
const number=Math.floor(n/3);
return `<span class="wayfarer ${heading<0?'goLeft':''}">${trailWalker()}</span><i>${number<last?number+1:ico('flag',14)}</i>`
}
const swissSummit=`<path d="M0 0v-33" stroke="#151d2b" stroke-width="2" stroke-linecap="round"/><path fill="#ff2826" d="M0-32c8-4 17 3 26-1v20c-9 4-18-3-26 1Z"/><path stroke="white" stroke-width="3.7" d="M12-29v13m-6.5-6.5h13"/>`;
const pathStart=()=>currentIndex()===finalIndex()&&completed(finalIndex())?total():currentIndex();
const unitFinish=i=>[0,1,2].filter(k=>completed(i*3+k)).length;
function mountainPath(pos,full=false){
const line=ribbonMap(full),last=cat[peak].length,n=pathStart(),[x,y]=line.at(n/total()),[fx,fy]=line.at(1);
const many=last>70,step=many?10:5,fine=many||peak>1,rim=full?1.7:fine?.9:1.2,free=line.length*3/total()-rim-2.05;
const dot=Math.min(full?many?3.5:4.7:fine?2.35:3.4,free/2),big=Math.min(full?many?11.5:12.5:fine?3.9:5.2,free-dot*.6);
const isMile=i=>(i+1)%step===0||i===0,shown=n<total()&&(climbOpen(peak)||n),left=line.at(Math.min(1,(n+.45)/total()))[0]<x;
const behind=i=>{const [a,b]=line.at(i*3/total()),s=left?a-x:x-a,up=y-b;return shown&&up>-14&&up<60&&s>-40&&s<(up<34?68:40)};
const isLabel=i=>full&&(i===last-1||isMile(i)&&i<=last-(many?6:3))&&!behind(i);
const spots=cat[peak].map((u,i)=>[...line.at(i*3/total()),isLabel(i)||!full&&isMile(i)?big+(full&&i>98?1.6:0):dot]);
for(let a=0;a<last;a++)for(let b=a+1;b<last;b++){
const p=spots[a],q=spots[b],room=Math.hypot(p[0]-q[0],p[1]-q[1])-rim-2.05;
if(p[2]+q[2]>room){const [small,large]=p[2]<q[2]?[p,q]:[q,p];small[2]=Math.max(1.4,Math.min(small[2],room-large[2]));large[2]=Math.min(large[2],room-small[2])}
}
const marks=cat[peak].map((u,i)=>{
const [x,y,size]=spots[i],done=unitFinish(i),label=isLabel(i);
return `<g transform="translate(${x} ${y})" data-stage="${i}"><circle r="${+size.toFixed(2)}" fill="${done===3?'#a6d8ff':label?'#101928':'#fff'}" stroke="${label?'white':'#102038ab'}" stroke-width="${label?1.7:fine?.9:1.2}"/>
  ${label?`<text font-size="${i>98?10:many?10.5:11.5}" text-anchor="middle" fill="${done===3?'#102741':'white'}" font-weight="640" letter-spacing="-.3" y="3.9">${i+1}</text>`:''}</g>`
}).join('');
return `<svg viewBox="0 0 402 ${full?616:528}" class="path" aria-hidden="true">
 <defs><path id="climb" d="${line.d}" pathLength="1"/></defs><use href="#climb" stroke="#17243d${fine?'80':'a6'}" stroke-width="${fine?3:3.8}" fill="none"/>
 <use href="#climb" class="way" style="--dash:${(3.2/line.length).toFixed(5)} ${(4.6/line.length).toFixed(5)}" stroke="#fff" stroke-width="${fine?1.4:1.9}" fill="none" opacity=".9"/>
 ${n?`<use href="#climb" fill="none" stroke="#96d1ff" stroke-width="${fine?2.6:3.4}" stroke-dasharray="${n/total()} 1"/>`:''}
 ${marks}<g transform="translate(${fx} ${fy})">${swissSummit}</g></svg>
 ${btn('mapTap','','mapTap',full?'Etappe vergrössern':last+' Etappen auf der Karte ansehen')}
 ${n<total()&&(climbOpen(peak)||n)?btn('etappen',walkerBadge(n,last,line),'hiker',(n===finalIndex()?'Gipfeltest':'Etappe '+(Math.floor(n/3)+1))+', meinen Standort zeigen').replace('class="hiker"',`class="hiker" style="left:${x}px;top:${y}px"`):''}`
}
function moveHiker(){
const el=$('.hiker');
if(!el||place!=='start'||!pendingClimb||pendingClimb.code!==levels[peak]||pendingClimb.dialect!==dialect)return;
const s=pendingClimb.from,t=pathStart();pendingClimb=null;
if(t===s||matchMedia('(prefers-reduced-motion:reduce)').matches)return;
const line=ribbonMap();
el.classList.add('climbing');
const anim=el.animate(Array.from({length:24},(_,i)=>{
const [x,y]=line.at((s+(t-s)*i/23)/total());return {left:x+'px',top:y+'px',scale:i===0||i===23?1:1.16}
}),{duration:1120,delay:120,fill:'backwards',easing:'cubic-bezier(.26,.46,.36,1)'})
anim.onfinish=()=>el.classList.remove('climbing')
}
function stagePhrase_app(u){
const line=(u.core?D.Encounters[u.ch].turns[0].partner:u.partner)[dialect];
if(line.length<=52)return line;
return u.cards.map(wordExample).filter(t=>t&&t.length<=52)[0]||u.cards[0][dialect]
}
function home(){
const i=peak,p=own(),pos=progress(),done=pos===total(),test=!done&&currentIndex()===finalIndex(),open=climbOpen(i),camp=openCamp();
const night=['#0b2123','#102838','#081f3c','#111e2c','#15253e','#201b2a'][i],sky=['#809fa8','#619ec8','#5488bd','#507fa2','#7089ab','#524567'][i];
const unit=activePack(),here=heightAt(pos),after=levels.findIndex((_,j)=>j>i&&!trophy(j)),width=Math.max(481*p.ratio,442,205/p.x,201/(1-p.x)),top=325-p.y*width/p.ratio;
const small=done?'Alle '+cat[i].length+' Etappen geschafft':test?'Acht Aufgaben':esc(unit.topic);
const phrase=done?'Du bist oben.':test?'Dein Gipfeltest':esc(stagePhrase(unit));
const button=done?after<0?primary('training','Frei üben'):primary('mount:'+after,'Weiter zum nächsten Berg'):!open?primary('premium','Weiter mit Premium'):primary('current',test?'Gipfeltest starten':pos?'Weiterlernen':'Wanderung starten');
return `<section class="night summit ${open||done?'':'closedPeak'}" ${skyStyle(`--base:${night};--sky:${sky}`)}>
 <div class="panorama"><img class="mount" draggable="false" src="${shots[i]}" style="left:${203-p.x*width}px;top:${top}px;width:${width}px" alt="">
 ${skyLayers()}<div class="vignette"></div></div>
 <div class="topline">${dialectBtn()}<div class="lineup">${statusPills()}</div></div>
 <div class="heading incoming">
 ${btn('karte',p.peak+ico('down',22),'heroLink','Berg wechseln, '+p.peak)}
 ${btn('hoehe',`<b>${fmtHeight(done?p.height:here)}</b><span>${done?'Gipfel erreicht':'noch '+fmtHeight(p.height-here)}</span>`,'heightLine',`${fmtHeight(here)}, ${done?'Gipfel erreicht':'noch '+fmtHeight(p.height-here)+' bis zum Gipfel'}. Höhenansicht öffnen`)}</div>
 ${mountainPath(pos)}
 <div class="peaks">${levels.map((code,j)=>btn('mount:'+j,i===j?levelMark(j):code,(i===j?'active':'')+(climbOpen(j)?'':' later'),'Wanderung '+code+', '+D.Mountains[j].peak+(climbOpen(j)?'':', mit Premium'))).join('')}</div>
 ${actions()}
 <div class="toward coming">
 ${btn(done?'medals':'story:'+stageIndex(),`<small>${small}</small><h2 ${done||test?'':'lang="gsw-CH"'} class="${phrase.length>36?'long':''}">${phrase}</h2>`,'left')}
 ${button}${open||done?'':btn('mount:'+camp,'Zurück zu '+D.Mountains[camp].peak,'ghost')}</div>
 ${nav('home')}</section>`
}
function ring(n,goal,a){
return btn(a,`<svg width="56" height="56" viewBox="0 0 56 56"><circle cx="28" cy="28" r="25" stroke="currentColor" opacity=".23" stroke-width="3.5" fill="none"/><circle cx="28" cy="28" r="25" stroke="currentColor" stroke-linecap="round" stroke-width="3.5" fill="none" pathLength="1" stroke-dasharray="${n/goal} 1" transform="rotate(-90 28 28)"/></svg><span>${Math.round(100*n/goal)}<em>%</em></span>`,'ring',n+' von '+goal+' Stationen')
}
function note(text){clearTimeout(toastId);$('#note').textContent=text;toastId=setTimeout(()=>$('#note').textContent='',2700)}
function sheet(title,body){
const page=`<div class="sheet frosted night"  role="dialog" aria-modal="true" aria-label="${esc(title)}"><div class="row"><h2>${title}</h2>${round('dismiss','close','Schliessen')}</div><div class="scroll">${body}</div></div>`,extra=$('#overlay>.pmTry');
$('#phone').classList.add('modal');$('#screen').inert=true;
if(extra){extra.inert=true;$('#overlay>.sheet')?.remove();extra.insertAdjacentHTML('afterend',page)}
else $('#overlay').innerHTML=page;
const list=$('#overlay>.sheet>.scroll'),box=list?.lastElementChild?.matches('div')?list.lastElementChild:list;
while(box?.lastElementChild?.matches('button:is(.main,.secondary,.ghost)'))list.after(box.lastElementChild);
const sky=$('#overlay>.sheet>.scroll>.sheetSky');if(sky)list.before(sky)
}
function dismiss(){$('#phone').classList.remove('modal');$('#overlay').innerHTML='';$('#screen').inert=false}
function closeSheet(){
const extra=$('#overlay>.pmTry[inert]');if(!extra){dismiss();return}
$('#overlay>.sheet')?.remove();extra.inert=false
}
function choosePeak(){
sheet('Welcher Berg?',`<div class="scenicList peakList">${D.Mountains.map((p,i)=>btn('mount:'+i,`<img alt="" src="${shots[i]}" style="object-position:${p.x*100}% ${p.y*75}%">${i===peak?levelMark(i):`<em>${p.code}</em>`}<span><b>${p.peak}</b><small>${fmtHeight(p.height)}</small></span><strong>${trophy(i)?ico('flag',20,true):climbOpen(i)||progress(i)?Math.round(100*progress(i)/total(i))+' %':'Premium'}</strong>`,'miniMountain'+(i===peak?' herePeak':''),`${p.code}, ${p.peak}, ${fmtHeight(p.height)}${trophy(i)?', geschafft':climbOpen(i)?'':', mit Premium'}`)).join('')}</div>${btn('hoehe','Alle Höhenmeter ansehen','ghost')}`)
}
let storyPage=0,storyStep=0;
function stageImage(n){
if(n===cat[peak].length)return `<img alt="" src="${shots[peak]}">`;
const u=cat[peak][n];
if(!u.core)return `<img alt="" src="${[D.media[dialect==='zh'?'Zurich.jpg':'Bern.jpg'],shots[1],shots[2],shots[5],D.media['Dusk.jpg'],shots[3],shots[4]][(n-4)%7]}">`;
const ch=peak*4+n;
if(D.media['PrintA1.jpg'])return art(ch);
return `<img alt="" src="${[D.media[(dialect==='zh'?'Zurich':'Bern')+'.jpg'],shots[peak],D.media['Bakery.jpg'],D.media[(dialect==='zh'?'Bern':'Zurich')+'.jpg']][n]}">`
}
function levelsSheet_app(n=stageIndex(),step){
const pos=progress(),units=cat[peak],last=units.length,i=storyPage=clamp(n,0,last),u=units[i],ch=u?.ch,final=i===last;
const enc=final?null:u.core?D.Encounters[ch]:{name:'Alltag',goal:u.task,turns:[{partner:u.partner}]};
const local=[0,1,2].find(r=>!final&&!completed(i*3+r));
const k=storyStep=final?0:step??local??0,idx=i*3+k,done=completed(idx),locked=!trailOpen(idx);
const shut=!stageOpen(idx),barred=x=>!trailOpen(x)||!stageOpen(x);
const actions=['Einstieg','Vertiefung','Gespräch'],cta=['Erste Runde starten','Weiterüben','Gespräch starten'];
const phrase=final?'Gipfeltest':enc.turns[0].partner[dialect];
const below=final?'Acht Fragen aus deinen Etappen. Sechs richtige Antworten auf Anhieb bringen dir den Gipfel.':[
u.cards.slice(0,3).map(c=>esc(c[dialect])).join('  ·  '),
u.cards.length<=5?'Finde den passenden Ausdruck und verstehe einen kurzen Dialog.':u.cards.slice(5,8).map(c=>esc(c[dialect])).join('  ·  '),
esc(enc.goal)
][k];
const label=final?'Gipfeltest starten':cta[k];
const thumb=Array.from({length:5},(_,n)=>clamp(i-2,0,last-4)+n).map(j=>{
const end=j===last,t=end?'Gipfeltest':units[j].topic;
return btn('story:'+j,`<span>${stageImage(j)}${end?ico('flag',21,true):j>=4?'<b>'+String(j+1).padStart(2,'0')+'</b>':''}</span>${barred(j*3)?'<i class="lockTag">'+ico('lock',12)+'</i>':(end?completed(finalIndex()):[0,1,2].every(k=>completed(j*3+k)))?'<i>'+ico('check',12)+'</i>':''}`,i===j?'selected':'',t+(i===j?', ausgewählt':''))
}).join('');
const body=`<div class="sheet night storySheet" role="dialog" aria-modal="true" aria-label="Etappen · ${own().peak}">
 <div class="storyScene" data-swipe="story">
 <div class="sceneInk" aria-hidden="true">${stageImage(i)}</div>
 <div class="row">${btn('mapList',ico('list',17)+'Alle Etappen','pill')}${round('dismiss','close','Schliessen')}</div>
 <div class="storyQuote">
 <small>${final?'Alle Etappen':`<span>${i+1} von ${last}</span>, <span>${esc(u.topic)}</span>`}</small>
 <h1 style="font-size:${phrase.length>36?32:phrase.length>24?37:45}px">${esc(phrase)}</h1>
 ${final?'':`<div class="lineup"><span>${esc(enc.name)} · ${locationName()}</span></div>`}
 </div></div>
 <div class="sceneShelf" aria-label="Etappe wählen">${thumb}</div>
 <div class="storyPlan">${final?`<div class="stageResult">${ico('flag',24)} ${pos===total()?'Geschafft':realSteps()+' von '+finalIndex()+' Übungen erledigt'}</div>`:
`<div class="pathActions">${actions.map((a,r)=>btn('phase:'+r,`<span>${ico(barred(i*3+r)?'lock':completed(i*3+r)?'check':['book','practice','talk'][r],20)}</span>${a}`,(k===r?'chosen ':'')+(completed(i*3+r)?'passed':''))).join('')}</div>`}
 <p class="stepDescription">${below}</p>
 ${shut||locked?`<span class="whyLocked">${ico('lock',16)} ${shut?pmSpan(FREE_LEVELS,levels.length-1)+' gehören zu Premium.':lockedCopy(idx)}</span>`:!final?btn('studyPack:'+(idx),ico('book',15)+'Wörter vorher ansehen','ghost studyPack'):''}
 ${shut?primary('premium','Weiter mit Premium'):locked?primary('centre',lockedLabel()):primary('node:'+idx,done?(final?'Test wiederholen':actions[k]+' · Wiederholen'):label)}
 </div></div>`;
const swap=$('.storySheet');
$('#phone').classList.add('modal');$('#screen').inert=true;
if(!swap)$('#overlay').innerHTML=body;
else{
const frag=document.createElement('div');frag.innerHTML=body;
if(swap.dataset.page!==String(i))swap.querySelector('.storyScene').replaceWith(frag.querySelector('.storyScene'));
for(let selector of ['.sceneShelf','.storyPlan'])swap.querySelector(selector).replaceWith(frag.querySelector(selector))
}
$('.storySheet').dataset.page=i;
}
function dialectSheet(){
sheet('Dein Dialekt',townTiles('region')+'<p class="under">Dein Fortschritt bleibt für jeden Dialekt erhalten.</p>')
}
const panels={lernkarten:'Karteikarten',wocheplan:'Wochenplan',spickzettel:'Spickzettel',woerterbuch:'Wörterbuch',premium:'Premium',szenen:'Gespräche',dialogue:'Gespräch',schreiben:'Schreiben',nachsprechen:'Sprechstudio',pfad:'Etappen',einstieg:'Neue Wörter',anwenden:'Antworten',start:'Wanderung',woerter:'Wörter',fortschritt:'Fortschritt',mitreden:'Mitreden',studio:'Hörstudio',frei:'Frei sprechen',tag:'Lernserie',pruefung:'Zertifikate',willkommen:'Einstieg',spiel:'Übung',ende:'Ergebnis',klausur:'Stufentest',hoehe:'Höhe',training:'Freies Training',feier:'Geschafft',ausruestung:'Ausrüstung'};
function changePeak(i){
if(i<0||i>5)return;
slide=peak>i?-1:1;peak=i;storeIt();trail=[];go('start',false)
}
function go_app(page,push=true){
if(push&&place!==page)trail.push(place);
if(place==='lernkarten'&&page!==place){const anim=flashExit;flashExit=null;anim?.cancel();flashDrag=null}
if(page==='tag'||page==='fortschritt')viewDay=null;
stopMedia();dismiss();place=page;draw()
}
function back_app(){
if($('#overlay').childElementCount){closeSheet();return}
if(place==='willkommen'&&walkBack())return;
if(place==='woerterbuch'&&dictBack())return;
if(place==='dialogue'){dialogueAction('dlgExit');return}
if(place==='schreiben')writing=null;
if(place==='klausur'&&exam&&!exam.finished){certLeave();return}
go(trail.pop()||'start',false)
}
function draw(){
applyScheme();
const f={lernkarten:flashPage,wocheplan:weekPage,spickzettel:phrasebookPage,woerterbuch:dictPage,premium:premiumPage,szenen:adventureList,dialogue:conversation,schreiben:writingView,nachsprechen:recordStudio,pfad:trailMap,einstieg:discover,anwenden:followup,start:home,woerter:vocabulary,fortschritt:overview,mitreden:talk,studio:studio,frei:freestyle,tag:streakPage,willkommen:welcome,spiel:exercise,ende:result,pruefung:certificates,klausur:paper,hoehe:ascentPage,training:trainingPage,feier:celebration,ausruestung:gearPage};
const render=f[place]||drillPages[place]||home;
$('#screen').innerHTML=render();
moveHiker();
const moving=$('.metricScroll,#library');
if(moving){
const wall=moving.parentElement.querySelector('.wall');
if(wall){
const shade=()=>{const y=moving.scrollTop;wall.style.opacity=String(1-.94*clamp(y/420,0,1));moving.classList.toggle('rolled',y>4)};
moving.addEventListener('scroll',shade,{passive:true});shade()
}
}
if(place==='pfad')alignMap();
afterDraw();
if(!D.Assessment)all('#screen [data-do=pruefung]').forEach(b=>b.remove());$('#phone').classList.toggle('dark',!!$('#screen>.night'));$('#screen').style.setProperty('--shift',(slide||1)*24+'px');
slide=0;document.documentElement.style.setProperty('--pane',images[peak]);
const label=place==='start'?own().peak:panels[place];
$('#select').innerHTML=esc(label)+ico('down',15);
if(!D.offline)history.replaceState({},'','#'+(place==='start'?homeTab():['einstieg','spiel','anwenden'].includes(place)?'uebung':place==='klausur'?'pruefung':place==='ende'?homeTab():place));
tick()
}
function info(){levelInfo(peak)}
function route(name){
if(name==='lernkarten'){trail=['start'];go('woerter',false);flashResume();return}
if(['pfad','etappen'].includes(name)){openMap();return}
if(name==='zertifikate')name='pruefung';
if(name==='dialogue')name='szenen';
if(['woerterbuch','vergleich'].includes(name)){dictOpen(false,false);return}
if(['wocheplan','spickzettel'].includes(name)){if(premiumOn()){startFeature(name);return}name='premium'}
if(name==='schreiben'){if(premiumOn()){startWriting();return}name='premium'}
if(name==='szenen')sceneLevel=peak;
if(name==='pruefung'&&!D.Assessment)name='fortschritt';
const ix=codes.indexOf(name);
if(ix>=0){changePeak(ix);return}
if(name==='uebung'){newNode(currentIndex());return}
if(name==='gespraech'){role(chapter());return}
if(name==='bern'){draftPlan={...newPlan('be'),region:'be',step:walkIs('hear')};name='willkommen'}
const mapped=({hoeren:'studio',erfolge:'tag',notiz:'mitreden',erreicht:'fortschritt',seite:'pruefung',frage:'frei',beispiele:'frei',gruppe:'mitreden'})[name]||name;
go(Object.hasOwn(panels,mapped)&&!['spiel','ende','klausur','anwenden','einstieg'].includes(mapped)?mapped:'start',false);
if(name==='karte')choosePeak();if(name==='dialekt')dialectSheet()
}
function selectMenu(){
$('#choose').innerHTML=`<div class="row"><h2>Ausprobieren</h2>${round('closeDemo','close','Schliessen')}</div>${D.Mountains.map((p,i)=>btn('mount:'+i,`<img src="${shots[i]}" alt="">${p.code} · ${p.peak}`)).join('')}${[['mitreden','talk'],['studio','sound'],['frei','mic'],['woerter','book'],['fortschritt','chart'],['pruefung','done'],['tag','cal'],['szenen','talk'],['premium','gem'],['willkommen','flag']].map(([k,icon])=>btn('goto:'+k,ico(icon)+panels[k])).join('')}`;
if(!D.Assessment)$('#choose [data-do="goto:pruefung"]').remove();$('#choose').showModal()
}
function act_app(value){
const [a,arg,extra]=value.split(':'),idx=Number(arg);
if($('#choose').open)$('#choose').close();
if(a==='closeDemo')return;
if(a==='dismiss'){if($('.wordDetail'))pause();closeSheet();return}
if(a==='back'){back();return}
if(a==='home'||a==='goto'||navTabs.some(t=>t[0]===a)){trail=[];go(a==='goto'?arg:a==='home'?'start':a,false);return}
if(a==='mount'){changePeak(idx);return}
if(a==='region'){
book().peak=peak;useDialect(arg);studioSet='auto';clip=0;peak=clamp(book().peak|0,0,5);wordAt=wordFace=0;wordLevel=-1;wordsFilter='all';focusTalk=-1;trail=[];storeIt();const to=['willkommen','spiel','ende','klausur'].includes(place)?'start':place;go(to,false);return}
if(a==='karte'){choosePeak();return}
if(a==='info'){info();return}
if(a==='etappen'){openMap();return}
if(a==='centre'){dismiss();openMap();return}
if(a==='switchZoom'){openMap(mapFocus,!mapWide);return}
if(a==='focusMap'){if(mapFocus===idx){levelsSheet(idx);return}mapFocus=idx;openMap(idx);return}
if(a==='story'){levelsSheet(idx);return}
if(a==='phase'){levelsSheet(storyPage,idx);return}
if(a==='dialekt'){dialectSheet();return}
if(a==='current'||a==='node'){dismiss();newNode(a==='node'?idx:currentIndex());return}
if(a==='appearance'){appearance();return}
if(a==='mode'){mem.mode=arg;persist();applyScheme();appearance();return}
if(a==='settings'){optionsSheet();return}
if(a==='audioInfo'){sheet('Über die Hörübungen',`<div class="copy"><p>Die kurzen Dialektbeispiele und die Szene in der Bäckerei sind mit synthetischen Stimmen eingesprochen.</p><p>Wo es noch kein Dialektbeispiel gibt, hörst du die hochdeutsche Bedeutung mit der Stimme deines Geräts. Mit «Text anzeigen» kannst du auch lautlos üben.</p><p>Deine eigene Stimme bleibt auf diesem Gerät. Die App löscht die Aufnahme beim Wechsel zur nächsten Aufgabe.</p></div>${primary('dismiss','Verstanden')}`);return}
if(a==='credits'){
sheet('Bildnachweise',`<div class="creditList"><p>Fotos teils zugeschnitten und abgedunkelt.</p>${[...D.Mountains,...D.Photos].map(p=>`<div><a rel="noopener noreferrer" target="_blank" href="${esc(p.url)}">${esc(p.title)}</a><p>${esc(p.author)} ${p.link?`<a rel="noopener noreferrer" target="_blank" href="${esc(p.link)}">${esc(p.license)}</a>`:''}</p></div>`).join('')}</div>`);return
}
if(a==='audioSetting'){muted=!muted;storeIt();if(!muted)cue('save');if($('.settingList'))optionsSheet();else draw();return}
if(a==='szenen'){showAdventures();return}
if(minuteAction(a,arg,idx)||ascentAction(a,arg,idx)||trainingAction(a,arg,idx)||sparkAction(a,arg,idx)||drillAction(a,arg,idx,extra)||questAction(a,arg,idx)||gearAction(a,arg,idx)||entryAction(a,arg,idx)||storeAction(a,arg,idx)||tongueAction(a,arg,idx))return;
if(flashAction(a,arg,idx)||weekAction(a,arg,idx)||phrasebookAction(a,arg,idx)||dictAction(a,arg,idx)||premiumAction(a,arg,idx)||dialogueAction(a,arg,idx)||writingAction(a))return;
if(Object.hasOwn(panels,a)){go(a);return}
if(planAction(a,arg,idx)||mixedAction(a)||courseAction(a,arg,idx)||stageAction(a,arg,idx)||wordAction(a,arg,idx,extra)||gameAction(a,arg,idx,extra)||soundAction(a,arg,idx)||examAction(a,arg,idx,extra))return;
}
function tick(){
const date=new Date();$('time').textContent=date.toLocaleTimeString('de-CH',{hour:'2-digit',minute:'2-digit'});
}
function afterDraw(){
translatePage();bindAscent();bindTraining();bindSpark();bindDrills();bindGear();bindEntry();bindStore();translatePage()
}
function size_app(){
const w=$('#showcase').clientWidth,h=$('#showcase').clientHeight;
const mobile=w<=450&&h>=560;
const pad=mobile?0:38;
const ratio=Math.max(.23,Math.min((w-pad)/402,(h-pad)/874,1.34));
$('#case').style.setProperty('--zoom',ratio);
}
function boot(){
bindFlash();startMinutes();startTongue();
if(typeof certWordmark==='function')$('.brand').innerHTML=certWordmark(30);
if(labMode)$('#demo>span').textContent='Vorschau · Eigener Lernstand in dieser Ansicht';
$('#gallery').hidden=D.offline;$('#connection span').textContent=D.offline?'Offline':'Live';
$('#full').innerHTML=ico('full',17);$('#prev').innerHTML=ico('back',17);$('#next').innerHTML=ico('next',17);
$('#full').onclick=()=>{let big=document.body.classList.toggle('big');$('#full').innerHTML=ico(big?'small':'full',17);$('#full').ariaLabel=big?'Verkleinern':'Vergrössern';size()};
$('#prev').onclick=()=>changePeak((peak+5)%6);$('#next').onclick=()=>changePeak((peak+1)%6);$('#select').onclick=selectMenu;
document.addEventListener('click',e=>{let b=e.target.closest('button[data-do]');if(b&&!b.disabled){if(b.dataset.do==='mapTap')tapTrail(e);else act(b.dataset.do)}else if(e.target===$('#overlay'))closeSheet();else if(e.target===$('#choose'))$('#choose').close()});
let start=null;
let gest=null;
const stopTap=()=>document.addEventListener('click',ev=>ev.stopPropagation(),{capture:true,once:true,signal:AbortSignal.timeout(150)});
$('#phone').addEventListener('pointerdown',e=>{const zone=e.target.closest('[data-swipe]');gest=zone?[zone.dataset.swipe,e.clientX,e.clientY]:null});
$('#phone').addEventListener('pointerup',e=>{
if(!gest)return;const [area,mx,my]=gest,dx=e.clientX-mx,dy=e.clientY-my;gest=null;
if(Math.abs(dx)<32||Math.abs(dx)<1.4*Math.abs(dy))return;
const dir=dx>0?-1:1;
if(area==='story')levelsSheet(clamp(storyPage+dir,0,cat[peak].length));
else if(area==='guide')courseAction('cardAt','',study.at+dir);
else if(area==='words')moveWord(dir);
else if(area==='listen')switchSample(dir);
else return;
stopTap()
});
$('#phone').addEventListener('pointercancel',()=>{gest=null;start=null});
$('#screen').addEventListener('pointerdown',e=>{start=[e.clientX,e.clientY]});
$('#screen').addEventListener('pointerup',e=>{
if(!start)return;
const x=e.clientX-start[0],y=e.clientY-start[1];start=null;
if(Math.abs(x)>38&&Math.abs(x)>Math.abs(y)*1.5&&place==='start'){
peak=(6+peak+(x<0?1:-1))%6;storeIt();draw();document.addEventListener('click',ev=>ev.stopPropagation(),{capture:true,once:true,signal:AbortSignal.timeout(100)})
}
});
document.addEventListener('keydown',e=>{
if($('#choose').open||e.target.matches('input,textarea'))return;
if(e.key==='Escape'){if(place==='start'&&document.body.classList.contains('big')&&!$('#overlay').childElementCount)$('#full').click();else back()}
if($('.storySheet')&&['ArrowRight','ArrowLeft'].includes(e.key)){levelsSheet(clamp(storyPage+(e.key==='ArrowRight'?1:-1),0,cat[peak].length));return}
if($('#overlay').childElementCount)return;
if(place==='woerter'&&['ArrowRight','ArrowLeft'].includes(e.key)){moveWord(e.key==='ArrowRight'?1:-1);return}
if(place==='start'&&['ArrowRight','ArrowLeft'].includes(e.key)){
peak=(peak+(e.key==='ArrowRight'?1:5))%6;storeIt();draw()
}
});
window.addEventListener('hashchange',()=>{trail=[];route(location.hash.slice(1))});
document.addEventListener('visibilitychange',()=>{if(document.hidden)stopMedia();else tick()});
new ResizeObserver(size).observe($('#showcase'));size();
route(location.hash.slice(1).toLowerCase()||(mem.dialect?'start':'willkommen'));
setInterval(tick,20000);
if(!D.offline)setInterval(async()=>{
if(document.hidden)return;
let ok=false;
try{const state=await fetch('/state',{cache:'no-store'}).then(x=>x.json());
if(state.version!==D.version&&!(place==='willkommen'&&draftPlan?.step>0||recording()||['klausur','spiel','frei','ende','studio','nachsprechen','dialogue','schreiben','anwenden','einstieg','lernkarten','feier'].includes(place)||$('#overlay').childElementCount||$('#choose').open||$('input:focus'))){location.reload();return}
ok=true;
}catch{}
$('#connection').classList.toggle('stale',!ok);$('#connection span').textContent=ok?'Live':'Offline'
},3000);
}
const shuffle=a=>{a=[...a];for(let i=a.length-1;i>0;i--){let j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
let play=null,wordsFilter='all',focusTalk=-1;
const exclusions=[['g03','g09'],['g12','g13'],['g14','g15'],['g16','g17'],['s23','f30'],['g09','g08'],['f25','f24']];
function choice(card,rev=false){
const lang=rev?dialect:'de',from=rev?'de':dialect;
return {id:card.id,type:'quiz',rev,title:card[from],hint:rev?'Wie sagst du das auf '+longName()+'?':'Was bedeutet das?',a:deal([card[lang],...foils(card).map(c=>c[lang])]),yes:card[lang]}
}
function sceneQ(ch){
const d=D.Scenes[ch];return {type:'scene',id:'scene'+ch,title:d[dialect],hint:d.de[1],a:deal(d.de.slice(2)),yes:d.de[2]}
}
function launch(label,questions,node=null,ch=chapter()){
if(!questions.length){note('Keine passenden Einträge gefunden.');return}
play={label,original:questions.map(q=>({...q})),queue:questions.map(q=>({...q})),count:questions.length,first:0,tries:0,correct:0,combo:0,best:0,answer:null,node,ch,saved:false,newLevel:false};
go('spiel',place!=='ende')
}
function role(ch,node=null){
const r=D.Encounters[ch];
launch(title(ch),r.turns.map((t,i)=>({type:'reply',id:'role'+ch+'-'+i,title:t.partner[dialect],yes:t.answer[dialect],a:deal([t.answer[dialect],t.other[dialect]]),repair:t.repair[dialect],hint:r.goal,name:r.name})),node,ch)
}
function exercise(){
const g=play,q=g.queue[0],head=roundHead(g,q);
if(q.type==='speak')return speechView(g,q,head);
return drillView(g,q,head)||roundStage(g,q)
}
const intervals=[1,3,7,14,30];
function dueWord(c){
const entry=book().recall[c.id];return book().misses.includes(c.id)||entry&&entry.due<=today()
}
function reviewCards(){
const b=book();return bank.filter(dueWord).sort((a,z)=>(b.recall[a.id]?.due||0)-(b.recall[z.id]?.due||0))
}
function remember(q,good){
if(!findWord(q.id))return;
const d=today(),prev=book().recall[q.id];
if(good&&(q.failed||prev?.due>d))return;
const stage=good?Math.min((prev?.stage??-1)+1,intervals.length-1):0;
book().recall[q.id]={stage,due:d+intervals[stage],date:d,first:good}
}
function checkAnswer(value){
const g=play,q=g.queue[0];if(g.answer)return;
pause();g.tries++;const good=q.yes===value,run=g.combo,old=book().recall[q.id],known=old&&{...old,missed:book().misses.includes(q.id)};
if(good){if(!q.failed)g.first++;g.combo++;g.best=Math.max(g.best,g.combo);cue('correct',{step:g.combo})}
else{q.failed=true;g.combo=0;cue('retry');if(q.id&&!book().misses.includes(q.id))book().misses.push(q.id)}
noteAnswer(q,good,known);trackSkill(q,good);remember(q,good);g.answer={good,value};storeIt();
if(!paintVerdict(run))draw()
}
function advance(){
const g=play;if(!g.answer)return;
stopMedia();turn=0;
let q=g.queue.shift();
if(g.answer.good){
g.correct++;
if(q.id&&!q.failed){const b=book();if(b.misses.includes(q.id)){b.misses=b.misses.filter(x=>x!==q.id);storeIt()}}
}else{
if(q.type==='reply'){q.a=shuffle(q.a);g.queue.unshift(q)}else g.queue.push(retryTask(q))
}
g.answer=null;
if(g.queue.length){cue('step');if(!turnRound())draw();focusQuestion();return}
if(g.transfer){turn=0;go('anwenden',false);return}
endRound(g)
}
function result(){return roundEnd()}
function art(ch){
const l=levels[Math.floor(ch/4)],morning=ch===0&&dialect==='zh',key=morning?'Morning.jpg':'Print'+l+'.jpg';
const src=D.media[key];
if(!src)return `<img alt="" src="${ch===2?D.media['Bakery.jpg']:ch<4?D.media[dialect==='zh'?'Zurich.jpg':'Bern.jpg']:shots[Math.floor(ch/4)]}">`;
const w=morning?100:200;
return `<svg class="print" aria-hidden="true" viewBox="0 0 100 100" preserveAspectRatio="xMidYMid slice" style="overflow:hidden;display:block"><image x="${morning?0:-100*(ch%2)}" y="${!morning&&ch%4>1?-100:0}" width="${w}" height="${w}" href="${src}"/></svg>`
}
function dailyScene(){
const n=(today()+peak)%4;return peak*4+n
}
const cityPhoto=()=>dialect==='zh'?'Zurich':'Bern';
const citySample=ch=>[2,4,6,8,11,22].includes(ch)?'Bakery':[0,1,3,5,9,10,12,13,14,17,19].includes(ch)?cityPhoto():[own().name,'Dusk','North'][ch%3];
function countDays(n){return n===1?'1 Tag':n+' Tage'}
function countWords(n){return n===1?'1 Wort':n+' Wörter'}
function freshMix(){
const pack=activePack()||cat[peak][0],b=book(),known=shuffle(bank.filter(c=>grade(c)===peak&&b.recall[c.id]&&!pack.cards.includes(c)));
const cards=[...new Set([...known.slice(0,3),...shuffle(pack.cards),...known])].filter(openCard).slice(0,6),pairs=pairsTask(cards.slice(0,5));
launch('Kurzrunde',[...mixFor(cards.slice(3)),pairs,...mixFor(cards.slice(5).concat(cards.slice(0,2)))].filter(Boolean))
}
const norm=s=>s.toLocaleLowerCase('de-CH').trim().replaceAll('ß','ss').replace(/[aä]e*/g,'a').replace(/[oö]e*/g,'o').replace(/[uü]e*/g,'u').normalize('NFD').replace(/\p{Mark}|[’'„“,.!?]/gu,'').replace(/\s+/g,' ');
let wordLimit=45,wordAt=0,wordFace=0,wordLevel=-1,topicId='';
const savedWord=c=>book().saved.includes(c.id);
const findWord=id=>byCard.get(id);
function wordTopic(c){return c.topic||title(c.chapter)}
function wordExample(c){
if(c.example?.[dialect])return c.example[dialect];
const s=D.Scenes[c.chapter][dialect].split('\n');return (s.find(x=>norm(x).includes(norm(c[dialect])))||s[0]).replace(/[«»]/g,'')
}
function matchingWords(){
return bank.filter(c=>openWord(c)&&(wordsFilter!=='topic'||(c.pack||'intro-'+c.chapter)===topicId)&&(wordsFilter!=='saved'||savedWord(c))&&(wordsFilter!=='tour'||grade(c)===(wordLevel<0?peak:wordLevel))&&(wordsFilter!=='due'||dueWord(c)))
}
function rows(){
const list=matchingWords();
let last=-1;
return list.slice(0,wordLimit).map(c=>{
const saved=savedWord(c),start=last!==c.chapter;last=c.chapter;
const phrase=c[dialect];
const header=start?`<div class="wordSection"><span>${esc(wordTopic(c))}</span><span>${levels[grade(c)]}</span></div>`:'';
return header+`<div class="wordEntry">${btn('wordInfo:'+c.id,`<b>${esc(phrase)}</b><small>${esc(c.de)}</small>`)}
 ${btn('pin:'+c.id,ico('bookmark',22,saved),'pin '+(saved?'saved':''),(saved?'Entfernen':'Speichern')+', '+c.de)}</div>`
}).join('')+(list.length>wordLimit?btn('showMore','Weitere anzeigen','secondary moreEntries'):'')||`<div class="nothing">${ico(wordsFilter==='due'?'cal':'bookmark',32)}<h2>${wordsFilter==='due'?'Alles aufgefrischt':'Deine Merkliste'}</h2><p>${wordsFilter==='due'?'Hier erscheinen deine Wörter, sobald die nächste Wiederholung ansteht.':'Tippe auf das Lesezeichen einer Karte. So findest du sie hier wieder.'}</p>${btn('filter:all','Alle Wörter zeigen','secondary')}</div>`
}
function selectedList(){
const list=matchingWords();
wordAt=clamp(wordAt,0,Math.max(list.length-1,0));
return list
}
function deck(){
const list=selectedList(),c=list[wordAt],n=list.length,due=reviewCards().length;
if(!c)return '';
return `<div class="deckArea">
 <div class="cardStack">${wallet(c,wordFace)}</div>
 <div class="turnCards">${round('moveWord:-1','back','Vorherige Karte')}${btn('stir',ico('mix',17)+num(wordAt+1)+' von '+num(n),'deckCount','Karte '+(wordAt+1)+' von '+n+', zufällige Karte')}${round('moveWord:1','next','Nächste Karte')}</div>
 ${primary('deckTest',n===1?'Karte üben':Math.min(flashLength(),n)+' Karten üben')}
 </div>`
}
function filterBar(){
return `<div class="wordPicks">${[['all','Alle'],['tour',levels[wordLevel<0?peak:wordLevel]+ico('down',14)],['saved','Gemerkt'+(book().saved.length?' '+num(book().saved.length):'')],['due','Fällig'+(reviewCards().length?' '+num(reviewCards().length):'')]].map(([k,t])=>btn(k==='tour'?'wordLevels':'filter:'+k,t,k===wordsFilter?'picked':'')).join('')}</div>`
}
function vocabulary(){
const n=matchingWords().length,gate=wordsFilter==='tour'&&!levelReady(shelfLevel());
if(gate)return wordGate(shelfLevel(),n);
return `<section class="collector night">${backdrop(dialect==="zh"?"North":"Dusk","librarySky")}
 <div class="collectHead"><h1>Wörter</h1>${streakBtn()}${dialectBtn()}${round('dictOpen','search','Wörterbuch')}</div>
 <div class="scroll" id="library">
 ${flashResumeBtn()+deck()}
 ${btn('dictOpen','Im Wörterbuch nachschlagen'+ico('next',17),'dictLine')}
 <div class="wordsList">
 <div class="row"><h2>Wortschatz</h2>${btn('pickTopic',`<span id="wordTotal">${wordsFilter==='topic'?esc(byPack.get(topicId).topic):num(n)+' '+(n===1?'Eintrag':'Einträge')}</span>${ico('down',15)}`,'topicPill','Themen entdecken')}</div>${filterBar()}
 ${wordsFilter==='due'&&n?btn('review',ico('turn',17)+countWords(Math.min(8,n))+' im Quiz wiederholen','secondary dueQuiz'):''}
 <div id="entries">${rows()}</div></div>
 </div>${nav('woerter')}</section>`
}
function moveWord(dir=1){
const list=selectedList();if(!list.length)return;
wordAt=(wordAt+dir+list.length)%list.length;wordFace=0;cue('tap');
const old=$('.cardStack'),e=$('.deckArea');
if(e){e.outerHTML=deck();$('.cardStack').style.setProperty('--dir',Math.sign(dir)*22+'px');$('.cardStack').classList.add('fresh')}
}
function wordDetail(c,flipped=false){
const link=l=>/^https:\/\//.test(c[l+'Source'])?`<a href="${esc(c[l+'Source'])}" target="_blank" rel="noopener noreferrer">${l==='zh'?'Züri':'Bärn'}</a>`:'';
const links=link(dialect);
sheet(wordTopic(c),`<div class="wordDetail">${wallet(c,flipped,true)}
 <p class="cardExample">«${esc(wordExample(c))}»</p>
 ${D.media[dialect+'-'+c.id+'.mp3']?btn('hearCard:'+c.id,ico('play',18,true)+'Anhören · '+longName(),'secondary'):''}
 ${links?`<small class="sources">Quelle: ${links}</small>`:''}
 ${primary('fcStart:'+c.id,'Mit dieser Karte üben')}${btn(c.pack?'openPack:'+c.pack:'role:'+c.chapter,c.pack?'Etappe ansehen':'Im Gespräch üben','ghost')}</div>`)
}
function wordAction(a,arg,i,extra){
switch(a){
case 'pickTopic':case 'topicLevel':{
const ix=a==='pickTopic'?wordsFilter==='topic'?byPack.get(topicId).levelIndex:wordLevel<0?peak:wordLevel:i;
sheet('Nach Thema',`<div class="switchTopic"><div class="seg">${levels.map((v,n)=>btn('topicLevel:'+n,v,ix===n?'active':'')).join('')}</div>
 ${cat[ix].map(u=>btn('filterTopic:'+u.id,`<span>${esc(u.topic)}</span><small>${u.core?bank.filter(c=>c.chapter===u.ch).length:u.cards.length}</small>`,'item')).join('')}</div>`);break}
case 'filterTopic':{const u=byPack.get(arg);if(!levelReady(u.levelIndex)&&!u.cards.some(openWord)){act('wordLevel:'+u.levelIndex);break}topicId=arg;wordsFilter='topic';wordAt=wordFace=0;wordLevel=byPack.get(arg).levelIndex;dismiss();draw();break}
case 'showMore':{const y=$('#library').scrollTop;wordLimit+=60;$('#entries').innerHTML=rows();$('#library').scrollTop=y;break}
case 'moveWord':moveWord(i);break;
case 'stir':{const n=selectedList().length;moveWord(Math.floor(Math.random()*Math.max(n-1,1))+1);break}
case 'turnWord':{
const c=findWord(arg),single=!!Number(extra),card=single?$('.singleCard'):$('.cardStack .wordCard');
if(!card)break;
const flip=!card.classList.contains('showingDE');
if(!single)wordFace=Number(flip);
turnCard(card,flip);cue('flip');break}
case 'deckTest':flashOpen();break;
case 'wordLevels':sheet('Kursstufe',`<div class="levelTiles">${levels.map((l,j)=>btn('wordLevel:'+j,`<div class="inkWindow"><img alt="" src="${shots[j]}"></div><b>${l}</b><small>${bank.filter(c=>grade(c)===j).length} ${levelReady(j)?'Wörter':'mit Premium'}</small>`,wordLevel===j?'picked':'')).join('')}</div>`);break;
case 'wordLevel':wordLevel=i;dismiss();wordsFilter='tour';wordAt=wordFace=0;draw();break;
case 'filter':wordLimit=45;wordsFilter=arg;wordAt=wordFace=0;draw();break;
case 'faves':wordsFilter='saved';wordAt=wordFace=0;go('woerter');break;
case 'wordInfo':wordDetail(findWord(arg));break;
case 'pin':{
const c=findWord(arg);if(!c)break;
let b=book();if(b.saved.includes(arg))b.saved=b.saved.filter(id=>id!==arg);else{b.saved.push(arg);cue('save')};storeIt();
const detail=$('.singleCard'),flip=detail&&detail.classList.contains('showingDE');
const y=$('#library')?.scrollTop||0;draw();
if($('#library'))$('#library').scrollTop=y;
if(detail)wordDetail(c,flip);break}
default:return false
}
return true
}
function talk(){
const ch=focusTalk>=0&&Math.floor(focusTalk/4)===peak?focusTalk:chapter(),e=D.Encounters[ch];
const i=ch%4;
const phrase=e.turns[0].partner[dialect],label=esc(e.name);
return `<section class="night nightPage dialoguePage">
 ${backdrop(own().name,'town')}
 ${top('Mitreden',btn('talkLevel',levels[peak]+ico('down',15),'pill','Stufe für Dialoge'))}
 <div class="dialogueView">
 <div class="dialogueLine incoming"><div class="row"><b>${label} · ${locationName()}</b><span>${i+1} von 4</span></div>
 <h1 style="font-size:${phrase.length>36?34:phrase.length>20?40:47}px">${esc(phrase)}</h1>
 <p>${esc(e.goal)}</p></div>
 <div class="contactGrid">${[0,1,2,3].map(j=>{
const n=4*peak+j,r=D.Encounters[n];return btn('talk:'+n,`<span>${art(n)}</span>${esc(r.name)}`,n===ch?'selected':'',r.name+' · '+title(n))
}).join('')}</div>
 <div class="lineup caption"><b>${esc(title(ch))}</b><span>${e.turns.length} Antworten</span></div>
 <div class="stack">${primary('role:'+ch,label+' antworten')}${btn('speak:'+ch,ico('mic',19)+'Frei sprechen','secondary')}</div></div></section>`
}
let viewDay=null;
function dayName(d,mode='date'){
const opts=mode==='date'?{day:'numeric',month:'long'}:{weekday:'short'};
const label=new Date(d*86400000).toLocaleDateString('de-CH',{...opts,timeZone:'UTC'});
return mode==='date'?label:label.slice(0,2)
}
function backdrop(photo='Dusk',className=''){
return `<div class="wall ${className}" aria-hidden="true"><img alt="" src="${D.media[photo+'.jpg']||shots[peak]}"></div>`
}
const countRounds=n=>n===1?'1 Runde':n+' Runden';
function stageAction(a,arg,i){
switch(a){
case 'wordStats':wordStats();break;
case 'onDay':viewDay=i;$('#history').outerHTML=weekRings();cue('tap');buzz('select');break;
case 'theme':appearance();break;
case 'sky':if(skies.some(s=>s[0]===arg)){mem.sky=arg;storeIt();redrawProgress();appearance()}break;
default:return false
}return true
}
const destinations=[
['Erste Kontakte knüpfen','Grüssen, bestellen und nach dem Weg fragen'],
['Alltag selbst meistern','Einkaufen, telefonieren und Termine abmachen'],
['Mitreden können','Erlebnisse erzählen und Rückfragen stellen'],
['Im Beruf sicher sein','Vorschläge machen und Widerspruch erklären'],
['Flüssig diskutieren','Zwischentöne lesen und präzise reagieren'],
['Feinheiten verstehen','Dialektwendungen, Witz und Ironie erkennen']
];
const rhythms=[[10,'10 Minuten','Für zwischendurch'],[15,'15 Minuten','Eine Kaffeepause'],[20,'20 Minuten','Morgens und abends'],[30,'30 Minuten','Eine Zugfahrt'],[45,'45 Minuten','Zeit zum Vertiefen'],[60,'60 Minuten','Eine Stunde Dialekt']];
let draftPlan=null;
const getPlan=()=>{const p=book().plan;return p?{...p,goal:planMinutes(p),unit:'min'}:{start:peak,target:Math.min(5,peak+1),goal:10,unit:'min'}};
function newPlan(lang=dialect){
const saved=mem[lang]?.plan;
const start=clamp((mem[lang]?.peak??(lang===dialect?peak:0))|0,0,5);
return {lang,step:0,start,target:Math.max(start,saved?.target??Math.min(5,start+1)),goal:walkGoal(saved),reason:mem.reason||''}
}
function installPlan(p){
const first=walkNew(),old=mem[p.lang]?.plan,moved=first||p.moved;
if(!first)book().peak=peak;
useDialect(p.lang);const to=walkFree(clamp(p.start|0,0,5));
peak=moved?to:clamp(mem[dialect]?.peak|0,0,5);
book().plan={start:moved?to:old?.start??to,target:Math.max(peak,p.target),goal:p.goal,unit:'min'};
if(p.reason)mem.reason=p.reason;if(p.remind)mem.remind=p.remind;
if(first)walkTaste(p);
studioSet='auto';wordAt=wordFace=clip=0;wordLevel=-1;focusTalk=-1;wordsFilter='all';
pendingClimb=null;draftPlan=wipedState=null;trail=[];delete mem.walk;mem.onboarded=true;storeIt();walkFeel('save');go('start',false)
}
function planAction(a,arg,n){
if(a==='replan'){draftPlan={...newPlan(),step:walkLast,hub:true};if(walkSteps.includes(arg))walkEdit(arg);go('willkommen');return true}
if(place!=='willkommen'||!draftPlan)return false;
const p=draftPlan;
switch(a){
case 'prevPlan':if(!walkBack())back();return true;
case 'savePlan':installPlan(p);return true;
case 'leaveSetup':if(walkNew())installPlan({...p,start:walkFree(p.start),target:Math.max(p.target,walkFree(p.start))});else{draftPlan=null;back()}return true;
default:return false
}
}
function gameAction(a,arg,i){
switch(a){
case 'tryNode':practiceNode(i);break;
case 'choose':if(place==='spiel'&&play){const q=play.queue[0];if(q&&i<q.a.length)checkAnswer(q.a[i])}break;
case 'advance':advance();break;
case 'again':{
const p=play;place='spiel';
if(p.label==='Hörtraining')listening();else launch(p.label,p.original.map(q=>({...q,a:shuffle(q.a||[]),order:[]})),null,p.ch);break}
case 'hint':sheet('Hinweis',`<p>${esc(play.queue[0].tip||D.Encounters[play.ch]?.tip||play.queue[0].hint)}</p>${primary('dismiss','Weiter')}`);break;
case 'word':case 'unword':{
const q=play.queue[0];if(play.answer||q.type!=='order')break;
if(a==='unword')q.order=q.order.filter(x=>x!==i);else if(!q.order.includes(i))q.order.push(i);draw();break
}
case 'checkOrder':{const q=play.queue[0];if(q.order.length!==q.a.length){note('Verwende alle Wörter.');break}checkAnswer(q.order.map(idx=>q.a[idx]).join(' '));break}
case 'role':role(i);break;
case 'talk':slide=i>focusTalk?1:-1;focusTalk=i;cue('tap');draw();break;
case 'freshMix':freshMix();break;
case 'talkLevel':sheet('Dialoge',`<div class="levelTiles">${levels.map((l,j)=>btn('dialogLevel:'+j,`<b>${l}</b><small>4 Gespräche</small>`,peak===j?'picked':'')).join('')}</div>`);break;
case 'dialogLevel':peak=i;focusTalk=i*4;storeIt();dismiss();draw();break;
case 'review':{
const cards=reviewCards(),qs=[],words=n=>mixFor(cards.slice(0,n));
for(const id of book().misses){
if(id.startsWith('scene'))qs.push(sceneQ(Number(id.slice(5))));
else if(id.startsWith('role')){
const [ch,idx]=id.slice(4).split('-').map(Number),u=byPack.get('intro-'+ch);
if(u)qs.push(dialogueTurn(u,idx))
}else if(id.startsWith('response-')){
const u=byPack.get(id.slice(9));if(u)qs.push(dialogueTurn(u,0))
}
}
const talks=qs.slice(0,cards.length>5?2:8),list=[...words(8-talks.length),...talks];
launch('Wiederholen',list.length?list:mixFor((activePack()||cat[practiceLevel()][0]).cards.slice(0,5)));break}
case 'wordQuiz':launch('Wörter',[choice(findWord(arg),true)]);break;
default:return false
}
return true
}
const suitShapes=[
'<circle cx="12" cy="6.2" r="4.4"/><circle cx="17.5" cy="10.2" r="4.4"/><circle cx="15.4" cy="16.7" r="4.4"/><circle cx="8.6" cy="16.7" r="4.4"/><circle cx="6.5" cy="10.2" r="4.4"/><circle class="cut" cx="12" cy="12" r="3.7"/><circle cx="12" cy="12" r="1.8"/>',
'<circle class="line" cx="12" cy="3.6" r="1.9"/><circle cx="12" cy="13.7" r="8.4"/><path class="slit" d="M3 12.1h18M12 17v6"/><circle class="cut" cx="12" cy="16.9" r="1.7"/>',
'<path d="M4.2 4.1c2.8 1 5.6.5 7.8-1.6 2.2 2.1 5 2.6 7.8 1.6.7 8.3-1.2 14.5-7.8 17.9C5.4 18.6 3.5 12.4 4.2 4.1Z"/><path class="slit" d="M6.9 7c1.9.3 3.6-.1 5.1-1.2 1.5 1.1 3.2 1.5 5.1 1.2.1 5.6-1.3 9.5-5.1 12-3.8-2.5-5.2-6.4-5.1-12Z"/>',
'<path d="M5.9 11.7h12.2c.5 5-2.4 8.5-6.1 10.7-3.7-2.2-6.6-5.7-6.1-10.7Z"/><path d="M4 10.1C4 6.6 7.5 4.7 12 4.7s8 1.9 8 5.4c0 .3-.2.5-.5.5h-15c-.3 0-.5-.2-.5-.5Z"/><path class="line" d="M12 5c0-1.6.6-2.6 1.8-3.3"/>'
];
const suitMark=c=>`<svg class="suit" viewBox="0 0 24 24" aria-hidden="true">${suitShapes[c.chapter%4]}</svg>`;
const cardTall=153.6;
function cardPhoto(g,end){
const p=D.Mountains[g],y=clamp(end*107+17,66,104),w=Math.max(100,50/p.x,50/(1-p.x),(cardTall-y)/(1-p.y)*p.ratio),h=w/p.ratio,top=y-p.y*h,from=Math.max(Math.min(y-24,end*107-5),top+1);
return {w,top,left:50-p.x*w,from:from/cardTall*100,full:Math.max(from+14,y-5)/cardTall*100}
}
let cardPen=null;
function inkWidth(text){
try{cardPen??=document.createElement('canvas').getContext('2d');cardPen.font='680 50px -apple-system,system-ui,sans-serif';const w=cardPen.measureText(text).width/50-text.length*.05;if(w>0)return w}catch{}
return text.length*.49
}
function cardFit(word,note=''){
const parts=word.split(/\s+/),size=Math.min(note?.155:.2,.79/Math.max(...parts.map(inkWidth)),Math.sqrt(.83*(note?.26:.36)/(word.length*.6)));
let lines=1,row='';
for(const w of parts){const next=row?row+' '+w:w;if(row&&inkWidth(next)*size>.815){lines++;row=w}else row=next}
return{size,end:.2+lines*size*1.03+(note?.045+Math.ceil(note.length/29)*.075:0)}
}
function cardEnd(c,de,face,shown,note=''){
const word=c[de?'de':dialect],g=grade(c),{size,end}=cardFit(word,note),v=cardPhoto(g,end);
return `<span class="cardEnd" data-face="${face}" aria-hidden="${!shown}"><span class="cardFrame"><span class="cardView" style="--from:${v.from.toFixed(1)}%;--full:${v.full.toFixed(1)}%"><img alt="" src="${shots[g]}" style="width:${v.w.toFixed(1)}%;margin:${v.top.toFixed(1)}% 0 0 ${v.left.toFixed(1)}%"></span>
 <span class="cardIndex"><b>${levels[g]}</b>${suitMark(c)}</span>
 <span class="cardWord"><strong style="--type:${size.toFixed(4)}">${esc(word)}</strong>${note?`<small>${esc(note)}</small>`:''}</span></span></span>`
}
const twoEnds=(front,back)=>`<span class="twoEnds">${front}${back}</span>`;
function wallet(c,flip=false,single=false){
const word=c[flip?'de':dialect],saved=savedWord(c);
return `<div class="wordCard ${single?'singleCard':''} ${flip?'showingDE':''}" ${!single?'data-swipe="words"':''}>
 ${btn('turnWord:'+c.id+':'+Number(single),twoEnds(cardEnd(c,false,0,!flip),cardEnd(c,true,1,!!flip)),'wholeCard','Karte drehen, '+c[dialect]+', '+c.de)}
 ${btn('pin:'+c.id,ico('bookmark',22,saved),'cardPin',(saved?'Aus Merkliste entfernen':'Zur Merkliste hinzufügen')+', '+word)}
 </div>`
}
function turnCard(card,flip){
card.classList.toggle('showingDE',flip);
for(const end of card.querySelectorAll('[data-face]'))end.setAttribute('aria-hidden',String(Boolean(Number(end.dataset.face))!==flip));
card.classList.remove('lifted');void card.offsetWidth;card.classList.add('lifted')
}
let audio=null,clockId,activeVoice=0,clip=0,slow=false,recordingNow=null,request=0,stream=null,limitTimer,ownVoice={},spk=null,turn=0;
const keyName=()=>Object.keys(D.voice.split)[activeVoice];
const recording=()=>!!recordingNow||!!stream;
function cue(kind,options={}){const feel=playCue(kind,options);if(feel)options.delay?setTimeout(()=>buzz(feel),options.delay*1000):buzz(feel)}
function pause(){
if(globalThis.speechSynthesis?.speaking||globalThis.speechSynthesis?.pending)globalThis.speechSynthesis.cancel();
$('.playLine')?.classList.remove('playing');
clearInterval(clockId);if(audio){audio.pause();audio=null}
let playButton=$('[data-do="voice"]');if(playButton){playButton.innerHTML=ico('play',26,true);playButton.setAttribute('aria-label','Anhören')}
}
function stopCapture(cancel=false){
clearInterval(limitTimer);request++;
if(recordingNow&&recordingNow.state!=='inactive'){if(cancel)recordingNow.onstop=null;recordingNow.stop()}
if(stream)stream.getTracks().forEach(track=>track.stop());
stream=null;recordingNow=null
}
function cleanRecordings(){
for(const k of Object.keys(ownVoice))URL.revokeObjectURL(ownVoice[k]);
ownVoice={}
}
function stopMedia(){pause();stopCapture(true);cleanRecordings();if(place==='frei'){spk=null;turn=0}if(place==='studio')turn=0}
async function capture(){
if(recording()){stopCapture();return}
pause();
if(!navigator.mediaDevices?.getUserMedia||!window.MediaRecorder){note('Das Mikrofon ist hier nicht verfügbar. Sprich den Satz laut nach.');return}
const page=place,k=turn,token=++request;
try{
const s=await navigator.mediaDevices.getUserMedia({audio:true});
if(request!==token||page!==place||document.hidden){s.getTracks().forEach(t=>t.stop());return}
stream=s;const rec=recordingNow=new MediaRecorder(s),parts=[];
rec.ondataavailable=e=>{if(e.data.size)parts.push(e.data)};
rec.onstop=()=>{
if(page!==place||request!==token+1)return;
if(ownVoice[k])URL.revokeObjectURL(ownVoice[k]);
if(parts.length)ownVoice[k]=URL.createObjectURL(new Blob(parts,{type:rec.mimeType}));
draw()
};
rec.start();const limit=place==='frei'?45:12;let t=0;draw();
limitTimer=setInterval(()=>{
if(!recording()||token!==request)return;
t++;if($('#timeRec'))$('#timeRec').textContent='Aufnahme · '+t+' s';
if(t>=limit)stopCapture()
},1000)
}catch{if(token===request){stopCapture(true);note('Mikrofon nicht verfügbar. Du kannst ohne Aufnahme weiterüben.');draw()}}
}
function recorder(){
return `<div class="self"><div class="row">
 ${btn('capture',ico(recording()?'stop':'mic',20,recording())+'<span id="timeRec">'+(recording()?'Stopp':ownVoice[turn]?'Neu aufnehmen':'Aufnehmen')+'</span>','secondary')}
 ${ownVoice[turn]&&!recording()?btn('playMe:'+turn,ico('play',16,true)+'Meine Stimme','secondary'):''}
 </div><small class="muted">Beim Verlassen der Übung wird deine Aufnahme gelöscht.</small></div>`
}
function playFile(src,start=0,end=Infinity,rate=1){
pause();if(recording())return;
const a=audio=new Audio(src);a.onplaying=()=>{if(audio===a)$('.playLine')?.classList.add('playing')};
const finish=()=>{if(a===audio)pause()};
a.onended=finish;
a.onloadedmetadata=()=>{
if(a!==audio)return;
a.currentTime=start;a.playbackRate=rate;
a.play().catch(()=>{finish();note('Audio konnte nicht gestartet werden.')})
};
a.onerror=()=>{finish();note('Diese Aufnahme ist nicht verfügbar.')};
const b=$('[data-do="voice"]');if(b){b.innerHTML=ico('pause',25,true);b.setAttribute('aria-label','Anhalten')}
clockId=setInterval(()=>{
if(a!==audio)return;
if(a.currentTime>=end)finish();
if(Number.isFinite(a.duration))all('.wave i').forEach((e,i,arr)=>e.classList.toggle('lit',i/arr.length<(a.currentTime-start)/((end===Infinity?a.duration:end)-start)))
},30)
}
function voiceText(){
return [['Grüezi mitenand!',activeVoice<2?'Ich bi d’Anna.':'Ich bi de Luca.','Ich hett gärn es Gipfeli und en Kafi, bitte.','Merci vilmal und en schöne Tag!'],['Guten Tag zusammen!',activeVoice<2?'Ich bin Anna.':'Ich bin Luca.','Ich hätte gern ein Gipfeli und einen Kaffee, bitte.','Vielen Dank und einen schönen Tag!']]
}
function recordStudio(){
const cards=(activePack()||cat[peak][0]).cards.slice(0,5),at=clip%cards.length,c=cards[at];
const action=recording()?'Stoppen':ownVoice[0]?'Neu aufnehmen':'Aufnehmen';
return `<section class="night nightPage audioPage ownStudio"><img class="fullImg" alt="" src="${D.media[dialect==='zh'?'Zurich.jpg':'Bern.jpg']}">
 ${top('Sprechstudio',round('recordCycle','turn','Anderer Satz'))}
 <div class="soundBox">
 <div><div class="row"><small>${longName()} · ${esc((activePack()||cat[peak][0]).topic)}</small><small>${at+1} von ${cards.length}</small></div>
 <div class="stepBars">${cards.map((v,i)=>btn('clip:'+i,'',i===at?'active':'','Satz '+(i+1))).join('')}</div></div>
 <div class="voiceTitle coming"><h1>${esc(wordExample(c))}</h1><p>${esc(c[dialect])} · ${esc(c.de)}</p></div>
 <div class="swaps">${round('clip:'+((at+cards.length-1)%cards.length),'back','Vorheriger Satz')}${btn('capture',ico(recording()?'stop':'mic',31,true),'main rec',action)}${round('recordCycle','next','Nächster Satz')}</div>
 <div class="center"><span id="timeRec">${action}</span></div>
 <div class="stack">${ownVoice[0]&&!recording()?btn('playMe:0',ico('play',19,true)+'Meine Stimme anhören','main'):''}
 ${btn('frei','Frei antworten','secondary')}<small class="muted center">Die Aufnahme wird beim Wechsel gelöscht.</small></div>
 </div></section>`
}
const soundBars={"be-g01.mp3":[0,1,1,1,2,14,39,40,46,41,55,55,63,90,100,85,78,79,61,68,66,65,62,61,65,61,71,65,38,32,28,20,17,14,13,12,13,15,39,63,44,31,26,32,22,23,19,16,15,15,17,27,22,25,17,23,20,20,20,19,15,14,13,12,13,12,10,8,6,5,6,5,4,3,2,0],"be-g02.mp3":[0,1,4,11,24,38,55,84,61,38,64,67,59,70,69,57,54,38,17,12,14,16,28,68,57,53,45,26,39,15,39,100,73,69,76,69,49,42,19,12,12,13,10,6,18,69,88,70,39,50,60,62,57,46,48,40,40,34,26,26,22,27,22,19,16,20,16,17,11,7,5,4,3,2,1,0],"be-g05.mp3":[0,0,0,1,20,46,45,80,82,72,66,69,64,58,42,18,18,19,16,16,13,21,56,100,66,39,39,56,68,61,53,62,69,59,62,55,64,65,60,63,55,52,41,24,52,42,19,17,11,43,36,46,74,51,29,36,25,28,34,27,30,23,17,15,11,10,8,6,6,6,4,4,3,2,1,0],"be-g09.mp3":[0,0,0,0,1,2,2,4,1,2,5,2,4,17,24,36,52,44,54,41,100,79,59,58,54,51,55,55,57,61,63,65,67,72,73,76,74,73,73,72,71,68,68,69,69,66,64,61,55,45,39,19,19,20,18,15,14,11,9,7,6,5,4,3,2,1,1,1,0,0,0,0,0,0,0,0],"be-g12.mp3":[0,0,0,2,3,3,4,66,73,76,86,77,80,75,71,74,78,54,57,69,67,80,47,30,22,20,21,23,22,17,15,12,11,11,12,12,12,12,12,33,100,73,67,61,57,64,59,63,61,60,67,63,61,66,65,60,54,34,23,19,14,14,11,9,6,6,6,6,5,5,3,1,0,0,0,0],"zh-g01.mp3":[0,2,1,1,3,4,4,14,26,13,64,92,68,47,84,88,92,98,100,94,86,83,76,79,74,84,73,59,17,7,3,2,2,2,4,5,6,8,9,9,10,11,11,12,18,63,76,86,73,71,58,53,48,45,36,32,28,27,28,24,17,17,14,11,6,3,2,1,1,1,1,1,1,0,0,0],"zh-g02.mp3":[0,1,4,20,30,80,66,61,91,93,83,75,69,78,71,25,4,2,4,8,9,12,11,69,93,90,93,94,92,91,90,87,90,46,14,6,3,2,10,29,90,100,66,60,55,64,70,59,49,45,42,39,31,25,21,27,26,22,7,2,7,6,6,7,7,6,5,5,5,2,2,1,1,0,0,0],"zh-g05.mp3":[0,0,0,0,8,17,37,61,84,83,80,85,80,71,50,9,4,3,2,2,3,14,56,76,69,58,67,79,82,78,76,72,74,82,82,84,80,78,76,75,85,100,53,38,43,22,5,2,3,4,19,47,76,77,75,71,62,44,38,31,27,24,24,18,16,12,9,6,3,2,2,1,1,0,0,0],"zh-g09.mp3":[0,0,0,0,0,2,8,3,5,6,7,38,65,84,96,100,90,79,76,75,76,79,80,80,80,80,80,73,76,78,69,70,62,61,56,53,53,51,54,53,53,46,48,42,39,34,24,21,17,14,12,9,8,7,6,5,3,3,2,2,2,2,2,1,1,1,1,1,1,0,0,0,0,0,0,0],"zh-g12.mp3":[0,0,0,0,1,3,12,44,53,66,82,94,97,100,86,84,76,80,86,82,74,40,13,12,9,9,7,7,6,5,5,5,5,6,6,7,7,7,7,15,55,64,64,68,66,62,65,60,57,59,57,52,52,48,45,39,33,35,30,28,23,15,9,3,2,2,1,1,1,1,1,0,0,0,0,0]};
let studioSet='auto';
const studioMode=()=>studioSet==='auto'?(dialect==='be'?'short':'scene'):studioSet;
const audioVocabulary=()=>['g01','g02','g05','g09','g12'].map(findWord);
const studioWords=()=>studioMode()==='short'?audioVocabulary():(activePack()||cat[peak][0]).cards;
function studioData(){
const mode=studioMode(),scene=mode==='scene'&&dialect==='zh';
if(scene){
const [s,d]=voiceText(),at=clip%s.length;
return {scene,at,len:s.length,word:s[at],gloss:d[at],wave:D.voice.phrases[keyName()][at],info:'Zürichdeutsch'}
}
const cards=studioWords(),at=clip%cards.length,c=cards[at],sound=dialect+'-'+c.id+'.mp3',voice=D.media[sound];
return {at,len:cards.length,c,sound:voice?sound:null,word:c[dialect],gloss:c.de,wave:voice?soundBars[sound].map(n=>n*.01):null,info:voice?longName():'Hochdeutsch'}
}
function soundWave(data,n=80){
return `<span class="wave" aria-hidden="true">${data.slice(0,n).map(v=>'<i style="height:'+Math.max(3,100*v)+'%"></i>').join('')}</span>`
}
function studioTile(){
const d=studioData();
return btn('studio',`<span class="soundDot">${ico('play',18,true)}</span><span><small>${d.wave?'Hörstudio':'Hochdeutsch hören'}</small><b>${esc(d.wave?d.word:d.gloss)}</b></span>${d.wave?soundWave(d.wave,40):ico('phones',25)}`,'audioTile')
}
function studio(){
const d=studioData(),mode=studioMode();
const tab=[...(dialect==='zh'?[['scene','Bäckerei']]:[]),['short','Begrüssen'],['hike','Etappe']];
return `<section class="night nightPage audioPage audioLab"><img class="fullImg" alt="" src="${D.media[(d.scene?'Bakery':cityPhoto())+'.jpg']}">
 ${top('Hörstudio',round('nachsprechen','mic','Sätze aufnehmen'))}
 <div class="soundBox scroll">
 <div><div class="seg">${tab.map(([id,label])=>btn('studioSet:'+id,label,mode===id?'active':'')).join('')}</div>
 <div class="upline"><div class="row"><small>${d.info}</small>
 ${d.scene?btn('selectVoice',(activeVoice<2?'Heidi':'Dominic')+' '+(activeVoice%2+1)+ico('down',15),'pill'):btn('speed',slow?'0,75×':'1×','pill','Tempo ändern')}</div></div>
 <div class="stepBars">${Array.from({length:d.len},(_,i)=>btn('clip:'+i,'',i===d.at?'active':'','Satz '+(i+1))).join('')}</div></div>
 <div class="voiceTitle coming" data-swipe="listen"><h1 style="font-size:${Math.min(44,termSize(d.word))}px">${esc(d.word)}</h1><p>${esc(d.gloss)}</p></div>
 ${d.wave?soundWave(d.wave):`<div class="audioMeaning">${ico('phones',28)} Hör die deutsche Bedeutung und sprich den Dialekt nach.</div>`}
 <div class="swaps">${round('clip:'+((d.at+d.len-1)%d.len),'back','Zurück')}${btn('voice',ico('play',26,true),'main playLine','Anhören')}${round('clip:'+((d.at+1)%d.len),'next','Weiter')}</div>
 <div class="row"><small class="muted">${d.at+1} von ${d.len}</small>${d.scene?btn('speed',slow?'0,75×':'1×','pill','Tempo ändern'):btn('wordInfo:'+d.c.id,ico('book',18)+'Wort ansehen','pill')}</div>
 ${recorder()}
 ${primary('listening','Hörquiz starten')}</div></section>`
}
function switchSample(dir){
const d=studioData();
soundAction('clip','',(d.at+dir+d.len)%d.len)
}
function playStudio(){
if(audio||$('.playLine.playing')){pause();return}
if(recording()){note('Beende zuerst die Aufnahme.');return}
const d=studioData();
if(d.scene){
const k=keyName(),s=D.voice.split[k];
playFile(D.media[k+'.mp3'],s[d.at],s[d.at+1],slow?.75:1)
}else playQuestion({...listenTask(d.c),slow})
}
function listening(){
if(!studioData().scene){
const cards=studioWords(),sel=shuffle(cards).slice(0,5);
launch('Hörtraining',sel.map(listenTask));return
}
const quiz=[['Wer stellt sich vor?',activeVoice<2?'Anna':'Luca',['Anna','Luca','Nina']],['Was wird bestellt?','Ein Gipfeli und ein Kaffee',['Ein Gipfeli und ein Kaffee','Zwei Gipfeli','Ein Brot und ein Tee']],['Was wünscht die Person am Schluss?','Einen schönen Tag',['Einen schönen Tag','Gute Besserung','Eine gute Reise']]];
launch('Hörtraining',quiz.map(([title,yes,opts])=>({type:'quiz',hint:'In der Bäckerei · Hör zu',clip:keyName(),title,yes,a:shuffle(opts)})));
}
function pickSpeech(ch=chapter()){
const set=D.Speaking.filter(x=>x.chapter===ch),b=book().speaking;
return set.sort((x,y)=>(b[x.id]||0)-(b[y.id]||0))[0]
}
function freestyle(){
if(!spk){spk=pickSpeech();turn=0}
const q=spk.turns[turn],done=turn===2;
return `<section class="night nightPage audioPage"><img class="fullImg" alt="" src="${shots[peak]}">
 ${top('Frei sprechen')}
 <div class="soundBox"><div class="row"><b>${locationName()} · ${title(spk.chapter)}</b><small>${done?'Vergleich':(turn+1)+' von 2'}</small></div>
 ${done?`<div class="scroll">${spk.turns.map((x,i)=>`<div class="sample"><p>${esc(x.prompt[dialect])}</p><small>Eine mögliche Antwort</small><h3>${esc(x.example[dialect])}</h3>${ownVoice[i]?btn('playMe:'+i,'Meine Antwort '+ico('play',15,true),'pill'):''}</div>`).join('')}</div><p>Wie sicher hast du geantwortet?</p><div class="splitRows" style="margin-top:17px">${btn('rate:1','Nochmal üben','secondary')}${primary('rate:3','Das ging gut')}</div>`:
`<div class="freeQuestion coming">
 <div class="roleArt">${art(spk.chapter)}<b>${turn?'Rückfrage':'Deine Situation'}</b></div>
 <h1>${esc(q.prompt[dialect])}</h1><p>${esc(q.directions.de)}</p></div>
 ${recorder()}<div class="stack">${primary('spoke',turn?'Antworten vergleichen':'Ich habe geantwortet')}</div>`}
 </div></section>`
}
function soundAction(a,arg,i){
switch(a){
case 'recordCycle':stopMedia();clip=(clip+1)%5;draw();break;
case 'hearCard':if(D.media[dialect+'-'+arg+'.mp3'])playFile(D.media[dialect+'-'+arg+'.mp3']);break;
case 'studioSet':stopMedia();clip=0;studioSet=arg;draw();break;
case 'selectVoice':sheet('Stimme wählen',`<div class="settingList">${['Heidi','Dominic'].flatMap((name,j)=>[0,1].map(n=>entry('readVoice:'+(2*j+n),name,'Version '+(n+1),'sound',activeVoice===2*j+n?ico('check',22):''))).join('')}</div>`);break;
case 'readVoice':stopMedia();dismiss();activeVoice=i;draw();break;
case 'voice':playStudio();break;
case 'person':case 'take':case 'clip':stopMedia();if(a==='person')activeVoice=i*2+activeVoice%2;else if(a==='take')activeVoice=activeVoice^1;else clip=i;draw();break;
case 'speed':slow=!slow;pause();draw();break;
case 'listening':listening();break;
case 'listenQ':playFile(D.media[keyName()+'.mp3']);break;
case 'capture':capture();break;
case 'playMe':if(ownVoice[i])playFile(ownVoice[i]);break;
case 'speak':go('frei');spk=pickSpeech(i);turn=0;draw();break;
case 'spoke':if(recording()){stopCapture();return true}request++;pause();turn++;draw();break;
case 'rate':historyFor(today(),true).spoken+=spk.turns.length;book().speaking[spk.id]=today()+i;logRound({kind:'Frei sprechen',points:3});storeIt();cue('save');back();note('Frei gesprochen · +3 Punkte');break;
default:return false
}
return true
}
let exam = null;
let certChoice = null;
const certData = () => D.Assessment;
const certLevel = () => certChoice?.region === dialect && certChoice?.peak === peak ? certChoice.index : peak;
const certSum = scores => scores.reduce((total, n) => total + n, 0);
const certPassed = scores => Array.isArray(scores) && scores.length === 4 &&
scores.every(n => Number.isInteger(n) && n >= 3 && n <= 5) && certSum(scores) >= 16;
function certDate(iso) {
const date = new Date(iso+'T12:00:00Z');
return Number.isFinite(+date) && date.toISOString().slice(0,10) === iso ?
date.toLocaleDateString('de-CH', {day:'numeric', month:'long', year:'numeric', timeZone:'UTC'}) : '';
}
function certValid(record, code, region) {
return !!record && record.version === certData()?.version && record.region === region &&
['zh','be'].includes(region) && record.code === code && levels.includes(code) &&
typeof record.date === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(record.date) &&
!!certDate(record.date) && certPassed(record.scores);
}
function certSaved(code) {
const r = book().certificates?.[code];
return certValid(r, code, dialect) && !r.sample ? r : null;
}
function certSample(code) {
return {code, region:dialect, version:certData().version, date:'2026-12-16', scores:[5,4,4,5], sample:true};
}
function certName(raw) {
const s = String(raw ?? '').normalize('NFC').trim().replace(/\s+/gu,' ');
return /^[\p{Letter}\p{Mark} .,'’ʼ·‐‑-]+$/u.test(s) && /\p{Letter}/u.test(s) && [...s].length <= 80 ? s : '';
}
const certNewNumber=()=>String(Math.floor(1e5+Math.random()*9e5));
function certNumber(record) {
let n=/^\d{6}$/.test(record.no)?record.no:'';
if(record.sample)n='000000';
if(!n){let h=7;for(const ch of record.region+record.code+record.date+record.scores)h=(h*31+ch.charCodeAt(0))%900000;n=String(100000+h)}
return record.code+' '+n.slice(0,3)+' '+n.slice(3);
}
function certFields(record, name, sample) {
if(!certValid(record,record?.code,dialect) || (record.sample && !sample) || !certName(name)) throw Error('Ungültige Angaben');
return {code:record.code, name:sample?'Max Mustermann':certName(name), date:certDate(record.date), number:certNumber(record)};
}
const certPage={width:1240,height:1754,left:118,right:1122,pt:595.28/1240};
const certInk='141619',certGrey='5f646d',certRed='da291c';
const certMeans={
A1:'Versteht kurze Alltagstexte auf {d}, darunter Namen, Orte und Zeiten, Angaben zu Personen sowie Grüsse, Bitten und Einladungen.',
A2:'Versteht kurze Texte zu Einkäufen und Terminen auf {d}, darunter Mengen, Zahlen und Reihenfolgen sowie Nachfragen und Wünsche.',
B1:'Versteht Absprachen auf Reisen und im Betrieb auf {d}, darunter verbindliche Angaben, Änderungen und ihre Folgen sowie Vorschläge.',
B2:'Versteht Texte zu Arbeit und Wohnen auf {d}, darunter Redewendungen, Fristen und Kosten, Bedingungen sowie Einwände.',
C1:'Versteht Zwischentöne im Beruf auf {d}, darunter bildhafte Wendungen, Zusagen und Vorbehalte sowie Ironie und indirekte Bitten.',
C2:'Versteht kurze, anspruchsvolle Texte auf {d}, auch Doppelsinn, Zitate, indirekte Rede, verdeckte Kritik und Sprachwitz.'
};
function certWrap(text, size, bold) {
const lines=[''];
for(const word of text.split(' ')){
const next=(lines.at(-1)+' '+word).trim();
if(lines.at(-1)&&certMeasure(next,size,bold)>certPage.right-certPage.left-40)lines.push(word);else lines[lines.length-1]=next;
}
return lines;
}
function certNameLines(text) {
const fit=(t,max)=>Math.min(max,(certPage.right-certPage.left)*100/certMeasure(t,100,true));
if(fit(text,66)>=46)return [{text,size:fit(text,66),y:676}];
const letters=typeof Intl.Segmenter==='function' ? [...new Intl.Segmenter().segment(text)].map(x=>x.segment) : [...text];
const mid=Math.floor(letters.length/2);
let cut=mid;
for(let k=0;k<=mid/2;k++){
if(letters[mid+k]===' '){cut=mid+k;break}
if(letters[mid-k]===' '){cut=mid-k;break}
}
const lines=[letters.slice(0,cut).join('').trim(),letters.slice(cut).join('').trim()].filter(Boolean),size=Math.min(...lines.map(t=>fit(t,44)));
return lines.map((t,i)=>({text:t,size,y:lines.length>1?645+i*47:676}));
}
function certItems(fields, sample) {
const x=certPage.left,r=certPage.right,part=84/32,list=[];
const box=(x,y,w,h,color)=>list.push({x,y,w,h,color}),write=(text,x,y,size,color,more)=>list.push({text,x,y,size,color,...more});
box(x,112,84,84,certRed);
box(x+13*part,112+6*part,6*part,20*part,'ffffff');box(x+6*part,112+13*part,20*part,6*part,'ffffff');
write('SwissTalk',x+108,168,42,certInk,{bold:true});
if(sample)write('MUSTER',r,168,34,'c9cdd3',{bold:true,right:true});
write('Zertifikat',x-4,440,104,certInk,{bold:true});
write(fields.code,r+(fields.code.endsWith('1')?25:5),440,190,certRed,{bold:true,right:true});
box(x,498.5,r-x,3,certInk);
write('Ausgestellt für',x,592,22,certGrey);
for(const l of certNameLines(fields.name))write(l.text,x-2,l.y,l.size,certInk,{bold:true});
write('hat den Abschlusstest der Stufe '+fields.code+' in Schweizerdeutsch bestanden.',x,748,27,certInk);
let y=850;
for(const [name,value] of [['Dialekt',longName()],['Stufe',fields.code+' im SwissTalk-Kurs'],['Geprüft','Leseverständnis'],['Datum',fields.date],['Nummer',fields.number]]){
box(x,y-.6,r-x,1.2,'d6d9de');write(name,x,y+39.7,21,certGrey);write(value,x+300,y+39.7,23,certInk,{bold:true});y+=62;
}
box(x,y-.6,r-x,1.2,'d6d9de');
write('Das bedeutet '+fields.code,x,y+92,22,certInk,{bold:true});
certWrap(certMeans[fields.code].replace('{d}',longName()),24).forEach((t,i)=>write(t,x,y+130+38*i,24,certInk));
box(x,1603.4,r-x,1.2,'d6d9de');
write('Selbsttest ohne Aufsicht. Die Stufe bezieht sich auf den SwissTalk-Kurs, kein anerkannter GER-Nachweis.',x,1644,17.5,certGrey);
return list;
}
function certBrandParts(mark,color) {
return mark.shapes.map(shape=>{
const fill=shape.color==='151515'?color:'#'+shape.color;
const path=shape.commands.map(c=>c.op+c.p.join(' ')).join(' ');
return '<path d="'+path+'" fill="'+esc(fill)+'" fill-rule="evenodd"/>';
}).join('');
}
function certWordmark(height=32,color='currentColor') {
const m=certData()?.layout?.mark;
if(!m?.shapes)return '<span>SwissTalk</span>';
const h=Number.isFinite(height)&&height>0?height:32;
return '<svg width="'+h*m.width/m.height+'" height="'+h+'" viewBox="0 0 '+m.width+' '+m.height+'" aria-label="SwissTalk" role="img">'+certBrandParts(m,color)+'</svg>';
}
function certPreview(record, sample=true, raw='') {
const fields=certFields(record,'Max Mustermann',sample);
if(!sample) fields.name=certName(raw)||'Dein Name';
const n=v=>+v.toFixed(2);
return '<svg aria-hidden="true" class="certPreview" viewBox="0 0 '+certPage.width+' '+certPage.height+'" font-family="Helvetica,Arial,sans-serif">'+certItems(fields,sample).map(t=>t.text===undefined?
'<rect x="'+n(t.x)+'" y="'+n(t.y)+'" width="'+n(t.w)+'" height="'+n(t.h)+'" fill="#'+t.color+'"/>':
'<text x="'+t.x+'" y="'+n(t.y)+'"'+(t.right?' text-anchor="end"':'')+' font-size="'+n(t.size)+'" fill="#'+t.color+'"'+(t.bold?' font-weight="bold"':'')+'>'+esc(t.text)+'</text>').join('')+'</svg>';
}
function certAnsi(text) {
const extras='€\0‚ƒ„…†‡ˆ‰Š‹Œ\0Ž\0\0‘’“”•\u2013\u2014˜™š›œ\0žŸ';
let hex='';
for(const ch of text) {
let n=ch.codePointAt(0);
if(n>255 || (n>=127 && n<160)){
const i=extras.indexOf(ch);
if(i<0) return null;
n=128+i;
}
hex+=n.toString(16).padStart(2,'0');
}
return hex;
}
function certUnicode(text) {
let hex='FEFF';
for(let i=0;i<text.length;i++)hex+=text.charCodeAt(i).toString(16).padStart(4,'0');
return hex;
}
function certMeasure(text, size, bold) {
const ctx=typeof document==='undefined' ? null : document.createElement('canvas').getContext('2d');
if(ctx) {
ctx.font=(bold?'bold ':'')+size+'px Helvetica,Arial,"PingFang SC","Hiragino Sans","Apple SD Gothic Neo","Noto Sans CJK SC","Microsoft YaHei",sans-serif';
ctx.fontKerning='none';
return ctx.measureText(text).width;
}
const widths=[278,333,474,556,556,889,722,238,333,333,389,584,278,333,278,278,
556,556,556,556,556,556,556,556,556,556,333,333,584,584,584,611,975,
722,722,722,722,667,611,778,722,278,556,722,611,833,722,778,667,778,722,667,611,722,667,944,667,667,611,
333,278,333,584,556,333,
556,611,556,611,556,333,611,611,278,278,556,278,889,611,611,611,611,389,556,333,611,556,778,556,556,500];
return [...text.normalize('NFD')].reduce((w,c)=>w+(/\p{Mark}/u.test(c)?0:widths[c.charCodeAt(0)-32]||1000),0)*size/1000;
}
function certNameImage(text, size, width) {
const scale=5, canvas=document.createElement('canvas');
const height=size*1.9;
canvas.width=Math.ceil((width+8)*scale);
canvas.height=Math.ceil(height*scale);
const ctx=canvas.getContext('2d');
if(!ctx)throw Error('Kein Bild verfügbar');
ctx.scale(scale,scale);
ctx.fillStyle='#fff';ctx.fillRect(0,0,canvas.width/scale,canvas.height/scale);
ctx.fillStyle='#'+certInk;ctx.font='bold '+size+'px Helvetica,Arial,"PingFang SC","Hiragino Sans","Apple SD Gothic Neo","Noto Sans CJK SC","Microsoft YaHei",sans-serif';
ctx.direction=/^[\p{Script=Arabic}\p{Script=Hebrew}]/u.test(text)?'rtl':'ltr';
ctx.textAlign='left';ctx.fontKerning='none';ctx.fillText(text,4,1.28*size,width);
const jpeg=canvas.toDataURL('image/jpeg',.99);
if(!jpeg.startsWith('data:image/jpeg;base64,'))throw Error('Bildformat nicht verfügbar');
return {data:atob(jpeg.split(',')[1]),w:canvas.width,h:canvas.height,scale};
}
function certPDF(record,name,sample=false) {
if(!sample&&(!premiumOn()||record!==certSaved(record.code)))throw Error('A passed test and Premium are required');
const fields=certFields(record,name,sample),k=certPage.pt,W=595.28,H=841.89,images=[];
const num=n=>String(+n.toFixed(4));
const rgb=hex=>hex.match(/../g).map(s=>num(parseInt(s,16)/255)).join(' ');
let contents='';
const cmd=s=>{contents+=s+'\n'};
const stream=(data,props='')=>'<< '+props+' /Length '+data.length+' >>\nstream\n'+data+'\nendstream';
cmd('1 1 1 rg 0 0 '+W+' '+H+' re f');
for(const t of certItems(fields,sample)){
if(t.text===undefined){cmd(rgb(t.color)+' rg '+num(t.x*k)+' '+num(Math.max(0,H-(t.y+t.h)*k))+' '+num(t.w*k)+' '+num(t.h===certPage.height?H:t.h*k)+' re f');continue}
const size=t.size*k,y=H-t.y*k,encoded=certAnsi(t.text),w=t.right||encoded===null?certMeasure(t.text,size,t.bold):0,x=t.x*k-(t.right?w:0);
if(encoded!==null){
cmd('BT '+rgb(t.color)+' rg /'+(t.bold?'B':'R')+' '+num(size)+' Tf '+num(x)+' '+num(y)+' Td <'+encoded+'> Tj ET');
} else {
const im=certNameImage(t.text,size,w);
images.push(im);
cmd('/Span << /ActualText <'+certUnicode(t.text)+'> >> BDC');
cmd('BT /B '+num(size)+' Tf 3 Tr '+num(x)+' '+num(y)+' Td <20> Tj 0 Tr ET');
cmd('q '+num(x-1)+' '+num(y-.26*size)+' '+num(w+4)+' '+num(1.24*size)+' re W n '+num(im.w/im.scale)+' 0 0 '+num(im.h/im.scale)+' '+num(x-4)+' '+num(y+1.28*size-im.h/im.scale)+' cm /Im'+images.length+' Do Q');
cmd('EMC');
}
}
const xObjects=images.map((_,i)=>'/Im'+(i+1)+' '+(8+i)+' 0 R').join(' ');
const objects=[
'<< /Type /Catalog /Pages 2 0 R /Lang (de-CH) >>',
'<< /Type /Pages /Count 1 /Kids [3 0 R] >>',
'<< /Type /Page /Parent 2 0 R /MediaBox [0 0 '+W+' '+H+'] /Resources << /Font << /R 4 0 R /B 5 0 R >> /XObject << '+xObjects+' >> >> /Contents 6 0 R >>',
'<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>',
'<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold /Encoding /WinAnsiEncoding >>',
stream(contents),
'<< /Title (SwissTalk '+record.code+' - Zertifikat'+(sample?' - MUSTER':'')+') /Creator (SwissTalk) >>',
...images.map(im=>stream(im.data,'/Type /XObject /Subtype /Image /Width '+im.w+' /Height '+im.h+' /BitsPerComponent 8 /ColorSpace /DeviceRGB /Filter /DCTDecode'))
];
let pdf='%PDF-1.7\n%\xE2\xE3\xCF\xD3\n',xref='0000000000 65535 f \n';
objects.forEach((object,i)=>{
xref+=String(pdf.length).padStart(10,'0')+' 00000 n \n';
pdf+=(i+1)+' 0 obj\n'+object+'\nendobj\n';
});
const offset=pdf.length;
pdf+='xref\n0 '+(objects.length+1)+'\n'+xref+'trailer\n<< /Size '+(objects.length+1)+' /Root 1 0 R /Info 7 0 R >>\nstartxref\n'+offset+'\n%%EOF\n';
return Uint8Array.from(pdf,c=>c.charCodeAt(0));
}
function certSavePDF(record, raw, sample=false) {
if(!sample&&(!premiumOn()||record!==certSaved(record.code))){featureSheet('diplom');return}
const name=certName(raw);
if(!name){note('Gib einen Namen mit höchstens 80 Zeichen ein.');return}
try {
const file=certPDF(record,name,sample), link=document.createElement('a');
const url=URL.createObjectURL(new Blob([file],{type:'application/pdf'}));
link.download='SwissTalk-'+record.code+'-'+(record.region==='zh'?'Zuerichdeutsch':'Berndeutsch')+(sample?'-Muster':'')+'.pdf';
link.href=url;link.hidden=true;document.body.append(link);link.click();link.remove();
setTimeout(()=>URL.revokeObjectURL(url),60000);
dismiss();cue('save');
} catch {note('Das PDF konnte nicht erstellt werden. Versuch es erneut.')}
}
function certInfo() {
sheet('So läuft der Test', `<div class="copy certCopy">
 <p>Du liest 20 kurze Texte auf ${longName()}. Wähle jeweils eine Antwort auf Hochdeutsch. Erst mit «Abgeben» ist deine Wahl verbindlich.</p>
 <h3>Wann bestehe ich?</h3>
 <p>Der Test prüft vier Bereiche: Wortschatz, Einzelheiten, Zusammenhänge sowie Absicht und Ton. Vier Fehler sind erlaubt, höchstens zwei davon im gleichen Bereich.</p>
 <p>Du siehst die Lösungen am Schluss. Bei einer Wiederholung werden dieselben Fragen und Antworten neu gemischt. Einmal bestanden bleibt bestanden. Wenn du unterbrichst, geht es später bei derselben Frage weiter.</p>
 <h3>Was zeigt das PDF?</h3>
 <p>Der Selbsttest und das Ergebnis sind gratis. Mit Premium kannst du nach dem Bestehen das PDF ohne Aufpreis speichern.</p>
 <p>Es nennt Name, Dialekt, Stufe, Datum und eine Nummer und sagt, was die Stufe bedeutet. Den Namen trägst du erst beim Speichern ein.</p>
 <p>Der Test findet ohne Aufsicht und Identitätsprüfung statt. Hören, Sprechen und freies Schreiben werden nicht geprüft. Die Kursstufe ist kein anerkannter GER-Sprachnachweis.</p>
 </div>${primary('dismiss','Verstanden')}`);
}
function certOpenTest(code) {
const o=book().certOpen?.[code],stage=certData()?.stages[code];
if(!o||!stage||o.version!==certData().version||!Array.isArray(o.ids)||!Array.isArray(o.orders)||!Array.isArray(o.answers)||
o.ids.length!==20||o.orders.length!==20||!o.answers.length||o.answers.length>=20||new Set(o.ids).size!==20)return null;
const fits=o.ids.every(id=>stage.items.some(q=>q.id===id))&&o.orders.every(r=>Array.isArray(r)&&[...r].sort().join()==='0,1,2,3')&&
o.answers.every(k=>Number.isInteger(k)&&k>=0&&k<4);
return fits?o:null;
}
function certKeep() {
if(!exam)return;
const b=book(),open={...b.certOpen};
if(exam.finished||!exam.answers.length)delete open[exam.code];
else open[exam.code]={version:certData().version,ids:exam.qs.map(q=>q.id),orders:exam.qs.map(q=>q.places),answers:[...exam.answers]};
b.certOpen=open;storeIt();
}
const certPremium=i=>premiumOn()?'certName:'+i:'benefit:diplom';
const certPremiumText=()=>premiumOn()?'PDF mit deinem Namen':'PDF mit Premium';
const certHonest='<p class="certHonest">Selbsttest ohne Aufsicht, kein GER-Nachweis</p>';
function certHead_app(i) {
const code=levels[i],pass=certSaved(code);
return `<h1>${pass?code+' bestanden':'Zertifikat '+code}</h1><p>${pass?'Am '+certDate(pass.date):esc(certData().stages[code].topic)+'. 20 Fragen, gratis.'}</p>`;
}
function certActions_app(i) {
const code=levels[i],pass=certSaved(code),open=certOpenTest(code);
const [action,text]=open?['certResume:'+i,'Weiter bei Frage '+(open.answers.length+1)]:pass?[certPremium(i),certPremiumText()]:['certStart:'+i,'Test '+code+' starten'];
return `${btn(action,text,'pmGo')}<div class="pmLinks">${open||pass?btn('certStart:'+i,open?'Neu beginnen':'Nochmals testen'):btn('certView:'+i,'Muster ansehen')}${btn('certInfo','So läuft der Test')}</div>${certHonest}`;
}
function certificates() {
if(!certData())return overview();
const at=certLevel();
return `<section class="night pmPage certPage"><img class="certPhoto" alt="" src="${shots[at]}">${round('back','back','Zurück')}
 <div class="certShelf" tabindex="-1">${levels.map((code,i)=>{const pass=certSaved(code);
return `<div class="certItem">${btn('certView:'+i,certPreview(pass||certSample(code),!pass),'certSheet',pass?'Dein Zertifikat '+code+' ansehen':'Muster '+code+' ansehen')}</div>`}).join('')}</div>
 <div class="certBelow"><div class="certHead" role="status">${certHead(at)}</div>
 <div class="pmLevels" role="group" aria-label="Stufe">${levels.map((t,k)=>btn('certLevel:'+k,t,certSaved(t)?'passed':'',t+(certSaved(t)?', bestanden':certOpenTest(t)?', angefangen':'')).replace('<button ',`<button aria-pressed="${k===at}" `)).join('')}</div>
 <div class="certDo">${certActions(at)}</div></div></section>`;
}
function bindCerts() {
const shelf=$('.certShelf');if(!shelf)return;
const middle=el=>el.offsetLeft+el.offsetWidth/2,first=shelf.children[certLevel()];
shelf.scrollLeft=middle(first)-shelf.clientWidth/2;let wait;
shelf.addEventListener('scroll',()=>{clearTimeout(wait);wait=setTimeout(()=>{
if(!shelf.isConnected)return;
const mid=shelf.scrollLeft+shelf.clientWidth/2,far=k=>Math.abs(middle(shelf.children[k])-mid),i=levels.reduce((best,_,k)=>far(k)<far(best)?k:best,0);
if(i!==certLevel())certShow(i);
},70)},{passive:true});
}
function certShow(i) {
certChoice={region:dialect,peak,index:i};buzz('select');
const page=$('.certPage'),old=page?.querySelector('.certPhoto');if(!page||!old)return;
page.querySelector('.certHead').innerHTML=certHead(i);page.querySelector('.certDo').innerHTML=certActions(i);
page.querySelectorAll('.pmLevels button').forEach((b,k)=>b.setAttribute('aria-pressed',String(k===i)));
page.querySelectorAll('.certPhoto.old').forEach(e=>e.remove());
const photo=old.cloneNode();photo.src=shots[i];old.classList.add('old');old.after(photo);setTimeout(()=>old.remove(),700);
}
function certView(i) {
const code=levels[i],pass=certSaved(code);
sheet(pass?'Dein Zertifikat '+code:'Muster '+code,`<div class="certLarge">${certPreview(pass||certSample(code),!pass)}</div>${
pass?primary(certPremium(i),certPremiumText()):primary('sampleCertificate:'+i,'Muster als PDF sichern')}`);
}
function certBegin(code,qs,answers) {
const scores=[0,0,0,0];
answers.forEach((k,n)=>{if(qs[n].order[k]===qs[n].correct)scores[qs[n].skill]++});
exam={code,region:dialect,qs,answers:[...answers],picked:null,scores,finished:false};
certChoice={region:dialect,peak,index:levels.indexOf(code)};
cue('tap');go('klausur');
}
const certQuestion=(q,places)=>({id:q.id,skill:q.skill,text:q[dialect],task:q.task,places,order:places.map(k=>q.options[k]),correct:q.options[0],reason:q.reason});
function certStart_app(i) {
const code=levels[i], stage=certData().stages[code];
if(!stage||stage.items.length!==20){note('Dieser Test ist gerade nicht verfügbar.');return}
if(book().certOpen?.[code]){book().certOpen={...book().certOpen};delete book().certOpen[code];storeIt()}
certBegin(code,shuffle(stage.items).map(q=>certQuestion(q,shuffle([0,1,2,3]))),[]);
}
function certResume_app(i) {
const code=levels[i],open=certOpenTest(code);
if(!open){certStart(i);return}
const items=new Map(certData().stages[code].items.map(q=>[q.id,q]));
certBegin(code,open.ids.map((id,n)=>certQuestion(items.get(id),open.orders[n])),open.answers);
}
function certLeave() {
if(!exam?.answers.length||exam.region!==dialect){exam=null;go(trail.pop()||'pruefung',false);return}
sheet('Pause',`<p>Deine ${exam.answers.length===1?'erste Antwort ist':exam.answers.length+' Antworten sind'} gespeichert. Du kannst später bei Frage ${exam.answers.length+1} weitermachen.</p>${primary('dismiss','Weitermachen')}${btn('quitTest','Später weiter','ghost')}`);
}
const certHelp=[['Übe zuerst den Wortschatz','cards','Karteikarten üben'],['Achte mehr auf Einzelheiten','talk','Dialog üben'],
['Achte mehr auf Zusammenhänge','talk','Dialog üben'],['Achte mehr auf Absicht und Ton','talk','Dialog üben']];
const certWeak=scores=>scores.indexOf(Math.min(...scores));
function certResult() {
const i=levels.indexOf(exam.code),saved=certSaved(exam.code);
if(certPassed(exam.scores)&&saved)return `<div class="scroll certResult passed"><div class="certProud">${btn('certView:'+i,certPreview(saved,false),'certSheet','Dein Zertifikat '+exam.code+' ansehen')}</div>
 <h1>Bestanden</h1><p>Du verstehst ${exam.code} auf ${longName()}.</p>
 ${btn(certPremium(i),certPremiumText(),'pmGo')}<div class="pmLinks">${btn('certReview','Antworten ansehen')}${btn('back','Alle Zertifikate')}</div>${certHonest}</div>`;
const [help,,text]=certHelp[certWeak(exam.scores)],sure=certData().skills.filter((s,j)=>exam.scores[j]>3),open=climbOpen(i);
return `<div class="scroll certResult again"><h1>Noch nicht bestanden</h1><p>${help}, dann klappt es.</p>${sure.length?`<p class="certSure">Das sitzt: ${esc(sure.join(', '))}</p>`:''}
 ${open?btn('certTrain:'+i,text,'pmGo'):btn('certReview','Antworten ansehen','pmGo')}<div class="pmLinks">${open?btn('certReview','Antworten ansehen')+btn('certStart:'+i,'Nochmals testen'):btn('certStart:'+i,'Nochmals testen')+btn('back','Alle Zertifikate')}</div></div>`;
}
function paper() {
if(!exam||exam.region!==dialect)return certificates();
const at=exam.answers.length;
const head=`<section class="night pmPage certExam ${exam.finished?'':'asking'}"><img class="certPhoto" alt="" src="${shots[levels.indexOf(exam.code)]}">${round('back',exam.finished?'back':'close',exam.finished?'Zurück':'Test unterbrechen')}`;
if(exam.finished)return head+certResult()+'</section>';
const q=exam.qs[at];
return head+`<p class="certAt">${at+1} von 20</p><div class="scroll certQuestion">
 <div class="certText"><h1 tabindex="-1" lang="gsw-CH" style="font-size:${q.text.length>110?25:q.text.length>70?28:q.text.length>38?32:38}px">${esc(q.text)}</h1>
 <p id="certQuestion">${esc(q.task)}</p></div>
 <div class="certAnswers" role="group" aria-labelledby="certQuestion">${q.order.map((s,k)=>
`<button data-do="certPick:${at*4+k}" aria-pressed="${k===exam.picked}">${esc(s)}</button>`).join('')}</div>
 </div><div class="certSend"><button class="pmGo" data-do="certSend:${at}" ${exam.picked===null?'disabled':''}>Abgeben</button></div></section>`;
}
function certReview() {
if(!exam?.finished||exam.region!==dialect)return;
const cells=exam.qs.map((q,i)=>{
const answer=q.order[exam.answers[i]],ok=answer===q.correct;
return `<article><small>Frage ${i+1} · ${esc(certData().skills[q.skill])} · ${ok?'Richtig':'Falsch'}</small>
  <h3 lang="gsw-CH">${esc(q.text)}</h3><p>${esc(q.task)}</p>
  ${ok?'':'<p class="certMiss">Deine Wahl · '+esc(answer)+'</p>'}
  <p class="certRight">${ico('check',17)}<b>${esc(q.correct)}</b></p>
  <p>${esc(q.reason)}</p></article>`;
});
sheet('Deine Antworten','<div class="certReview">'+cells.join('')+'</div>'+primary('dismiss','Zurück zum Ergebnis'));
}
function certPick(k) {
if(!exam || exam.finished || exam.region!==dialect || place!=='klausur' ||
!Number.isInteger(k) || Math.floor(k/4)!==exam.answers.length)return;
exam.picked=k%4;
all('.certAnswers button').forEach((b,i)=>b.setAttribute('aria-pressed',String(exam.picked===i)));
$('.certSend button').disabled=false;cue('tap');buzz('select');
}
function certSubmit(at) {
if(!exam || exam.finished || exam.region!==dialect || place!=='klausur' ||
at!==exam.answers.length || !Number.isInteger(exam.picked))return;
const q=exam.qs[at];
if(q.order[exam.picked]===q.correct)exam.scores[q.skill]++;
exam.answers.push(exam.picked);
exam.picked=null;
exam.finished=exam.answers.length===20;
if(exam.finished){
exam.date=new Date(today()*86400000).toISOString().slice(0,10);
if(certPassed(exam.scores))book().certificates={...book().certificates,[exam.code]:{version:certData().version,code:exam.code,region:dialect,date:exam.date,scores:[...exam.scores],no:certNewNumber()}};
logRound({kind:'Selbsttest '+exam.code});
}
certKeep();
draw();$('.certText h1')?.focus({preventScroll:true});
if(!exam.finished){cue('tap');buzz('tap');return}
if(!certPassed(exam.scores)){cue('retry');buzz('success');return}
const done=exam;setTimeout(()=>{if(exam===done&&place==='klausur'){cue('summit');buzz('summit')}},matchMedia('(prefers-reduced-motion:reduce)').matches?0:420);
}
function examAction(a,arg,i,extra) {
if(!certData())return false;
switch(a){
case 'certInfo':certInfo();break;
case 'certLevel':
if(!levels[i])break;
{const shelf=$('.certShelf'),el=shelf?.children[i];cue('tap');certShow(i);el?.scrollIntoView({inline:'center',block:'nearest',behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'instant':'smooth'})}break;
case 'certView':if(levels[i])certView(i);break;
case 'certResume':if(levels[i])certResume(i);break;
case 'certStart':if(levels[i])certStart(i);break;
case 'certPick':certPick(i);break;
case 'certSend':certSubmit(i);break;
case 'certReview':certReview();break;
case 'certTrain':if(exam?.finished&&climbOpen(i)){peak=i;focusTalk=-1;storeIt();act('train:'+certHelp[certWeak(exam.scores)][1])}break;
case 'certName':{
if(!premiumOn()){featureSheet('diplom');break}
const r=certSaved(levels[i]);
if(!r)break;
sheet('Dein Name',`<div class="certName"><div class="certWindow">${certPreview(r,false)}</div>
  <label for="certName">Vor- und Nachname</label>
  <input type="text" id="certName" dir="auto" autocomplete="off" autocorrect="off" spellcheck="false" maxlength="160" enterkeyhint="done" aria-describedby="certPrivacy">
  <small id="certPrivacy">Der Name wird nur ins PDF geschrieben. SwissTalk speichert ihn nicht.</small>
  ${primary('certPDF:'+i,'PDF speichern')}</div>`);
const input=$('#certName');input.focus();input.addEventListener('input',()=>{$('.certWindow').innerHTML=certPreview(r,false,input.value)});input.addEventListener('keydown',e=>{
if(e.key==='Enter'&&!e.isComposing){e.preventDefault();certSavePDF(r,input.value)}
if(e.key==='Escape'){e.preventDefault();dismiss()}
});
break}
case 'certPDF':{
if(!premiumOn()){featureSheet('diplom');break}
const input=$('#certName'),r=certSaved(levels[i]);
if(input&&r)certSavePDF(r,input.value);
break}
case 'sampleCertificate':
certSavePDF(certSample(levels[i]||'C1'),'Max Mustermann',true);break;
case 'quitTest':certKeep();exam=null;dismiss();go(trail.pop()||'pruefung',false);break;
default:return false
}
return true;
}
const coreCount=D.Course.length;
const stageSpeaks=(u,lang)=>!!(u.partner?.[lang]&&u.reply?.[lang])&&u.cards.every(c=>c[lang]&&c.example?.[lang]);
const everyStage=levels.map((level,i)=>[
...Array.from({length:4},(_,j)=>{
const ch=i*4+j;return {id:'intro-'+ch,topic:title(ch),level,levelIndex:i,ch,core:true,cards:coreWords.filter(c=>c.chapter===ch)}
}),
...(D.Everyday||[]).flatMap((u,index)=>{
const ch=coreCount+index;return u.level===level?[{...u,levelIndex:i,ch,cards:u.cards.map(c=>({...c,levelIndex:i,topic:u.topic,pack:u.id,chapter:ch}))}]:[]
})
]);
const courses={};
function courseOf(lang){
if(courses[lang])return courses[lang];
const stages=everyStage.map(list=>list.filter(u=>u.core||stageSpeaks(u,lang))),flat=stages.flat(),words=[...coreWords,...flat.flatMap(u=>u.core?[]:u.cards)];
return courses[lang]={stages,words,byStage:new Map(flat.map(u=>[u.id,u])),byWord:new Map(words.map(c=>[c.id,c])),
phrases:[...new Map(words.filter(c=>c.example?.de&&c.example[lang]).map(c=>[german(c.example),c])).values()]}
}
let cat,bank,byPack,byCard,phraseLibrary;
function useDialect(lang){
dialect=lang==='be'?'be':'zh';
({stages:cat,words:bank,byStage:byPack,byWord:byCard,phrases:phraseLibrary}=courseOf(dialect))
}
useDialect(dialect);
const grade=c=>c.levelIndex??Math.floor(c.chapter/4);
const total=(i=peak,lang=dialect)=>courseOf(lang).stages[i].length*3+1;
const finalIndex=(i=peak)=>total(i)-1;
const courseKey=(idx,i=peak)=>idx===finalIndex(i)?'top-'+i:cat[i][Math.floor(idx/3)].id+'-'+idx%3;
const completed=(idx,i=peak)=>idx<12&&idx<(book().tours[i]||0)||!!book().done[courseKey(idx,i)];
const trophy=(i=peak)=>book().tours[i]===13||!!book().done['top-'+i];
const earnedSummits=()=>levels.filter((_,i)=>trophy(i)).length;
function currentIndex(i=peak){
for(let j=0;j<total(i);j++)if(!completed(j,i))return j;
return finalIndex(i)
}
function progress(i=peak){let count=0;for(let j=0;j<total(i);j++)if(completed(j,i))count++;return count}
function heightAt(n,i=peak){const low=baseHeight(i);return Math.round(low+(D.Mountains[i].height-low)*n/total(i))}
const stageIndex=(i=peak)=>Math.floor(currentIndex(i)/3);
function chapter(){return peak*4+Math.min(3,stageIndex())}
const activePack=()=>cat[peak][stageIndex()];
const realSteps=()=>Math.min(progress(),finalIndex());
function currentAction(){
const idx=currentIndex(),s=activePack();
if(!s)return 'Gipfeltest';
return ['Einstieg','Vertiefung','Gespräch'][idx%3]
}
let packFocus=null, study=null, mapFocus=0;
function choosePack(id,index){
const u=byPack.get(id);if(!u)return;
peak=u.levelIndex;storeIt();
levelsSheet(cat[peak].findIndex(s=>s.id===id),index)
}
function phrasePuzzle(c){
const line=c.example[dialect],tokens=line.split(' ');
let a=deal(tokens);
if(a.length>1&&a.join(' ')===line)a.push(a.shift());
return {type:'order',id:c.id,title:c.example.de,hint:'Bilde den Satz auf '+longName()+'.',yes:line,a,order:[]}
}
function capstone(i=peak){
return withLuck(['top',dialect,i,roundsSoFar()].join(':'),()=>{
const units=cat[i],pool=deal(units.length>4?units.slice(4):units).slice(0,8),qs=[];
const take=build=>{while(pool.length){const u=pool.shift();for(const c of deal(u.cards)){const q=build(c,u);if(q)return q}}return choice(deal(units[qs.length%4].cards)[0],true)};
const makers=[c=>choice(c,true),c=>gapTask(c),(c,u)=>orderTask(orderCard(u)),c=>choice(c,true)];
deal([0,1,2,3]).forEach((j,n)=>qs.push(sceneQ(4*i+j),take(makers[n])));
return qs
})
}
function trailOpen(idx){
return Number.isInteger(idx)&&idx>=0&&idx<=currentIndex()
}
function lockedCopy(idx){
const s=Math.floor(idx/3);
return s>stageIndex()?'Erst Etappe '+s+' abschliessen':'Erst die vorherige Runde abschliessen'
}
function lockedLabel(){
return activePack()?'Zu Etappe '+(stageIndex()+1):'Zum Gipfeltest'
}
function newNode(idx){
if(!Number.isInteger(idx)||idx<0||idx>finalIndex())return;
if(!stageOpen(idx)){go('premium');return}
if(!trailOpen(idx)){sheet('Noch gesperrt',`<p class="under">${lockedCopy(idx)}</p>${primary('centre',lockedLabel())}`);return}
practiceNode(idx,idx)
}
function listenTask(c){
const src=dialect+'-'+c.id+'.mp3',native=!!D.media[src],q=choice(c,!native);
return {...q,type:'listen',sound:native?src:null,spoken:q.title,
title:native?'Was hast du gehört?':'Wie sagst du das auf '+longName()+'?',
hint:native?'Hör zu und wähle die Bedeutung.':'Hör die Bedeutung auf Hochdeutsch.'}
}
function dialogueTurn(pack,k){
if(pack.core){
const r=D.Encounters[pack.ch],n=Math.min(k,r.turns.length-1),t=r.turns[n];
return {type:'reply',id:'role'+pack.ch+'-'+n,title:t.partner[dialect],yes:t.answer[dialect],a:deal([t.answer[dialect],t.other[dialect]]),repair:t.repair[dialect],hint:r.goal,name:r.name,tip:r.tip}
}
const [from,at]=foilOf(pack).split(':');
const yes=pack.reply[dialect];
return {type:'reply',id:'response-'+pack.id,title:pack.partner[dialect],yes,a:deal([yes,byPack.get(from).cards[+at].example[dialect]]),hint:pack.task,repair:pack.task,tip:pack.task,name:pack.topic}
}
function oralTask(pack,k,c){
let title,hint,yes;
if(k===0||!pack.core&&k===1){
title=c.de;hint='Sag das auf '+longName()+'.';yes=c[dialect]
}else if(pack.core){
const sp=pickSpeech(pack.ch).turns[k-1];title=sp.prompt[dialect];hint=sp.directions.de;yes=sp.example[dialect]
}else{
title=pack.partner[dialect];hint=pack.task;yes=pack.reply[dialect]
}
return {type:'speak',title,hint,yes,a:[],example:k===0?wordExample(c):null}
}
function practiceNode_app(idx,node=null){
if(!Number.isInteger(idx)||idx<0||idx>finalIndex())return;
if(!trailOpen(idx)||node!==null&&idx!==node)return;
if(idx===finalIndex()){launch('Gipfeltest',capstone(),node);return}
const pack=cat[peak][Math.floor(idx/3)];
launch(pack.topic,mixedQuestions(pack,idx%3),node,pack.ch);
}
function hearingView(q,answer){
const known=q.sound&&soundBars[q.sound],shape=known?known.filter((_,i)=>i%2===0).slice(0,44):Array.from({length:44},(_,i)=>Math.round(16+(Math.sin(i*1.7)+1)*13+Math.sin(Math.PI*i/43)**2*(26+21*Math.sin(i*.93))));
const bars=shape.map((n,i)=>`<i style="height:${Math.max(7,n)}%;--i:${i}"></i>`).join('');
const open=q.reveal||answer,tongue=q.sound?gsw:'';
return `<div class="hearStage ${open?'open':''}">
 ${btn('playLine',`<span class="hearWave" aria-hidden="true">${bars}</span><span class="hearDisc">${ico('play',30,true)}</span>`,'playLine','Anhören')}
 <div class="hearText">${open?`<h1 ${tongue} style="font-size:${phraseFit(q.spoken,{max:46,height:96})}px">${esc(q.spoken)}</h1>`:`<button data-do="speedQ" class="quietLink ${q.slow?'on':''}" aria-pressed="${!!q.slow}">Langsam</button>${btn('revealLine','Text zeigen','quietLink')}`}</div></div>`
}
function speechAsk(q){
const [ask]=roundTongues(q);
return `<p class="roundHint">${esc(ask?q.hint:'Sag das auf '+longName())}</p>
 <h1 ${ask?gsw:''} style="font-size:${phraseFit(q.title,{max:52,height:shortPhone()?140:170})}px">${esc(holdSmall(q.title))}</h1>
 <div class="reveal sayAnswer">${q.reveal?`${dialectWord(q.yes,'b')}${q.example?dialectWord(q.example,'p'):''}`:''}</div>`
}
function speechView(g,q,head){
const live=recording(),own1=ownVoice[0]&&!live;
return `<section class="lesson night nightPage trailRound is-speak ${q.reveal?'solved':''}" data-key="speak" data-photo="${own().name}" style="--warm:${warmth(g.combo)}">${photoShot(own().name,'ask')}${head}
 <div class="stageBody"><div class="askZone">${speechAsk(q)}</div>
 <div class="replyZone sayZone">${q.reveal?(own1?btn('playMe:0',ico('play',18,true)+'Meine Aufnahme','quietLink'):''):
`${btn('capture',ico(live?'stop':'mic',38,true),'sayMic '+(live?'onAir':''),live?'Stopp':own1?'Neu aufnehmen':'Aufnahme starten')}<b id="timeRec">${live?'Stopp':own1?'Neu aufnehmen':'Aufnehmen'}</b>${own1?btn('playMe:0',ico('play',18,true)+'Anhören','quietLink'):live?'':btn('quietSay','Lieber schreiben','quietLink')}`}</div></div>
 <div class="footZone two">${q.reveal?btn('retrySay','Nochmal','secondary')+primary('doneSay','Weiter'):primary('showSay',live?'Aufnahme beenden':own1?'Vergleichen':'Antwort zeigen')}</div></section>`
}
function playQuestion(q){
const speak=q.spoken;
if(!speak)return;
pause();
if(q.sound){playFile(D.media[q.sound],0,Infinity,q.slow?.75:1);return}
const engine=globalThis.speechSynthesis;
const voice=engine?.getVoices().find(v=>v.localService&&v.lang.slice(0,2).toLowerCase()===tongue);
if(!engine||!voice||!globalThis.SpeechSynthesisUtterance){
q.reveal=true;draw();note('Auf diesem Gerät fehlt die Stimme dafür. Hier ist der Text.');return
}
const u=new SpeechSynthesisUtterance(speak.replace(/\s*\([^)]*\)/g,''));
u.voice=voice;u.lang=voice.lang;u.rate=q.slow?.72:.96;
u.onstart=()=>{if(play?.queue[0]===q)$('.playLine')?.classList.add('playing')};
u.onend=()=>$('.playLine')?.classList.remove('playing');
u.onerror=(e)=>{if(!['canceled','interrupted'].includes(e.error)&&place==='spiel'&&play?.queue[0]===q){q.reveal=true;draw()}};
engine.speak(u)
}
function skillLabel(q){
const [name,icon]=({reply:['Dialog','talk'],listen:['Hören','phones'],order:['Satzbau','list'],scene:['Lesen','book'],quiz:['Wortschatz','word'],pairs:['Paare','practice'],gap:['Lücke','word'],write:['Schreiben','word'],truth:['Stimmt das?','done']})[q.type]||['Üben','practice'];
return `<b>${ico(icon,19)}${name}</b>`
}
function mixedAction(a){
if(place!=='spiel'||!play||!play.queue.length)return false;
const q=play.queue[0];
switch(a){
case 'playLine':playQuestion(q);break;
case 'speedQ':{const playing=!!$('.playLine.playing');q.slow=!q.slow;draw();if(playing)playQuestion(q);break}
case 'revealLine':q.reveal=true;draw();break;
case 'showSay':if(recording()){stopCapture();break}pause();request++;q.reveal=true;draw();break;
case 'retrySay':q.reveal=false;pause();draw();break;
case 'quietSay':{
const c=play.queue.find(x=>x.id&&byCard.get(x.id));
const words=q.yes.split(' ');const j=shuffle(words);
if(j.join(' ')===q.yes)j.push(j.shift());
if(words.length>1)play.queue[0]={type:'order',title:q.title,hint:q.hint,yes:q.yes,a:j,order:[]};
else{const card=bank.find(w=>w[dialect]===q.yes&&w.de===q.title)||byCard.get(c?.id);play.queue[0]=card?choice(card,true):sceneQ(chapter())}
stopMedia();draw();break}
case 'doneSay':if(q.type==='speak'&&q.reveal){play.spoken=(play.spoken||0)+1;play.answer={good:true};advance()}break;
default:return false
}
return true
}
function introCards(pack,idx){
const words=idx%3===2?pack.cards:idx%3===1?pack.cards.slice(-5):pack.cards.slice(0,5);
study={pack,idx,at:0,words};
go('einstieg',place!=='ende')
}
function discover(){
if(!study)return home();
const {pack,at,words}=study,c=words[at],saved=savedWord(c),alt=c.example?.de,last=at+1===words.length;
return `<section class="night nightPage trailRound is-learn">${photoShot(own().name,'ask')}
 <div class="row lineTitle roundHead">${round('back','close','Schliessen')}<div class="wayLine" role="img" aria-label="Wort ${at+1} von ${words.length}" style="--walked:${((at+1)/words.length).toFixed(3)}"><i></i></div>${round('pin:'+c.id,'bookmark',saved?'Aus der Merkliste entfernen':'Wort merken')}</div>
 <div class="stageBody" data-swipe="guide"><div class="askZone coming"><p class="roundHint">${esc(pack.topic)}</p>
 <h1 ${gsw} style="font-size:${phraseFit(c[dialect],{max:72,height:230})}px">${esc(holdSmall(c[dialect]))}</h1><p class="meaning">${esc(c.de)}</p>
 <div class="everyday">${dialectWord(wordExample(c),'b')}${alt?`<p>${esc(alt)}</p>`:''}</div></div></div>
 <div class="footZone two">${at?btn('cardAt:'+(at-1),'Zurück','secondary'):btn('practiceNow','Gleich üben','secondary')}${primary(last?'practiceNow':'cardAt:'+(at+1),last?'Runde starten':'Nächstes Wort')}</div></section>`
}
function lessonMap(){
const units=cat[peak],idx=stageIndex();
sheet('Alle Etappen',`<div class="itinerary"><div class="row"><span>${own().peak} · ${levels[peak]}</span><b>${progress()} von ${total()} Übungen</b></div>
 ${[...units,null].map((u,i)=>{
const atEnd=!u,achieved=atEnd?Number(completed(finalIndex())):[0,1,2].filter(k=>completed(3*i+k)).length;
return btn('story:'+i,`<span class="legNo">${achieved===(u?3:1)?ico('check',18):atEnd?ico('flag',21):String(i+1).padStart(2,'0')}</span>
 <span class="legs"><b>${atEnd?'Gipfeltest':esc(u.topic)}</b>${!atEnd?`<small>${u.cards.length} Karten · ${achieved} von 3 Übungen</small>`:'<small>8 Aufgaben</small>'}</span><span>${i>idx||idx===i&&!stageOpen(currentIndex())?ico('lock',17):idx===i?ico('play',16,true):''}</span>`,'leg '+(idx===i?'walking':achieved===(u?3:1)?'finished':''))
}).join('')}</div>`);
const pos=$('.walking');if(pos)pos.closest('.scroll').scrollTop=Math.max(0,pos.offsetTop-230)
}
function logRound({count=1,kind='Übung',points=0}={}){
const d=today(),b=book();b.days[d]=(b.days[d]||0)+count;
b.points=(b.points||0)+points;historyFor(d,true).score+=points;
b.sessions??=[];b.sessions.unshift({date:d,kind,points});b.sessions=b.sessions.slice(0,250);roundLogged(kind,count)
}
function endRound(g){
const last=g.node===finalIndex(),success=!last||g.first>=6;
g.passed=success;const n=progress(),from=pathStart();
if(success&&g.node!==null&&g.node===currentIndex()&&!completed(g.node)){
book().done[courseKey(g.node)]=today();g.newLevel=true
}
if(g.newLevel){if(!pendingClimb||pendingClimb.code!==levels[peak]||pendingClimb.dialect!==dialect)pendingClimb={code:levels[peak],dialect,from};mapFocus=stageIndex()}
g.before=n;g.after=progress();g.meters=heightAt(g.after)-heightAt(n);
g.award=g.newLevel&&!last&&unitFinish(Math.floor(g.node/3))===3;
g.dayGoal=takeGoal();
const row=historyFor(today(),true);
row.up=(row.up||0)+Number(!!g.newLevel);row.clean=(row.clean||0)+Number(g.count-(g.spoken||0)>=3&&g.first===g.count-(g.spoken||0));
row.climb+=g.meters;row.steps+=Number(!!g.award);
row.spoken+=g.spoken||0;
g.graded=g.count-(g.spoken||0);
g.xp=(g.newLevel?10:0)+g.first*2+(g.first===g.graded&&g.graded>=3?5:0)+(g.spoken||0)*2+(g.award?10:0);
if(g.award)queueMoment({type:'stage',level:peak,index:Math.floor(g.node/3)});
if(g.newLevel&&last){queueMoment({type:'summit',level:peak});if(peak<5&&!levelFree(peak+1))queueMoment({type:'border',level:peak})}
logRound({kind:g.label,points:g.xp});finishWeekTask(g);
storeIt();if(!success)cue('retry');else if(!calm())cue('round');go('ende',false)
}
function followup(){
const g=play,u=g.transfer,live=recording(),mine=ownVoice[turn]&&!live;
return `<section class="night nightPage trailRound is-speak ${g.attempted?'solved':''}">${photoShot(own().name,'ask')}
 <div class="row lineTitle roundHead">${round('back','close','Schliessen')}<span class="filler"></span></div>
 <div class="stageBody"><div class="askZone"><p class="roundHint">${esc(u.topic)}</p>
 <h1 ${gsw} style="font-size:${phraseFit(u.partner[dialect],{max:46,height:200})}px">${esc(holdSmall(u.partner[dialect]))}</h1>
 <div class="reveal sayAnswer">${g.attempted?dialectWord(u.reply[dialect],'b'):`<p>${esc(u.task)}</p>`}</div></div>
 <div class="replyZone sayZone">${g.attempted?(mine?btn('playMe:'+turn,ico('play',18,true)+'Meine Aufnahme','quietLink'):''):
`${btn('capture',ico(live?'stop':'mic',38,true),'sayMic '+(live?'onAir':''),live?'Stopp':mine?'Neu aufnehmen':'Aufnahme starten')}<b id="timeRec">${live?'Stopp':mine?'Neu aufnehmen':'Aufnehmen'}</b>${mine?btn('playMe:'+turn,ico('play',18,true)+'Anhören','quietLink'):''}`}</div></div>
 <div class="footZone two">${g.attempted?btn('answerAgain','Nochmal','secondary')+primary('finishCase','Weiter'):primary('showCase',live?'Aufnahme beenden':mine?'Vergleichen':'Antwort zeigen')}</div></section>`
}
function courseAction(a,arg,i){
switch(a){
case 'seeShelf':wordLevel=i;wordAt=wordFace=0;wordsFilter='tour';go('woerter');break;
case 'summitStats':summitStats();break;
case 'medals':medals();break;
case 'earnInfo':earnInfo(arg);break;
case 'goalTalk':role(dailyScene());break;
case 'mapList':lessonMap();break;
case 'practiceNow':{if(!study)break;const idx=study.idx;if(stageOpen(idx)&&trailOpen(idx))place='spiel';newNode(idx);break}
case 'cardAt':{const n=clamp(i,0,study.words.length-1);slide=n>=study.at?1:-1;study.at=n;cue('tap');draw();break}
case 'studyPack':if(!stageOpen(i)||!trailOpen(i)){newNode(i);break}introCards(cat[peak][Math.floor(i/3)],i);break;
case 'openPack':choosePack(arg);break;
case 'showCase':if(recording()){stopCapture();return true}request++;play.attempted=true;pause();draw();break;
case 'answerAgain':play.attempted=false;pause();draw();break;
case 'finishCase':endRound(play);break;
default:return false
}return true
}
function historyFor(d,create=false){
const b=book(),empty=()=>({seen:[],kinds:{},attempts:0,hits:0,climb:0,steps:0,spoken:0,score:0});
if(!create)return b.stats?.[d]||empty();
b.stats??={};
return b.stats[d]??=empty()
}
function trackSkill(q,good){
if(q.type==='pairs')return trackPairs(q);
if(q.failedBefore||q.type==='speak')return;
const row=historyFor(today(),true);q.failedBefore=true;
if(findWord(q.id)&&!row.seen.includes(q.id))row.seen.push(q.id);
row.attempts++;row.hits+=Number(good);
const kind=q.clip?'listen':q.type==='listen'&&q.reveal?'scene':q.type;
row.kinds[kind]=(row.kinds[kind]||0)+1
}
const dailyDone=()=>book().days[today()]||0;
const percent=(n,max)=>max?Math.round(100*n/max)+' %':'–';
const num=n=>String(n).replace(/\B(?=(\d{3})+(?!\d))/g,'’');
function summitStats(){go('hoehe')}
function medals(){pinBoard()}
function earnInfo(i){pinDetail(i)}
function termSize(text){
const longest=Math.max(...text.split(' ').map(t=>t.length));
return longest>=18?30:longest>=15?35:text.length>27?36:text.length>=14?43:50
}
function countLearned(i=peak){
const all=bank.filter(c=>grade(c)===i);
return [all.filter(c=>book().recall[c.id]).length,all.length]
}
const schemes=[['light','Hell'],['dark','Dunkel'],['system','Automatisch']];
const deviceMode=globalThis.matchMedia?.('(prefers-color-scheme: light)');
const currentMode=()=>schemes.find(([id])=>id===mem.mode)||schemes[1];
function applyScheme(){
const mode=currentMode()[0],light=mode==='system'?!!deviceMode?.matches:mode==='light';
$('#phone').classList.toggle('sunlit',light);
$('#phone').style.setProperty('color-scheme',light?'light':'dark')
}
deviceMode?.addEventListener?.('change',applyScheme);
function schemeSelector(){
return `<div class="schemeSelector" role="group" aria-label="Darstellung">${schemes.map(([mode,label])=>btn('mode:'+mode,`<span class="schemeSample ${mode}" style="--preview:url('${shots[peak]}')"><i></i><i></i>${mode===currentMode()[0]?ico('check',18):''}</span><span>${label}</span>`,mode===currentMode()[0]?'marked':'').replace('<button ',`<button aria-pressed="${mode===currentMode()[0]}" `)).join('')}</div>`
}
const skies=[['Dusk','Abendrot'],['North','Nordwand'],['Titlis','Blaue Stunde'],['Rigi','Am See'],['Saentis','Säntis'],['Peak','Alpenglühen']];
function appearance(){
const now=mem.sky||'Dusk';
sheet('Darstellung',schemeSelector()+`<p class="under">«Automatisch» übernimmt die Darstellung deines Geräts.</p><h3 class="skyTitle">Bild beim Fortschritt</h3><div class="skyGrid">${skies.map(([k,t])=>btn('sky:'+k,`<img alt="" src="${D.media[k+'.jpg']}"><b>${t}</b>${k===now?ico('done',23):''}`).replace('<button ',`<button aria-pressed="${k===now}" `)).join('')}</div>${primary('dismiss','Fertig')}`)
}
let mapWide=false,routeOpen=false;
const routeStep=100,routeInset=135;
const trailHeight=i=>routeInset+(cat[peak].length-i)*routeStep;
const trailX=i=>[93,153,119,75,96,158,134,86][(i+peak)%8];
function openMap(i=stageIndex(),wide=false){
mapFocus=clamp(i,0,cat[peak].length);mapWide=wide;routeOpen=true;
if(place!=='pfad')go('pfad');else{dismiss();draw()}
}
function tapTrail(ev){
if(!ev.detail){openMap();return}
const wrap=ev.target.closest('.bigTrail,.summit'),bounds=wrap.querySelector('.path').getBoundingClientRect();
const scale=402/bounds.width;
const x=(ev.clientX-bounds.left)*scale,y=(ev.clientY-bounds.top)*scale,wide=!!ev.target.closest('.bigTrail');
const {at}=ribbonMap(wide);
let nearest=stageIndex(),distance=wide?90:29;
for(let i=0;i<=cat[peak].length;i++){
const [a,b]=at(3*i/total()),current=Math.hypot(x-a,y-b);
if(current<distance){nearest=i;distance=current}
}
if(y<(wide?85:325)&&Math.abs(x-212)<30)nearest=cat[peak].length;
openMap(nearest)
}
const wideShot=[1330,1200,760,950,1180,1240];
function alignWide(){
const box=$('.mapWindow'),trail=$('.bigTrail'),img=$('.routeSky img');
if(!box||!trail||!img)return;
const p=own(),fit=Math.min(1,box.offsetHeight/580),x=201+5*fit,y=box.offsetTop+89*fit;
trail.style.cssText=fit<1?`height:580px;transform:scale(${fit.toFixed(4)});transform-origin:50% 0`:'';
const width=Math.ceil(Math.max(wideShot[peak]*fit,(x+2)/p.x,(404-x)/(1-p.x),(y+2)*p.ratio/p.y,(box.offsetTop+box.offsetHeight+36-y)*p.ratio/(1-p.y))),height=width/p.ratio;
img.style.cssText=`left:${(x-p.x*width).toFixed(1)}px;top:${(y-p.y*height).toFixed(1)}px;width:${width}px;height:${height.toFixed(1)}px;max-width:none;transform-origin:${p.x*100}% ${p.y*100}%;-webkit-mask-image:linear-gradient(#000 calc(100% - 120px),transparent);mask-image:linear-gradient(#000 calc(100% - 120px),transparent)`
}
function alignMap(){
const wrap=$('.mapViewport');
if(!wrap){alignWide();return}
const head=trailHeight(mapFocus),focus=$('.climbFocus'),sky=$('.routeSky img');
wrap.scrollTop=head-wrap.clientHeight*.76;
function drift(){
const progress=1-wrap.scrollTop/Math.max(1,wrap.scrollHeight-wrap.clientHeight);
if(sky)sky.style.transform='translateY('+(88-176*progress)*-1+'px)';
const reset=$('.mapReturn');if(reset)reset.classList.toggle('offRoute',Math.abs(trailHeight(stageIndex())-(wrap.scrollTop+wrap.clientHeight*.5))>wrap.clientHeight*.46)
}
drift();wrap.addEventListener('scroll',drift,{passive:true});
const walker=$('.hereNow .trailWalker');
if(walker&&mapFocus===stageIndex()&&pendingClimb?.code===levels[peak]&&pendingClimb?.dialect===dialect){
const prev=Math.floor(pendingClimb.from/3),cur=stageIndex();pendingClimb=null;
if(!matchMedia('(prefers-reduced-motion:reduce)').matches){
const pin=walker.closest('.climbPin'),start=Math.max(cur-1,prev);
if(start<cur)pin.animate(Array.from({length:26},(_,i)=>{
const t=i/25,dx=(trailX(start)-trailX(cur))*(1-t*t*(3-2*t)),dy=(trailHeight(start)-trailHeight(cur))*(1-t);
return {transform:'translate('+dx+'px,'+dy+'px)'}
}),{duration:1300,easing:'cubic-bezier(.24,.42,.38,1)'});
walker.classList.add('climbing')
}
}
if(focus&&routeOpen&&!matchMedia('(prefers-reduced-motion:reduce)').matches){
focus.animate([{opacity:0,scale:.36},{offset:.75,opacity:1,scale:1.05},{scale:1}],{duration:570,easing:'cubic-bezier(.2,.85,.27,1)'})
}
routeOpen=false
}
function trailMap(){
const l=cat[peak],last=l.length,here=stageIndex(),n=mapFocus=clamp(mapFocus,0,last),u=l[n],height=trailHeight(0)+131;
const nodes=[...l,null];
const path=nodes.map((p,i)=>!i?`M ${trailX(i)} ${trailHeight(i)}`:`C ${trailX(i-1)} ${trailHeight(i)+54} ${trailX(i)} ${trailHeight(i)+46} ${trailX(i)} ${trailHeight(i)}`).join(' ');
const state=u?unitFinish(n):Number(completed(finalIndex()));
const allDone=state===(u?3:1);
const activeIdx=n*3+(!u?0:[0,1,2].find(k=>!completed(n*3+k))??0);
const locked=!trailOpen(activeIdx),shut=!allDone&&!climbOpen(peak),mine=openCamp(),lever=allDone?'Wiederholen':!u?'Zum Gipfeltest':state?'Weiterlernen':'Etappe starten';
const track=`<svg class="routeTrack" aria-hidden="true" width="402" height="${height}" viewBox="0 0 402 ${height}">
 <path d="${path}" fill="none" stroke="#081e3d59" stroke-width="7"/>
 <path d="${path}" fill="none" stroke="white" stroke-width="2.4" stroke-dasharray="3 7" stroke-linecap="round"/>
 <path d="${path}" fill="none" stroke="#a3d6ff" stroke-width="4" stroke-linecap="round" stroke-dasharray="${here+(!l[here]?0:unitFinish(here)/3)} ${last+1}" pathLength="${last}"/>
 </svg>`;
const detail=`<div class="mapViewport scroll"><div class="walkList" style="height:${height}px">${track}
 ${nodes.map((p,i)=>{
const k=p?unitFinish(i):Number(completed(finalIndex())),done=k===(p?3:1),hereNow=!done&&i===here&&(climbOpen(peak)||progress()>0);
const number=String(i+1).padStart(2,'0');
const title=p?p.topic:'Gipfeltest',sub=p?'Etappe '+(i+1)+(i>here||!k&&!hereNow?'':(' · '+k+'/3')):altitude(own());
const icon=hereNow?trailWalker():i>here?ico('lock',19):done?ico('check',23):number;
const angle=k*120;
return btn('focusMap:'+i,`<span class="climbPin" style="--done:${angle}deg"><span>${icon}</span></span>
 <span class="climbText"><small>${sub}${hereNow?' · Hier bist du':''}</small><b>${esc(title)}</b></span>`,
'climbStop '+(i>here?'laterStop ':'')+(done?'completedStop ':'')+(hereNow?'hereNow ':'')+(i===n?'climbFocus':''),sub+' '+title+(i>here?', gesperrt':'')+(done?', geschafft':'')+(hereNow?', hier bist du':'')).replace('<button ',`<button style="--l:${trailX(i)}px;top:${trailHeight(i)}px;" `)
}).join('')}
 </div></div>`;
return `<section class="night journey ${mapWide?'overviewRoute':'closeRoute'}">
 ${backdrop(own().name,'routeSky')}
 <div class="topline">${round('back','back','Zurück')}<div><b>${own().peak}</b><small>${levels[peak]}, ${last} Etappen</small></div>${round('mapList','list','Alle Etappen als Liste')}</div>
 <div class="mapWindow">
 ${btn('training',ico('practice',18)+'Frei üben','pill mapTraining')}
 ${mapWide?`<div class="bigTrail">${mountainPath(progress(),true)}</div>`:detail}
 ${btn('switchZoom',ico(mapWide?'plus':'small',21),'round mapZoom',mapWide?'Vergrössern':'Gesamte Wanderung zeigen')}
 ${btn('centre',ico('target',20),'round mapReturn','Zur aktuellen Etappe')}
 </div>
 <div class="mapDock">
 <div class="row">${btn('story:'+n,`<small>${u?'Etappe '+(n+1)+' von '+last:'Gipfel'} · ${fmtHeight(heightAt(Math.min(total(),activeIdx+(allDone?(u?3:1):0))))}</small>
 <h2>${u?esc(u.topic):'Gipfeltest'}</h2>${locked&&!shut&&!mapWide?`<span class="whyLocked">${ico('lock',14)} ${lockedCopy(activeIdx)}</span>`:''}`,'left')}
 ${round('story:'+n,'next','Details zur Etappe')}</div>
 ${shut?primary('premium','Weiter mit Premium')+btn('mount:'+mine,'Zurück zu '+D.Mountains[mine].peak,'ghost'):mapWide?primary('centre','Zu meinem Standort'):locked?primary('centre',lockedLabel()):primary('node:'+activeIdx,lever)}
 </div></section>`
}
const rates={year:5990,month:990};
const francs=n=>'CHF '+(n/100).toFixed(2);
let cadence=mem.previewPlan==='month'?'month':'year',sceneLevel=null;
svg.gem='M3 8 7 3h10l4 5-9 13L3 8Zm0 0h18M9 8l3 13 3-13-3-5-3 5';
svg.pen='m14 5 5 5M3 21l5-1 13-13q1-1 0-2l-2-2q-1-1-2 0L4 16l-1 5Z';
svg.lock='M5 10h14v11H5zM8 10V7a4 4 0 0 1 8 0v3m-4 5v2';
svg.tune='M3 6h3m4 0h11M3 18h11m4 0h3M3 12h8m4 0h6M6 4v4m9 2v4m3 2v4';
svg.quote='M4 18v-5c0-4 2-6 5-7M4 13h5v5H4Zm10 5v-5c0-4 2-6 5-7m-5 7h5v5h-5Z';
svg.again='M20 12a8 8 0 1 1-2.6-5.9M20 3v4.6h-4.6M12 8v4l3 2';
svg.sheetA='M6 3h9l4 4v14H6ZM15 3v4h4M9 11h7M9 14.5h7M9 18h4';
svg.quiz='M5 4h14v17H5ZM9 2.8h6v3H9ZM8.5 11l1.5 1.5 2.5-3M8.5 17l1.5 1.5 2.5-3M15 12h1.5M15 17.5h1.5';
function routesFor(scene,key='a'){
return scene.nodes[key].choices.reduce((total,o)=>total+(o.next?routesFor(scene,o.next):1),0)
}
const conversationCount=D.Adventures.reduce((n,s)=>n+routesFor(s),0);
const pmGroups=['Mitreden','Üben','Vorzeigen'];
const premiumExtras=[
['szenen','Rollenspiele',0,()=>D.Adventures.length+' Rollenspiele. Dein Gegenüber reagiert auf dich.'],
['woerterbuch','Wörterbuch',0,()=>'Alle '+num(bank.length)+' Einträge auf '+longName()+' nachschlagen, von '+levels[0]+' bis '+levels.at(-1)+'.'],
['satz','Ganze Sätze',0,()=>num(phraseLibrary.length)+' Sätze, die du selbst schreibst.'],
['wocheplan','Themenwochen',1,()=>wkThemes.length+' Themen, jeden Tag eine kurze Runde.'],
['schreiben','Schreiben',1,()=>'Schreib Wörter aus dem Kopf.'],
['fokus','Wackelwörter',1,()=>'Was noch wackelt, kommt wieder.'],
['spickzettel','Spickzettel',2,()=>cat.flat().length+' Etappen zum Ausdrucken.'],
['arbeitsblatt','Vokabeltest',2,()=>'Ein Test aus deinen gemerkten Wörtern.'],
['diplom','Zertifikate',2,()=>levels.length+' Zertifikate mit deinem Namen.']
];
const extraOf=id=>premiumExtras.find(e=>e[0]===id)||premiumExtras[0];
const pmPhotos=()=>[dialect==='be'?'Bern':'Zurich','Dusk','Titlis'];
const pmQuiet=()=>mem.still||matchMedia('(prefers-reduced-motion:reduce)').matches;
function pmPrices(){
const state=storeState(),name='<p class="pmName">SwissTalk Premium</p>';
if(state==='loading')return `<div class="pmPrices">${name}<p class="pmWait" role="status">Preise werden geladen</p></div>`;
if(state==='away')return `<div class="pmPrices">${name}<p class="pmWait" role="status">Der App Store antwortet gerade nicht.</p>${btn('storeRetry','Nochmals versuchen','pmGo')}</div>`;
return `<div class="pmPrices">${name}<div role="group" aria-label="Preis">${['year','month'].map(storeOffer).filter(o=>o.price).map(o=>btn('pmTerm:'+o.plan,`<span>Ein ${o.unit}</span><span>${o.price}</span>`,'pmRow').replace('<button ',`<button aria-pressed="${o.plan===cadence}" `)).join('')}</div>${pmBuy('pmBuy')}</div>`
}
function pmBuy_app(action){
if(premiumOn()&&!storeBusy)return action==='pmBuy'?'':btn(action.replace('trialFeature:','benefit:'),'Öffnen','pmGo');
const o=storeOffer(cadence),state=storeState();
if(state==='away'||state==='loading')return state==='away'?`<p class="pmWait">Der App Store antwortet gerade nicht.</p>${btn('storeRetry','Nochmals versuchen','pmGo')}`:'<p class="pmWait">Preise werden geladen</p>';
if(state==='closed')return '<p class="pmWait">Käufe sind auf diesem iPhone ausgeschaltet.</p>';
return `${btn(action,storeBusy?'Einen Moment':'SwissTalk Premium holen','pmGo').replace('<button ',storeBusy?'<button disabled ':'<button ')}<p class="pmTerms">${o.trial?o.trial+' Tage gratis, dann ':''}<b>${o.cost}</b> <span>Verlängert sich automatisch, jederzeit kündbar.</span></p>`
}
const pmLinks=()=>`<div class="pmLinks">${btn('storeRestore','Kauf wiederherstellen')}${btn('storeTerms','Bedingungen')}${btn('storePrivacy','Datenschutz')}</div>`;
const pmCheckout=action=>`<div class="pmCheckout" data-buy="${action}">${pmBuy(action)}</div>${pmLinks()}`;
const pmHeight=i=>num(D.Mountains[i].height)+' m';
function pmFacts(){
const free=c=>grade(c)<FREE_LEVELS;
return {
height:['Höhe',D.Mountains[FREE_LEVELS-1].height,D.Mountains.at(-1).height],
levels:['Stufen',FREE_LEVELS,levels.length],
stages:['Etappen',cat.slice(0,FREE_LEVELS).flat().length,cat.flat().length],
words:['Ausdrücke',bank.filter(free).length,bank.length],
sentences:['Beispielsätze',phraseLibrary.filter(free).length,phraseLibrary.length],
talks:['Rollenspiele',1,D.Adventures.length],
weeks:['Themenwochen',null,wkThemes.length],
sheets:['Spickzettel zum Drucken',null,cat.flat().length],
papers:['Zertifikate als PDF',null,levels.length]
}
}
const pmWord=n=>['Null','Ein','Zwei','Drei','Vier','Fünf','Sechs','Sieben','Acht','Neun','Zehn'][n]||String(n);
const pmCount=(n,unit='')=>`<b class="pmNum" data-to="${n}" data-unit="${unit}">${num(n)}${unit}</b>`;
const pmSpan=(from,to)=>levels[from]+(to-from===1?' und ':' bis ')+levels[to];
function premiumPage(){
if(premiumOn())return premiumHub();
const f=pmFacts(),last=levels.length-1,more=k=>f[k][2]-f[k][1],shown=['szenen','wocheplan','spickzettel','diplom','satz','woerterbuch'],rest=premiumExtras.filter(e=>!shown.includes(e[0])).map(e=>e[1]);
const column=(i,name,span,tall)=>`<div class="pmColumn ${tall?'tall':''}" style="--part:${(D.Mountains[i].height/D.Mountains[last].height).toFixed(4)}"><div><img alt="${esc(D.Mountains[i].peak)}" src="${shots[i]}">${pmCount(D.Mountains[i].height,' m')}</div><p><b>${name}</b><span>${span}</span></p></div>`;
const big=(photo,n,text)=>`<section class="pmBig pmPart"><img alt="" loading="lazy" src="${photo}"><p>${pmCount(n)}<span>${text}</span></p></section>`;
const line=(n,text)=>`<p class="pmPart">${pmCount(n)}<span>${text}</span></p>`;
const cell=(n,unit)=>n===null?'<span class="pmNone" role="img" aria-label="nicht dabei">–</span>':pmCount(n,unit);
return `<section class="night pmPage pmSell"><div class="scroll pmScroll">
 <div class="pmFirst"><img class="pmPeak" alt="Matterhorn im Abendlicht" src="${D.media['Peak.jpg']}">
 <p class="pmMark top"><i></i>${levels[last]}, ${pmHeight(last)}</p><p class="pmMark low"><i></i>Bis hier gratis, ${pmHeight(FREE_LEVELS-1)}</p>
 <div class="pmOffer"><h1>Bis ganz nach oben.</h1><p>Alle Stufen bis ${levels[last]}, ${D.Adventures.length} Rollenspiele und jede Übung.</p>${pmPrices()}${pmLinks()}</div></div>
 <section class="pmPeaks pmPart"><h2>${pmWord(FREE_LEVELS)} Gipfel oder ${pmWord(levels.length).toLowerCase()}.</h2><div class="pmColumns">${column(FREE_LEVELS-1,'Gratis',pmSpan(0,FREE_LEVELS-1))}${column(last,'Premium',pmSpan(0,last),true)}</div></section>
 ${big(shots[last-1],more('levels'),'weitere Gipfel, von '+pmSpan(FREE_LEVELS,last))}
 ${big(shots[2],more('stages'),'weitere Etappen auf dem Weg nach oben')}
 ${big(D.media[pmPhotos()[0]+'.jpg'],f.talks[2],'Rollenspiele, eines davon ist gratis')}
 <section class="pmStack">${line(f.weeks[2],'Themenwochen, jeden Tag eine kurze Runde')}${line(f.sheets[2],'Spickzettel zum Drucken')}${line(f.papers[2],'Zertifikate als PDF mit deinem Namen')}${line(f.sentences[2],'ganze Sätze zum Selberschreiben')}${line(bank.length,'Einträge im Wörterbuch auf '+longName())}${line(rest.length,'weitere Übungen, '+rest.slice(0,-1).join(', ')+' und '+rest.at(-1))}</section>
 <section class="pmVersus" role="table" aria-label="Gratis und Premium im Vergleich"><h2 aria-hidden="true">Gratis und Premium im Vergleich</h2>
 <div class="pmHeads" role="row"><span role="columnheader">Gratis</span><b role="columnheader">Premium</b></div>
 ${Object.values(f).map(([name,a,b])=>`<div class="pmFact pmPart" role="row"><p role="rowheader">${name}</p><div role="cell">${cell(a,name==='Höhe'?' m':'')}</div><div role="cell">${cell(b,name==='Höhe'?' m':'')}</div></div>`).join('')}</section>
 <div class="pmEnd"><div class="pmLast">${pmLast()}</div>${pmLinks()}</div>
 </div><div class="pmDock">${pmBuy('pmBuy')}</div>${round('back','close','Schliessen')}</section>`
}
function pmLast(){
const o=storeOffer(cadence);
return `${storeState()==='ready'&&o.price?`<h2>${o.price}</h2><p>im ${o.unit}${o.trial?', die ersten '+o.trial+' Tage sind gratis':''}</p>`:''}<p>Jederzeit kündbar in den Einstellungen von Apple. Sonst verlängert sich das Abo.</p><p>Abgeschlossene Etappen bleiben offen.</p>`
}
function pmRefresh(){
const box=$('.pmPrices'),end=$('.pmDock'),last=$('.pmLast');
if(box)box.outerHTML=pmPrices();if(end)end.innerHTML=pmBuy('pmBuy');if(last)last.innerHTML=pmLast();
for(const deal of all('.pmCheckout'))deal.innerHTML=pmBuy(deal.dataset.buy)
}
function pmProgress(id){
const b=book(),rounds=name=>(b.sessions||[]).filter(r=>String(r.kind).startsWith(name)).length,of=(n,m)=>n+' von '+num(m);
switch(id){
case 'szenen':return of(D.Adventures.filter(s=>b.adventures?.[s.id]).length,D.Adventures.length);
case 'wocheplan':return of(wkThemes.filter(t=>wkCount(t)===7).length,wkThemes.length);
case 'diplom':return of(levels.map(certSaved).filter(Boolean).length,levels.length);
case 'fokus':return b.misses.length?b.misses.length+' offen':'';
case 'arbeitsblatt':return b.saved.length?b.saved.length+(b.saved.length===1?' Wort':' Wörter'):'';
case 'schreiben':{const n=rounds('Schreiben');return n?countRounds(n):''}
case 'satz':{const n=rounds('Ganze Sätze');return n?countRounds(n):''}
}
return ''
}
function pmToday(){
const b=book(),week=wkThemes.find(t=>{const n=wkCount(t);return n>0&&n<7&&!Object.values(wkRecords(t)).some(r=>(r?.date??r)===today())});
if(week)return {name:week.title,line:'Themenwoche, Tag '+(wkCount(week)+1)+' von 7',action:'pmWeek:'+wkThemes.indexOf(week)};
const next=[levels[peak],...levels].map(l=>D.Adventures.findIndex(s=>s.level===l&&!b.adventures?.[s.id])).find(i=>i>=0),ideas=[];
if(next!==undefined)ideas.push({name:D.Adventures[next].title,line:'Rollenspiel, '+D.Adventures[next].level,action:'startAdventure:'+next});
if(b.misses.length>2)ideas.push({name:'Dein Wortmix',line:b.misses.length+' Wörter wackeln noch',action:'benefit:fokus'});
ideas.push({name:'Fünf ganze Sätze',line:'Auf '+longName(),action:'benefit:satz'});
if(!b.weeks)ideas.push({name:wkThemes[peak*4].title,line:'Deine erste Themenwoche',action:'benefit:wocheplan'});
return ideas[today()%ideas.length]
}
function premiumHub(){
const t=pmToday();
return `<section class="night pmPage pmHub"><div class="scroll pmScroll">
 <div class="pmFirst"><img class="pmPeak" alt="Matterhorn im Abendlicht" src="${D.media['Peak.jpg']}">
 <div class="pmOffer"><p>${esc(t.line)}</p><h1>${esc(t.name)}</h1>${btn(t.action,'Starten','pmGo')}</div></div>
 <div class="pmList">${premiumExtras.map(([id,name])=>btn('benefit:'+id,`<b>${name}</b><span>${pmProgress(id)}</span>`)).join('')}
 <div class="pmLinks">${btn('managePremium','Dein Abo')}${btn('storeRestore','Kauf wiederherstellen')}</div></div>
 </div>${round('back','close','Schliessen')}</section>`
}
function premiumStrip(){
const own=premiumOn();
return btn('premium',`<img alt="" src="${D.media['Peak.jpg']}"><b>${own?'Premium':'Bis ganz nach oben'}</b><span>${own?'Heute: '+esc(pmToday().name):pmHeight(5)}</span>`,'pmTile')
}
const pmTaste={};
function pmWords(test,count){
const b=book(),stage=(activePack()||cat[peak].at(-1)).cards;
return [...new Set([...b.misses.map(findWord),...Object.keys(b.recall).map(findWord),...stage,...bank.filter(c=>grade(c)===peak)])].filter(c=>c&&test(c)).slice(0,count)
}
function pmStart_app(id){
const t={lang:dialect,peak,n:0,pick:null,right:0};
if(id==='szenen'){t.scene=D.Adventures.find(s=>s.level===levels[peak]);t.choices=shuffle(t.scene.nodes.a.choices)}
if(id==='wocheplan'){t.theme=wkThemes[Math.max(peak,FREE_LEVELS)*4];t.qs=wkQuestions(t.theme,0)}
if(id==='fokus')t.qs=pmWords(()=>true,5).map((c,i)=>choice(c,i%2===0));
if(id==='woerterbuch')t.words=[0,1,2].flatMap(n=>levels.slice(FREE_LEVELS).map((_,i)=>gateWords(FREE_LEVELS+i)[n])).filter(Boolean);
if(id==='schreiben')t.words=pmWords(c=>/^\p{L}{4,12}$/u.test(c[dialect]),8);
if(id==='satz')t.words=shuffle(phraseLibrary.filter(c=>grade(c)===peak&&[3,4,5].includes(c.example[dialect].split(' ').length))).slice(0,8);
if(id==='satz')pmDeal(t);
if(id==='diplom'){t.n=Math.max(0,levels.findLastIndex(l=>certSaved(l)));if(!certSaved(levels[t.n]))t.n=Math.max(peak,FREE_LEVELS)}
if(id==='spickzettel'||id==='arbeitsblatt'){
const prior=pbState;pbReset();if(id==='arbeitsblatt'){pbState.practice=true;if(book().saved.length>5)pbState.source='saved'}
const m=pbModel();t.pages=(id==='arbeitsblatt'?[m.groups,0]:Array.from({length:m.groups},(_,i)=>i)).map(n=>pbSVG(m,n));pbState=prior
}
return pmTaste[id]=t
}
function pmDeal(t){
const words=t.words[t.n%t.words.length].example[dialect].split(' ');
t.mix=shuffle(words.map((w,i)=>[w,i]));if(t.mix.every(([,i],k)=>i===k))t.mix.reverse();
t.yes=words;t.laid=[];t.state=''
}
const pmBox=id=>{pmStart(id);return `<div class="pmTaste t-${id}" data-taste="${id}">${pmTasteView(id)}</div>`};
const pmSay=(text,cls='')=>`<p class="pmSay ${cls}" lang="gsw-CH">${esc(text)}</p>`;
const pmMore=(id,what,text)=>btn('pmTry:'+id+'.'+what,text,'pmMore');
function pmTasteView(id){
const t=pmTaste[id];
if(id==='szenen'){
const n=t.scene.nodes.a,c=t.pick===null?null:t.choices[t.pick];
if(!c)return `${pmSay('«'+n.line[dialect]+'»')}<div class="pmRows" lang="gsw-CH">${t.choices.map((o,i)=>btn('pmTry:szenen.'+i,esc(o.say[dialect]))).join('')}</div>`;
return `${pmSay('«'+c.say[dialect]+'»')}${c.next?pmSay('«'+t.scene.nodes[c.next].line[dialect]+'»','late'):''}<p class="pmTip" role="status">${esc(c.tip)}</p>${pmMore(id,'again','Andere Antwort')}`
}
if(t.qs){
const q=t.qs[t.n],done=t.pick!==null;
if(!q)return `<p class="pmSay" role="status">${t.right} von ${t.qs.length} richtig</p>${pmMore(id,'again','Nochmals')}`;
const rev=q.hint.startsWith('Wie'),mundart='lang="gsw-CH"';
return `<p class="pmSay" ${rev?'':mundart}>${esc(q.title)}</p><div class="pmRows ${done?'done':''}" ${rev?mundart:''}>${q.a.map((a,i)=>btn('pmTry:'+id+'.'+i,esc(a),!done?'':a===q.yes?'yes':i===t.pick?'no':'')).join('')}</div>
  <div class="pmStep" role="status">${done?pmMore(id,'next',t.pick>=0&&q.a[t.pick]===q.yes?'Stimmt, weiter':'Weiter'):`<span>${t.n+1} von ${t.qs.length}</span>`}</div>`
}
if(id==='woerterbuch'){
const c=t.words[t.n%t.words.length];
return `<small>${esc(c.de)}, ${levels[grade(c)]}</small>${pmSay(c[dialect])}<p class="pmTip" ${gsw}>«${esc(c.example[dialect])}»</p>${pmMore(id,'next','Nächstes Wort')}`
}
if(id==='satz'){
const c=t.words[t.n%t.words.length];
return `<small>${esc(c.example.de)}</small><div class="pmLaid ${t.state}" role="status" lang="gsw-CH">${t.laid.map(k=>btn('pmTry:satz.back'+k,esc(t.mix[k][0]))).join('')}</div>
  ${t.state==='good'?pmMore(id,'next','Nächster Satz'):`<div class="pmMix" lang="gsw-CH">${t.mix.map(([w],k)=>btn('pmTry:satz.'+k,esc(w)).replace('<button ',t.laid.includes(k)?'<button disabled ':'<button ')).join('')}</div>`}`
}
if(id==='schreiben'){
const c=t.words[t.n%t.words.length],word=c[dialect];
return t.pick===null?`<small>${esc(c.de)}</small><input id="pmWrite" autocomplete="off" spellcheck="false" autocapitalize="off" autocorrect="off" enterkeyhint="done" maxlength="40" placeholder="${esc(word.slice(0,1))}…" aria-label="Schreib auf ${longName()}">${pmMore(id,'check','Vergleichen')}`:
`<small>${esc(c.de)}</small>${pmSay(word)}<p class="pmTip" role="status">${t.good?'Genau so.':t.pick?'Du hast «'+esc(t.pick)+'» geschrieben.':'So schreiben wir es.'}</p>${pmMore(id,'next','Nächstes Wort')}`
}
if(id==='diplom'){
const code=levels[t.n],own=certSaved(code);
return `${btn('certView:'+t.n,certPreview(own||certSample(code),!own),'pmPaper',(own?'Dein Zertifikat ':'Muster ')+code+' ansehen')}<small>Selbsttest ohne Aufsicht, kein GER-Nachweis</small>`
}
const page=t.pages[t.n%t.pages.length];
return t.pages.length>1?btn('pmTry:'+id+'.next',page,'pmPaper','Umblättern'):`<div class="pmPaper">${page}</div>`
}
function pmTry(arg){
const [id,what]=arg.split('.'),t=pmTaste[id],box=$('#overlay [data-taste="'+id+'"]')||$('[data-taste="'+id+'"]'),n=Number(what);
if(!t||!box)return;
let kind='select';
if(id==='szenen'){t.pick=what==='again'?null:n;if(t.choices[n]?.good)kind='correct'}
else if(t.qs){
if(what==='again'){pmStart(id)}
else if(what==='next'){if(t.pick===null)return;t.n++;t.pick=null}
else{if(t.pick!==null)return;t.pick=n;const good=t.qs[t.n].a[n]===t.qs[t.n].yes;t.right+=Number(good);kind=good?'correct':'wrong'}
}
else if(id==='satz'){
if(what==='next'){t.n++;pmDeal(t)}
else if(t.state==='good')return;
else{
if(what.startsWith('back'))t.laid=t.laid.filter(k=>k!==Number(what.slice(4)));else if(!t.laid.includes(n))t.laid.push(n);
t.state=t.laid.length<t.yes.length?'':t.laid.every((k,i)=>t.mix[k][0]===t.yes[i])?'good':'bad';
if(t.state)kind=t.state==='good'?'correct':'wrong'
}
}
else if(id==='schreiben'){
if(what==='next'){t.n++;t.pick=null}
else{t.pick=$('#pmWrite')?.value.trim()??'';t.good=folded(t.pick)===folded(t.words[t.n%t.words.length][dialect]);if(t.good)kind='correct'}
}
else if(what==='next'){t.n++;t.pick=null}
else t.pick=0;
cue(kind==='select'?'tap':kind==='wrong'?'retry':kind);buzz(kind);
box.innerHTML=pmTasteView(id);
if(id==='schreiben'&&t.pick===null)$('#pmWrite')?.focus()
}
function featureSheet(id){
const [key,name,group,line]=extraOf(id);
$('#phone').classList.add('modal');$('#screen').inert=true;
$('#overlay').innerHTML=`<div class="night pmTry g${group} t-${key}" role="dialog" aria-modal="true" aria-label="${name}"><img alt="" src="${D.media[pmPhotos()[group]+'.jpg']}">
 ${round('dismiss','close','Schliessen')}<div class="scroll"><h2>${name}</h2><p>${line()}</p>${pmBox(key)}</div><footer>${pmCheckout('trialFeature:'+key)}</footer></div>`
}
function showAdventures(){
if(place!=='dialogue'&&place!=='szenen')sceneLevel=peak;
go('szenen',place!=='dialogue')
}
function adventureList(){
const at=sceneLevel??peak,history=book().adventures||{},group=D.Adventures.map((c,j)=>[c,j]).filter(([c])=>c.level===levels[at]);
return `<section class="night pmPage pmTalks"><img alt="" src="${shots[at]}">
 ${round('back','back','Zurück')}<div class="scroll"><h1>Rollenspiele</h1>
 <div class="pmLevels" role="group" aria-label="Stufe">${levels.map((l,i)=>btn('sceneLevel:'+i,l).replace('<button ',`<button aria-pressed="${i===at}" `)).join('')}</div>
 <div class="pmRowsBig">${group.map(([c,j])=>{const score=history[c.id];
return btn('startAdventure:'+j,`<b>${esc(c.title)}</b><span>${esc(c.person)}${score?', '+score.best+' %':!premiumOn()&&j===0?', gratis':''}</span>`)}).join('')}</div>${premiumOn()?'':`<footer class="pmAgain">${pmCheckout('pmBuy')}</footer>`}</div></section>`
}
function pmRun(box){
for(const el of box.querySelectorAll('.pmNum')){
const to=Number(el.dataset.to),unit=el.dataset.unit,begin=performance.now(),long=Math.min(1100,420+to*9);
if(to<3)continue;
const step=now=>{
if(!el.isConnected)return;
const t=clamp((now-begin)/long,0,1);el.textContent=num(t<1?Math.round(to*(1-(1-t)**4)):to)+unit;
if(t<1)requestAnimationFrame(step)
};
requestAnimationFrame(step)
}
}
function pmBind(){
const page=$('.pmPage'),scroll=page?.querySelector('.pmScroll,.scroll');if(!scroll)return;
const dock=page.querySelector('.pmDock'),heads=page.querySelector('.pmHeads');
const moved=()=>{
page.classList.toggle('moved',scroll.scrollTop>(page.querySelector('.pmFirst')?.offsetHeight||240)*.3);
if(dock)page.classList.toggle('docked',scroll.scrollTop>12);
if(heads)heads.classList.toggle('stuck',heads.offsetTop>heads.previousElementSibling.offsetTop+heads.previousElementSibling.offsetHeight+27)
};
scroll.addEventListener('scroll',moved,{passive:true});moved();
const parts=[...page.querySelectorAll('.pmPart')];
if(pmQuiet()||!parts.length||typeof IntersectionObserver==='undefined')return;
const eye=new IntersectionObserver(list=>{for(const e of list)if(e.isIntersecting){e.target.classList.remove('wait');pmRun(e.target);eye.unobserve(e.target)}},{root:scroll,rootMargin:'0px 0px -14% 0px',threshold:.12});
for(const part of parts){part.classList.add('wait');eye.observe(part)}
}
function showPremium(){
if(trail.at(-1)==='premium')back();else go('premium')
}
function premiumAction(a,arg,i){
switch(a){
case 'pmTerm':if(Object.hasOwn(rates,arg)&&arg!==cadence){cadence=arg;cue('tap');buzz('select');pmRefresh()}break;
case 'pmBuy':case 'previewPremium':storeBuy(cadence);break;
case 'pmTry':pmTry(arg);break;
case 'pmWeek':if(wkThemes[i]){wkOpenTopic(wkThemes[i]);go('wocheplan')}break;
case 'managePremium':managePremium();break;
case 'endPremium':if(!hasNative()){delete mem.previewPlan;persist();dismiss();go('premium',false);note('Vorschau beendet')}break;
case 'benefit':if(!premiumOn())featureSheet(arg);else startFeature(arg);break;
case 'trialFeature':storeBuy(cadence,()=>startFeature(arg));break;
case 'sampleChat':sceneLevel=0;beginAdventure(0);break;
case 'sceneLevel':if(levels[i]){sceneLevel=i;buzz('select');draw()}break;
case 'startAdventure':if(premiumOn()||i===0)beginAdventure(i);else featureSheet('szenen');break;
default:return false
}
return true
}
function startFeature(id){
if(id==='diplom')go('pruefung');
else if(id==='szenen')showAdventures();
else if(id==='fokus')focusPractice();
else if(id==='schreiben'||id==='satz')startWriting(id==='satz');
else if(id==='wocheplan')beginWeek();
else if(id==='woerterbuch')dictOpen()
else if(id==='spickzettel')beginPhrasebook();
else if(id==='arbeitsblatt'){pbReset();pbState.practice=true;if(book().saved.length)pbState.source='saved';go('spickzettel')}
}
function focusCards(limit=5){
const b=book(),pack=activePack()||cat[peak].at(-1),pool=reviewCards();
const mistakes=b.misses.map(findWord).filter(Boolean);
const previous=bank.filter(c=>b.recall[c.id]&&!b.recall[c.id].first);
return [...new Set([...shuffle(mistakes),...shuffle(previous),...pool,...shuffle(pack.cards)])].slice(0,limit)
}
function focusPractice(){
const mix=focusCards();
const qs=mix.map((c,i)=>i===0||i===3?listenTask(c):i===2&&c.example?.de?phrasePuzzle(c):choice(c,i!==1));
qs.push({type:'speak',a:[],hint:'Sag das auf '+longName()+'.',title:mix[0].de,yes:mix[0][dialect],example:wordExample(mix[0])});
launch('Dein Wortmix',qs)
}
let writing=null;
const folded=s=>String(s).normalize('NFC').toLocaleLowerCase('de-CH').replaceAll('ß','ss').replace(/[‘’'«»„“”.,!?…:;()[\]]/gu,'').replace(/\s+/g,' ').trim();
function startWriting(sentences=false){
const cards=sentences?shuffle(phraseLibrary.filter(c=>grade(c)===peak)).slice(0,5).map(c=>({...c.example})):focusCards();
writing={sentences,cards,n:0,first:0,answer:'',clue:false,solved:false,points:null};
go('schreiben',place!=='schreiben')
}
function writingView(){
if(!writing)return premiumPage();
const w=writing,len=w.cards.length,c=w.cards[w.n],done=w.n===len;
const head=`<section class="night pmPage certExam writingPage asking"><img class="certPhoto" alt="" src="${D.media['Dusk.jpg']}">${round('back','close','Schreiben beenden')}`;
if(done)return `${head}<div class="scroll certResult" role="status"><h1>${w.first} von ${len}</h1><p>So wie im Kurs geschrieben, ohne Tipp. ${w.points} Punkte.</p>
 ${btn('writeAgain',w.sentences?'Weitere Sätze üben':'Weitere Wörter üben','pmGo')}<div class="pmLinks pmOne">${btn('back','Fertig')}</div></div></section>`;
const term=c[dialect],tip=term.split(' ').map(s=>s.slice(0,1)+'·'.repeat(Math.max(0,s.length-1))).join(' ');
const size=c.de.length>70?28:c.de.length>32?34:44,last=w.n===len-1;
return `${head}<p class="certAt">${w.n+1} von ${len}</p><div class="scroll certQuestion writeExercise">
 <div class="certText"><p>Schreib auf ${longName()}</p><h1 style="font-size:${size}px">${esc(c.de)}</h1></div>
 ${w.solved?`<div class="writeCheck" role="status"><p class="${w.match?'same':''}"><small>${w.match?'Genau so':'Deine Antwort'}</small><b${w.answer?' lang="gsw-CH"':''}>${esc(w.answer)||'Ausgelassen'}</b></p>
 ${w.match?'':`<p class="same"><small>So steht es im Kurs</small><b lang="gsw-CH">${esc(term)}</b></p>`}</div>`:
`<input autocomplete="off" spellcheck="false" autocapitalize="off" autocorrect="off" enterkeyhint="done" maxlength="250" id="writeHere" lang="gsw-CH" placeholder="Deine Antwort" aria-label="Deine Antwort auf ${longName()}" value="${esc(w.answer)}">
 ${w.clue?`<p class="writeTip" role="status">${esc(tip)}</p>`:''}`}
 </div><div class="certSend">${w.solved?btn('writeNext',last?'Abschliessen':'Weiter','pmGo'):btn('writeCheck','Vergleichen','pmGo')}
 <div class="pmLinks${w.solved?' pmOne':''}">${w.solved?'':(w.clue?'':btn('writeHint','Tipp'))+btn('writeSkip','Auflösen')}${btn('spellingInfo','So wird verglichen')}</div></div></section>`;
}
function writingAction(a){
if(place!=='schreiben'||!writing)return false;
const w=writing,c=w.cards[w.n];
switch(a){
case 'spellingInfo':sheet('Schreibweisen',`<p>Dialekt lässt sich auf verschiedene Arten schreiben. Wir vergleichen mit der Kurskarte. Grossschreibung und Satzzeichen spielen keine Rolle. Diese Selbsteinschätzung zählt nicht zur Trefferquote.</p>${primary('dismiss','Verstanden')}`);break;
case 'writeAgain':startWriting(w.sentences);break;
case 'writeHint':w.answer=$('#writeHere').value;w.clue=true;draw();$('#writeHere').focus();break;
case 'writeSkip':case 'writeCheck':{
if(!c||w.solved)return true;
w.answer=$('#writeHere').value.trim();
if(a==='writeCheck'&&!w.answer){note('Gib deine Antwort ein oder wähle «Auflösen».');return true}
w.match=a==='writeCheck'&&folded(w.answer)===folded(c[dialect]);
if(w.match&&!w.clue)w.first++;
w.solved=true;
const r=historyFor(today(),true);
if(w.answer){
r.kinds.writing=(r.kinds.writing||0)+1;
if(c.id&&!r.seen.includes(c.id))r.seen.push(c.id);
if(c.id&&(!book().recall[c.id]||w.match&&!w.clue))remember({id:c.id},w.match&&!w.clue);
if(w.match&&!w.clue)book().misses=book().misses.filter(id=>id!==c.id);
storeIt()
}
cue(w.match?'correct':'tap');draw();break}
case 'writeNext':if(c&&w.solved){
w.n++;w.solved=false;w.answer='';w.clue=false;
if(w.n===w.cards.length){
w.points=w.first*2;logRound({kind:w.sentences?'Ganze Sätze':'Schreiben',points:w.points});storeIt();cue('stage')
}
draw()
}break;
default:return false
}
return true
}
document.addEventListener('keydown',e=>{
if(e.target?.id==='pmWrite'&&e.key==='Enter'&&!e.isComposing){e.preventDefault();pmTry('schreiben.check')}
if(e.target?.id==='writeHere'&&e.key==='Enter'&&!e.isComposing){e.preventDefault();writingAction('writeCheck')}
});
svg.envelope='M3 4.5h18a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1v-13a1 1 0 0 1 1-1Zm0 1.4 9 7.3 9-7.3';
svg.getfile='M12 3v12m-5-5 5 5 5-5M3 15v4q0 2 2 2h14q2 0 2-2v-4';
function certificateLink(){
if(!D.Assessment)return '';
const passed=levels.map(certSaved).filter(Boolean).sort((a,b)=>b.date.localeCompare(a.date));
const cert=passed[0]||certSample(levels[peak]);
const preview=certPreview(cert,!passed.length);
const mark=passed.length?passed.length+' bestanden · PDF mit Premium':'Gratis testen · PDF mit Premium';
return btn('pruefung',`<span class="miniLetter"><i></i>${preview}</span><span><b>Deine Zertifikate</b><small>${mark}</small></span><span class="mailDot">${ico('envelope',20)}</span>`,'papers','Deine Zertifikate · '+mark)
}
let dialogueRun=null,dialogueTurnId=0;
function beginAdventure(index){
const scene=D.Adventures?.[index];
if(!Number.isInteger(index)||!scene?.nodes?.a)return false;
dialogueRun={index,scene,lang:dialect,history:[],hits:0,showDE:false,result:null};
dialogueNext(dialogueRun,'a');
go('dialogue',false);
return true
}
function dialogueNext(run,key){
run.key=key;
run.options=key?shuffle(run.scene.nodes[key].choices):[];
run.ticket=++dialogueTurnId
}
function dialogueFinish(run){
const id=run.scene.id,b=book(),records=b.adventures??={},prior=records[id];
const count=run.history.length,score=Math.round(100*run.hits/count);
const points=2*run.hits+(run.hits===count?5:0);
const best=Math.max(prior?.best||0,score),runs=(prior?.runs||0)+1;
records[id]={best,runs,last:score,date:today()};
logRound({kind:'Dialog · '+run.scene.title,points});
run.result={score}
}
function dialoguePick(run,i){
const reply=run.options[i];
if(!reply||run.result||run.lang!==dialect)return;
const key=run.key;
run.history.push({key,reply});
run.hits+=Number(reply.good);
trackSkill({type:'reply',id:run.scene.id+'-'+key},reply.good);
dialogueNext(run,reply.next);
if(reply.next===null)dialogueFinish(run);
storeIt();
cue(run.result&&run.hits===run.history.length?'stage':reply.good?'correct':'retry');
dialogueDraw(false)
}
function dialogueDraw(translating){
const prev=translating&&$('.dlgFlow');
const span=prev?prev.scrollHeight-prev.clientHeight:0;
const pos=span>0&&prev.scrollTop<span-3?Math.max(0,prev.scrollTop/span):1;
const keyboard=document.activeElement?.matches('.dlgOption:focus-visible');
draw();
const flow=$('.dlgFlow');
if(flow)flow.scrollTop=pos*(flow.scrollHeight-flow.clientHeight);
if(translating)$('.dlgDE')?.focus({preventScroll:true});
else{
const panel=$('.dlgFoot');
if(panel){panel.style.pointerEvents='none';setTimeout(()=>panel.style.pointerEvents='',240)}
if(keyboard)$('#screen .dlgFresh, #screen .dlgOutcome')?.focus({preventScroll:true})
}
}
function dialogueText(run,line){
return `<span lang="gsw-CH">${esc(line[run.lang])}</span>`+
(run.showDE?`<small lang="de-CH">${esc(line.de)}</small>`:'')
}
function dialogueFeedback(run,i){
const step=run.history[i];if(!step)return;
const {reply,key}=step,node=run.scene.nodes[key],best=node.choices.find(c=>c.good);
const sample=(line)=>`<div class="dlgQuote"><b lang="gsw-CH">${esc(line[run.lang])}</b><p>${esc(line.de)}</p></div>`;
sheet(reply.good?'Das passt':'So passt es besser',`<div class="dlgCoach">
 <small>${esc(run.scene.person)}</small>${sample(node.line)}
 <small>Deine Antwort</small>${sample(reply.say)}
 <p>${esc(reply.tip)}</p>
 ${reply.good?'':`<small>Passender wäre</small>${sample(best.say)}<p>${esc(best.tip)}</p>`}
 ${primary('dismiss','Zurück zum Gespräch')}</div>`)
}
function dialogueThread(run){
const {scene,history}=run;
const incoming=(key,fresh)=>`<div class="dlgIn${fresh?' dlgFresh':''}"${fresh?' tabindex="-1" role="status"':''}>
 <div class="dlgBubble">${dialogueText(run,scene.nodes[key].line)}</div></div>`;
const sent=history.map(({key,reply},i)=>{
const last=i===history.length-1;
return incoming(key,false)+`<div class="dlgSent ${reply.good?'dlgHit':'dlgMiss'}${last?' dlgJust':''}">
  ${btn('dlgHint:'+i,`<span class="dlgBubble">${dialogueText(run,reply.say)}</span>
   <span class="dlgMark">${ico(reply.good?'check':'hint',16)}</span>`,'dlgMyLine',
'Deine Antwort. '+reply.say[run.lang]+(run.showDE?' '+reply.say.de:'')+(reply.good?' Passend. Tipp ansehen.':' Bessere Antwort ansehen.'))}
  ${last?btn('dlgHint:'+i,`<span>${esc(reply.tip)}</span>${ico('next',14)}`,'dlgTip'):''}
  </div>`
}).join('');
const welcome=!history.length?`<div class="dlgWelcome">
  <h1>${esc(scene.title)}</h1><p>${esc(scene.goal)}</p></div>`:'';
return `<div class="dlgFlow scroll" role="region" aria-label="Gesprächsverlauf" tabindex="0">
  <div class="dlgThread">${welcome}${sent}${run.key?incoming(run.key,true):''}</div></div>`
}
function dialogueReplies(run){
const count=run.history.length;
return `<div class="dlgFoot">
 <div class="dlgPrompt"><b>Deine Antwort</b>${count?`<span>${run.hits} von ${count} passend</span>`:''}</div>
 <div class="dlgOptions" role="group" aria-label="Deine Antwort">${run.options.map((c,i)=>
btn('dlgPick:'+run.ticket+'-'+i,`<span class="dlgNum" aria-hidden="true">${i+1}</span><span>${dialogueText(run,c.say)}</span>`,'dlgOption')
).join('')}</div></div>`
}
function dialogueReport(run){
const n=run.history.length,{hits}=run;
const text=hits===n?'Jede Antwort passt':hits?hits+' von '+n+' Antworten pass'+(hits===1?'t':'en'):'Noch keine Antwort passt';
return `<div class="dlgFoot dlgReport">
 <p class="dlgOutcome" role="status" tabindex="-1">${text}</p>
 <div class="splitRows">${btn('dlgAgain',ico('turn',17)+'Nochmal','secondary')}${primary('dlgExit','Zur Auswahl')}</div>
 </div>`
}
function conversation(){
const run=dialogueRun;
if(!run||run.lang!==dialect)return `<section class="night dlg">${top('Gespräche','',round('dlgExit','back','Zur Auswahl'))}
 <div class="dlgFoot">${primary('dlgExit','Gespräch wählen')}</div></section>`;
const {scene,history,showDE,result}=run;
const header=`<header class="dlgHead">
  ${round('dlgExit','back','Zurück zur Auswahl')}
  <div><b>${esc(scene.person)}</b><small>${esc(scene.level)} · ${locationName()}</small></div>
  <button class="dlgDE" data-do="dlgDE" aria-pressed="${showDE}" aria-label="Hochdeutsch" title="Übersetzung ${showDE?'aus':'ein'}blenden">DE</button>
 </header>`;
return `<section class="night dlg${!history.length?' dlgOpening':''}${showDE?' dlgTranslated':''}" aria-label="${esc(scene.title)}">
 ${backdrop(run.lang==='be'?'Bern':'Zurich','dlgSky')}
 ${header}
 ${history.length&&!result?`<div class="dlgAim">${ico('target',19)}<p>${esc(scene.goal)}</p></div>`:''}
 ${dialogueThread(run)}
 ${result?dialogueReport(run):dialogueReplies(run)}
 </section>`
}
function dialogueAction(k,n,v){
if(place!=='dialogue'||!k.startsWith('dlg'))return false;
const run=dialogueRun;
if(k==='dlgExit'||!run||run.lang!==dialect){
dialogueRun=null;showAdventures();return true
}
switch(k){
case 'dlgPick':{
const i=run.options.findIndex((_,j)=>run.ticket+'-'+j===n);
if(i>=0)dialoguePick(run,i);
break
}
case 'dlgDE':
run.showDE=!run.showDE;
dialogueDraw(true);break;
case 'dlgHint':dialogueFeedback(run,Number(n));break;
case 'dlgAgain':if(run.result)beginAdventure(run.index);break;
default:return false
}
return true
}
document.addEventListener('keydown',e=>{
if(place!=='dialogue'||!dialogueRun||dialogueRun.lang!==dialect||e.defaultPrevented||
e.altKey||e.metaKey||e.ctrlKey||e.repeat||$('#choose').open||$('#overlay').childElementCount||
e.target.matches('input,textarea,[contenteditable]'))return;
const i=Number(e.key)-1;
if(/^[1-3]$/.test(e.key)&&dialogueRun.options[i]){
e.preventDefault();dialoguePick(dialogueRun,i)
}
});
const wkThemes=[
['Am Morgen','vom-bett uhr woche getraenke'],
['Unter Freunden','freizeit einladen laune fest'],
['In der Bäckerei','laeden franken essen getraenke'],
['Neue Gesichter','kurs wohnen familie sprache'],
['Frühstück für alle','baeckerei rezept theke lokal'],
['Zahlen im Alltag','bargeld rechnung bank handy'],
['Auf dem Markt','theke kasse umtausch stadt'],
['Zeit für eine Pause','abmachen absage mittag arbeitszeit'],
['Gemeinsam essen','zmittag kuchen zopf apfel'],
['Mit dem Zug verreisen','nachtzug waggon gepaeck hund'],
['Wenn der Zug ausfällt','zugersatz ausflug radweg verlust'],
['Im Betrieb','schnuppertag tausch berufsschule aushilfe'],
['Wege in der Stadt','umleitung parkkarte train veloabo'],
['Mit dem Velo','veloabo reparatur schaden umleitung'],
['Eine neue Wohnung','moebel keller strom storen'],
['Im Verein','gv einwand sport nachbarschaft'],
['Wenn Pläne kippen','folge planung mitfahrt nachbesprechung'],
['Nach dem Streit','deeskalieren reaktion entgegen moral'],
['Verantwortung teilen','freiwillig verteilen vertretung mehrheit'],
['Im Gespräch mit dem Team','rueckhalt absprache grenze hinweis'],
['Höflich und indirekt','geschenkt wahl zumuten vielleicht'],
['Humor in der Festrede','abgang unterton tiefstapeln puenktlich'],
['Ein Spiel mit Worten','chabis auswahl schnitt doppelsinn'],
['Genau formulieren','zitat protest selbst berichtigen']
].map(([title,topics],ch)=>{
const level=Math.floor(ch/4),prefix=levels[level].toLowerCase();
return {id:'intro-'+ch,level,ch,title,
get packs(){return topics.split(' ').map(key=>byPack.get(prefix+'-'+key)).filter(Boolean)}}
});
const wkLengths=[5,4,3,3,4,5,5];
const wkNames=['Wörter entdecken','Genau hinhören','Im Gespräch','Sätze bauen','Deine Wörter','Sicherer werden','Wochenfinale'];
const wkIcons=['word','phones','talk','list','bookmark','brain','flag'];
let wkView=null,wkPins=[];
const wkRecords=t=>book().weeks?.[t.id]||{};
const wkCount=t=>wkLengths.reduce((n,_,i)=>n+Number(!!wkRecords(t)[i]),0);
function wkOpenTopic(t){
const day=wkLengths.findIndex((_,i)=>!wkRecords(t)[i]);
wkView={t,lang:dialect,day:day<0?6:day,summary:day<0};
wkPins=[]
}
function beginWeek(){
const b=book(),chosen=b.weekReturn?.from===peak?b.weekReturn.topic:b.weekChoice?.[levels[peak]];
wkOpenTopic(wkThemes.find(t=>t.id===chosen)||wkThemes[peak*4]);
go('wocheplan')
}
function wkRotate(a,n){
if(!a.length)return [];
const k=n%a.length;
return [...a.slice(k),...a.slice(0,k)]
}
function wkBatch(t,day){
const b=book(),runs=wkRecords(t)[day]?.runs||0;
const core=cat[t.level][t.ch%4],units=t.packs;
const source=wkRotate(core.cards,runs);
const matches=c=>c&&grade(c)===t.level;
const rows=Array.from({length:10},(_,j)=>units.map(u=>u.cards[j]).filter(Boolean)).flat();
const examples=new Set(),sentences=rows.filter(c=>{
const s=c.example?.[dialect],n=s?.split(' ').length;
if(!s||examples.has(s)||n<4||n>9||s.length>65)return false;
examples.add(s);return true
});
const pool=wkRotate(rows,4*runs);
const puzzles=wkRotate(sentences,3*runs);
const saved=day===4?[...new Set(b.saved.slice().reverse().map(findWord).filter(matches))]:[];
const due=day===5?reviewCards().filter(matches):[];
const misses=day===5?b.misses.map(findWord).filter(matches):[];
const prior=day===5?bank.filter(c=>matches(c)&&b.recall[c.id]?.first===false):[];
const weak=[...new Set([...misses,...prior,...due])];
const combine=(a,more,n)=>[...new Set([...a,...more])].slice(0,n);
const personal=combine(saved,wkRotate(pool,8),4);
const practice=combine(wkRotate(weak,runs*5),[...source,...pool],5);
return {core,source,pool,puzzles,saved,weak,personal,practice}
}
function wkQuestions(t,day){
const {core,source,pool,puzzles,personal,practice}=wkBatch(t,day);
switch(day){
case 0:return [source[0],pool[0],source[2],pool[1],pool[2]].map((c,i)=>choice(c,i===2||i===4));
case 1:return source.slice(0,4).map(listenTask);
case 2:return [0,1,2].map(i=>dialogueTurn(core,i));
case 3:return puzzles.slice(0,3).map(phrasePuzzle);
case 4:return personal.map((c,i)=>choice(c,i%2===0));
case 5:return practice.map((c,i)=>i===1?listenTask(c):choice(c,i!==2));
case 6:return [choice(pool[3],true),dialogueTurn(core,0),listenTask(source[4]),
phrasePuzzle(puzzles.find((c,i)=>i>=3&&c.pack!==pool[3].pack)),sceneQ(t.ch)]
}
}
function wkPlay(t,day,replay=null){
if(!t||!Number.isInteger(day)||day<0||day>=7)return;
const questions=replay?replay.map(q=>{
const a=shuffle(q.a);
if(q.type==='order'&&a.join(' ')===q.yes)a.push(a.shift());
return {...q,a,order:[]}
}):wkQuestions(t,day);
launch('Tag '+(day+1)+' · '+levels[t.level],questions,null,t.ch);
play.weekTask={id:t.id,lang:dialect,day}
}
function finishWeekTask(g){
const task=g?.weekTask;
if(!task||task.closed||task.lang!==dialect||g.node!==null||g.queue?.length!==0||g.correct!==g.count)return false;
const t=wkThemes.find(u=>u.id===task.id),i=task.day;
if(!t||!Number.isInteger(i)||i<0||i>=wkLengths.length||g.count!==wkLengths[i])return false;
task.closed=true;
const b=book(),weeks=b.weeks??={},days=weeks[t.id]??={},prev=days[i];
const score=Math.round(100*g.first/g.count);
days[i]={date:today(),firstDay:prev?.firstDay??today(),runs:(prev?.runs||0)+1,hits:g.first,total:g.count,best:Math.max(prev?.best??0,score)};
wkOpenTopic(t);
return true
}
function wkTitle(t,i){
return i===2?'Mit '+D.Encounters[t.ch].name+' reden':wkNames[i]
}
function wkPreview(t,day){
const {source,pool,puzzles,saved,weak,personal,practice}=wkBatch(t,day);
const enc=D.Encounters[t.ch];
const sample=s=>`<div class="wkSample" lang="gsw-CH">${esc(s)}</div>`;
const snippet=cards=>sample(cards.map(c=>c[dialect]).join(' · '));
switch(day){
case 0:return '<p>Finde die Bedeutung und wähle danach selbst die passenden Wörter im Dialekt.</p>'+snippet([source[0],pool[0]]);
case 1:{
const dialectAudio=source.slice(0,4).every(c=>D.media[dialect+'-'+c.id+'.mp3']);
return '<p>'+(dialectAudio?'Hör dir die Wörter auf '+longName()+' an und finde die Bedeutung.':'Hör die Bedeutung auf Hochdeutsch und finde den Ausdruck auf '+longName()+'.')+'</p>'+
'<div class="wkAside">'+ico('phones',20)+'<span>Ohne Ton kannst du den Text einblenden.</span></div>'
}
case 2:return '<p>'+esc(enc.goal)+'</p>'+sample('«'+enc.turns[0].partner[dialect]+'»');
case 3:return '<p>Baue drei Sätze im Dialekt. Mit diesem Satz geht es los.</p><div class="wkSample">'+esc(puzzles[0].example.de)+'</div>';
case 4:return '<p>'+(saved.length>=4?'Übe vier gemerkte Wörter dieser Stufe. Du kannst die Auswahl vorher anpassen.':
saved.length?'Wir ergänzen deine Merkliste für diese Runde mit Wörtern aus dem Thema.':'Hier sind vier Vorschläge aus dem Thema. Du kannst vorher eigene Wörter merken.')+'</p>'+
btn('wkWords',ico('bookmark',18,!!saved.length)+'<span>'+esc(personal.slice(0,2).map(c=>c[dialect]).join(' · '))+'<small>Wörter auswählen</small></span>'+ico('next',16),'wkPickWords');
case 5:return '<p>'+(weak.length?'Zuerst kommen Wörter, die noch unsicher oder wieder fällig sind. Wir ergänzen sie bei Bedarf mit Wörtern aus dem Thema.':'Du hast gerade keine offenen Wörter auf dieser Stufe. Wiederhole die wichtigsten Ausdrücke aus dem Gespräch.')+'</p>'+snippet(practice.slice(0,2));
case 6:return '<p>Hör zu, antworte im Gespräch und bilde einen Satz. Zum Schluss löst du eine kurze Leseaufgabe.</p>'+sample(D.Scenes[t.ch][dialect].split('\n')[0])
}
}
function wkPickTopic(level){
sheet('Thema wählen',`<div class="wkPick">
 <div class="seg" role="group" aria-label="Stufe für den Wochenplan">${levels.map((l,i)=>btn('wkLevel:'+i,l,i===level?'active':'').replace('<button ',`<button aria-pressed="${level===i}" `)).join('')}</div>
 ${wkThemes.filter(t=>t.level===level).map(t=>btn('wkTopic:'+t.ch,
`<i>${art(t.ch)}</i><span><b>${esc(t.title)}</b><small>${wkCount(t)} von 7 erledigt</small></span>${ico(wkView.t===t?'check':'next',18)}`,'wkTopicRow')).join('')}
 <p>Deine Ergebnisse bleiben für jedes Thema erhalten. Die gewählte Stufe gilt nur für den Wochenplan.</p></div>`)
}
function wkChooseWords(retain=false){
const {t}=wkView;
if(!retain){
const {pool,personal,saved}=wkBatch(t,4);
wkPins=[...new Set([...personal,...pool.slice(0,2),...saved,...pool])].slice(0,8)
}
const y=retain?$('.wkWords')?.parentElement?.scrollTop||0:0;
sheet('Deine Merkliste',`<div class="wkWords">
 <p>Tippe zum Merken oder Entfernen. Du übst die vier zuletzt gemerkten Wörter auf ${levels[t.level]}. Freie Plätze füllen wir mit Vorschlägen.</p>
 ${wkPins.map((c,i)=>btn('wkPin:'+i,`<span><b lang="gsw-CH">${esc(c[dialect])}</b><small>${esc(c.de)}</small></span>${ico('bookmark',21,savedWord(c))}`,'wkWordRow').replace('<button ',`<button aria-pressed="${savedWord(c)}" `)).join('')}
 ${primary('wkStart:4','Vier Wörter üben')}</div>`);
const wrap=$('.wkWords')?.parentElement;if(wrap)wrap.scrollTop=y
}
function wkInfo(){
sheet('Dein Wochenplan',`<div class="wkGuide">
 <h3>Dein eigenes Tempo</h3><p>Wähle einen der sieben Tage. Du kannst mehrere Runden am selben Tag spielen oder zwischendurch pausieren. Dein Plan läuft nie ab.</p>
 <h3>Deine Ergebnisse</h3><p>Jede abgeschlossene Runde zählt fürs Tagesziel. Wiederholungen können deinen Bestwert verbessern. Für die Wochenbilanz zählt dein letzter Durchgang.</p>
 <h3>Dein Thema</h3><p>Wähle für jede Stufe eines von vier Themen. Dein Fortschritt bleibt pro Thema und Dialekt gespeichert.</p>
 ${primary('dismiss','Verstanden')}</div>`)
}
function wkOverview(){
const {t,day}=wkView,done=wkRecords(t);
sheet('Deine sieben Tage',`<div class="wkAll">
 ${wkLengths.map((n,i)=>btn('wkDay:'+i,`<span>${i+1}</span><div><b>${esc(wkTitle(t,i))}</b><small>${done[i]?dayName(done[i].date)+' · Bestwert '+done[i].best+' %':n+' Aufgaben'}</small></div>${ico(done[i]?'done':'next',19)}`,'wkDayRow'+(done[i]?' wkCompleted':'')+(day===i?' wkCurrent':''))).join('')}
 <p>Jede Runde zählt für dein Tagesziel. Du kannst die Tage in beliebiger Reihenfolge spielen und jederzeit pausieren.</p>
 </div>`)
}
function wkResult(t){
const records=Object.values(wkRecords(t));
const hits=records.reduce((sum,x)=>sum+x.hits,0),total=records.reduce((sum,x)=>sum+x.total,0);
const days=new Set(records.map(x=>x.firstDay)).size;
return `<div class="wkReport">
 <small>${ico('done',19)} Alle sieben Runden gespielt</small><h2>Woche geschafft!</h2>
 <p>${hits} von ${total} Aufgaben auf Anhieb gelöst. Es zählt der letzte Durchgang jeder Runde.</p>
 <div class="wkAside">${ico('cal',20)}<span>${days===1?'An einem Tag geschafft':'An '+days+' Tagen geübt'}</span></div>
 </div>`
}
function weekPage(){
if(!premiumOn())return premiumPage();
if(!wkView||wkView.lang!==dialect)wkOpenTopic(wkThemes[peak*4]);
const {t,day,summary}=wkView;
const records=wkRecords(t),done=wkCount(t),score=records[day];
const tabs=wkLengths.map((_,i)=>{
const selected=day===i&&!summary;
const label='Tag '+(i+1)+', '+wkTitle(t,i)+(records[i]?', erledigt':'');
return btn('wkDay:'+i,`<span>${i+1}${records[i]?ico('check',18):''}</span>`,'wkDay'+(records[i]?' wkDone':'')+(selected?' wkActive':''),label).replace('<button ',`<button aria-pressed="${selected}" `)
}).join('');
const show=summary?wkResult(t):`<div class="wkTask">
  <small>${ico(wkIcons[day],18)} Tag ${day+1} · ${wkLengths[day]} Aufgaben</small>
  <h2>${esc(wkTitle(t,day))}</h2>${wkPreview(t,day)}
  ${score?`<div class="wkBest">${ico('done',16)} Bestwert ${score.best} % · Zuletzt am ${dayName(score.date)}</div>`:''}
 </div>`;
return `<section class="night nightPage wkPage" aria-label="Wochenplan">
 <div class="wkHero" aria-hidden="true">${art(t.ch)}</div>
 ${top('Wochenplan',round('wkInfo','info','Wie funktioniert der Wochenplan?'))}
 <div class="scroll wkBody">
 <div class="wkLead"><small>${levels[t.level]} · ${locationName()}</small>
 ${btn('wkTopics',`<span>${esc(t.title)}</span>${ico('down',21)}`,'wkTitle','Thema wechseln, '+t.title)}</div>
 <div class="wkStrip">
 <div class="row"><b>${done} von 7 erledigt</b>${btn(done===7&&!summary?'wkSummary':'wkOverview',done===7&&!summary?'Wochenbilanz':'Alle Tage','wkSeeAll')}</div>
 <div class="wkDays" role="group" aria-label="Übungstag wählen">${tabs}</div>
 </div>
 <div class="wkDetail" aria-live="polite">${show}</div>
 </div>
 <div class="wkFooter">${summary?primary('wkTopics','Neues Thema wählen'):primary('wkStart:'+day,'Tag '+(day+1)+(score?' wiederholen':' starten'))}
 ${summary?btn('wkOverview','Eine Runde wiederholen','ghost'):btn('wkTopics',ico('swap',16)+'Thema wechseln','ghost')}
 </div></section>`
}
function weekAction(a,arg,idx){
if(a==='again'&&place==='ende'&&play?.weekTask){
const task=play.weekTask,t=wkThemes.find(u=>u.id===task.id);
if(premiumOn()&&task.lang===dialect)wkPlay(t,task.day,play.original);
else showPremium();
return true
}
if(place!=='wocheplan'||!a.startsWith('wk')||!wkView)return false;
if(!premiumOn()){showPremium();return true}
const {t}=wkView;
switch(a){
case 'wkInfo':wkInfo();break;
case 'wkOverview':wkOverview();break;
case 'wkTopics':wkPickTopic(t.level);break;
case 'wkLevel':if(levels[idx])wkPickTopic(idx);break;
case 'wkTopic':{
const next=wkThemes[idx];if(!next)break;
const b=book(),choice=b.weekChoice??={};
choice[levels[next.level]]=next.id;
b.weekReturn={from:peak,topic:next.id};
wkOpenTopic(next);dismiss();persist();draw();break
}
case 'wkDay':if(Number.isInteger(idx)&&idx>=0&&idx<7){
wkView.day=idx;wkView.summary=false;dismiss();draw()
}break;
case 'wkSummary':if(wkCount(t)===7){wkView.summary=true;draw()}break;
case 'wkWords':if(wkView.day===4)wkChooseWords();break;
case 'wkPin':if(wkView.day===4&&wkPins[idx]){
wordAction('pin',wkPins[idx].id);wkChooseWords(true)
}break;
case 'wkStart':if(idx===wkView.day)wkPlay(t,idx);break;
default:return false
}
return true
}
let pbState=null;
const pbNames={de:['Deutsch','Hochdeutsch'],zh:['Züri','Zürichdeutsch'],be:['Bärn','Berndeutsch']};
const pbCount=n=>n===1?'1 Ausdruck':n+' Ausdrücke';
const pbPages=n=>n===1?'1 A4-Seite':n+' A4-Seiten';
const pbCurrent=i=>Math.max(0,Math.min(stageIndex(i),cat[i].length-1));
function pbReset(){
pbState={region:dialect,level:peak,unit:pbCurrent(peak),source:'stage',practice:false,omitted:new Set(),page:0,zoom:false,query:'',limit:40};
return pbState
}
function beginPhrasebook(){pbReset();go('spickzettel')}
function pbStateNow(){return pbState?.region===dialect?pbState:pbReset()}
function pbModel(){
const s=pbStateNow(),stage=cat[s.level][s.unit];
const saved=[...new Set(book().saved)].map(id=>byCard.get(id)).filter(Boolean);
const all=s.source==='saved'?saved:s.source==='stage'?stage.cards:[...new Map([...stage.cards,...saved].map(c=>[c.id,c])).values()];
const cards=all.filter(c=>!s.omitted.has(c.id));
const langs=dialects.filter(l=>l===s.region||cards.some(c=>c[l]));
const groups=Math.ceil(cards.length/10);
const pages=groups*(s.practice?2:1);
const label=s.source==='saved'?'Meine Merkliste':s.source==='both'?'Mein Wortschatz':stage.topic;
const code=levels[s.level],num=String(s.unit+1).padStart(2,'0');
const caption=s.source==='saved'?'Merkliste':s.source==='both'?stage.topic+' + Merkliste':'Etappe '+num;
const file=(s.source==='saved'?'Merkliste':code+'-'+num.padStart(3,'0')+(s.source==='both'?'-Plus':''))+(s.practice?'-Uebungen':'');
return {s,stage,code,caption,label,saved,all,cards,langs,groups,pages,name:'SwissTalk-Spickzettel-'+file+'.pdf'}
}
const pbWidths=[
[278,278,355,556,556,889,667,191,333,333,389,584,278,333,278,278,
556,556,556,556,556,556,556,556,556,556,278,278,584,584,584,556,1015,
667,667,722,722,667,611,778,722,278,500,667,556,833,722,778,667,778,722,667,611,722,667,944,667,667,611,
278,278,278,469,556,333,556,556,500,556,556,278,556,556,222,222,500,222,833,556,556,556,556,333,500,278,556,500,722,500,500,500],
[278,333,474,556,556,889,722,238,333,333,389,584,278,333,278,278,
556,556,556,556,556,556,556,556,556,556,333,333,584,584,584,611,975,
722,722,722,722,667,611,778,722,278,556,722,611,833,722,778,667,778,722,667,611,722,667,944,667,667,611,
333,278,333,584,556,333,556,611,556,611,556,333,611,611,278,278,556,278,889,611,611,611,611,389,556,333,611,556,778,556,556,500]
];
function pbWidth(text,size,bold=false,track=0){
const table=pbWidths[+bold];
let units=0;
for(const c of text.normalize('NFD')){
if(/\p{Mark}/u.test(c))continue;
units+=table[c.charCodeAt(0)-32]||({'’':bold?278:222,'–':556,'«':556,'»':556,'·':278})[c]||1000
}
return units*size/1000+Math.max(0,text.length-1)*track
}
function pbLines(text,width,size,bold=false){
const parts=text.trim().split(/\s+/),lines=[];
let current='';
for(const word of parts){
const value=current?current+' '+word:word;
if(current&&pbWidth(value,size,bold)>width){lines.push(current);current=word}
else current=value
}
if(current)lines.push(current);
return lines
}
function pbLayout(m,number){
if(!Number.isInteger(number)||number<0||number>=m.pages)throw Error('Seite fehlt');
const index=number%m.groups, exercise=number>=m.groups;
const lo=Math.floor(index*m.cards.length/m.groups),hi=Math.floor((index+1)*m.cards.length/m.groups);
const group=m.cards.slice(lo,hi);
const rows=exercise?group.slice().reverse():group;
const dark='16191C',ink='23292D',muted='596166',red='D91D2C',grey='D7DADB';
const ops=[];
function text(t,x,y,size,bold=false,color=ink,max=520,track=0,right=false){
const width=pbWidth(t,size,bold,track);
if(width>max)size=(max-track*(t.length-1))*size/pbWidth(t,size,bold);
if(right)x-=pbWidth(t,size,bold,track);
ops.push({t,x,y,size,bold,color,track})
}
const bar=(x,y,w,h,color)=>ops.push({x,y,w,h,color});
const rule=(y,color=grey,width=.55)=>bar(36,y,523,width,color);
const both=m.langs.length>1,keys=['de',...m.langs],lang=keys.map(k=>pbNames[k][0]),xx=both?[36,215,394]:[36,297],ww=both?[161,161,165]:[243,262];
const no=String(number+1).padStart(2,'0'),pages=String(m.pages).padStart(2,'0');
ops.push({mark:true,x:36,y:34,w:133});
text(exercise?'ÜBUNGSBLATT':'SPICKZETTEL',559,50,10,true,dark,185,1.3,true);
rule(75,dark,1.1);
const badge=m.s.source==='stage'?m.code:'';
const caption=m.s.source==='saved'?'Persönliche Auswahl':m.caption;
text(caption,36,101,11.5,true,muted,420);
text(m.label,35,144,35,true,dark,badge?423:520,-.9);
if(badge)text(badge,559,144,45,true,red,84,-1.75,true);
const intro=exercise?'Übersetze jede Zeile '+(both?'in beide Dialekte':'auf '+pbNames[m.langs[0]][1])+'. Die Lösungen findest du auf Seite '+(index+1)+'.':
m.groups>1?'Ausdrücke '+(lo+1)+' bis '+hi+' von '+m.cards.length:pbCount(rows.length)+' auf Hochdeutsch'+(both?', ':' und ')+m.langs.map(l=>pbNames[l][1]).join(' und ');
text(intro,36,170,11.4,false,muted);
const header=191;
bar(36,header,523,31,'F0F2F2');
rule(header,dark,1);
lang.forEach((l,j)=>text(l,xx[j]+6,header+20,12,true,dark));
const first=header+31,h=exercise?50:41.5;
const sample=group.find(c=>c.example?.de&&c.example.zh!==c.example.be)||group.find(c=>c.example?.zh!==c.example?.be)||group[0];
rows.forEach((c,i)=>{
const y=first+i*h;
keys.forEach((key,j)=>{
const x=xx[j]+6,w=ww[j]-5;
if(!c[key]){bar(x,y+h/2,9,.8,'AAB0B3');return}
if(exercise&&j){
bar(x,y+h-9,w-4,.65,'AAB0B3');
bar(x,y+h-28,w-4,.46,'E0E2E3');
return
}
const bold=j===0;
let fs=12,lines=pbLines(c[key],w,fs,bold);
while(lines.length>2&&fs>10){fs-=.25;lines=pbLines(c[key],w,fs,bold)}
const step=fs+2;
lines.forEach((line,k)=>text(line,x,y+h/2+fs*.34+(k-(lines.length-1)/2)*step,fs,bold,bold?dark:ink,w))
});
rule(y+h,i===rows.length-1?dark:grey,i===rows.length-1?.85:.55)
});
const after=first+rows.length*h;
if(exercise){
const start=after+25;
text('Dein eigener Satz',36,start,12,true,dark);
text('Verwende einen der Ausdrücke in einem neuen Satz.',163,start,11,false,muted,390);
for(let y=start+27;y<785;y+=27)rule(y,'B1B7BA',.55)
}else{
const ex=sample.example||{};
const examples=keys.map((k,j)=>({label:lang[j],value:ex[k]})).filter(x=>x.value);
let fs=11.4,pairs=[];
do{
pairs=examples.map(e=>({...e,lines:pbLines(e.value,424,fs)}));
if(pairs.reduce((n,e)=>n+e.lines.length*(fs+2.5)+5,0)<=99||fs<=9.7)break;
fs-=.25
}while(true);
const blockHeight=42+pairs.reduce((n,e)=>n+e.lines.length*(fs+2.5)+5,0);
const top=Math.max(after+16,776-blockHeight);
if(top-after>63){
text('Eigene Notizen',36,after+25,12,true,dark);
for(let yy=after+51;yy<top-11;yy+=27)rule(yy,'C4CACB')
}
bar(36,top,523,blockHeight,'F3F5F5');
bar(36,top,3,blockHeight,red);
text('Im Gespräch',50,top+20,13,true,dark);
let y=top+41;
for(const e of pairs){
text(e.label,50,y,fs,true,muted);
e.lines.forEach((t,i)=>text(t,125,y+i*(fs+2.5),fs,false,ink,421));
y+=e.lines.length*(fs+2.5)+5
}
}
rule(794,dark,.85);
text('SwissTalk',36,813,10.5,true,dark);
text(exercise?'Schreiben':'Wortschatz',101,813,10.5,false,muted);
text(no+'  /  '+pages,559,813,10.5,true,dark,125,0,true);
return ops
}
function pbSVG(m,number){
const mark=D.Assessment.layout.mark;
const render=o=>{
if(o.mark)return `<g transform="translate(${o.x} ${o.y}) scale(${o.w/mark.width})">${certBrandParts(mark,'#16191C')}</g>`;
if(o.t!==undefined)return `<text x="${o.x}" y="${o.y}" font-size="${o.size}" font-weight="${o.bold?700:400}" letter-spacing="${o.track}" fill="#${o.color}">${esc(o.t)}</text>`;
return `<rect x="${o.x}" y="${o.y}" width="${o.w}" height="${o.h}" fill="#${o.color}"/>`
};
return `<svg class="pbPaper" aria-hidden="true" viewBox="0 0 595 842" font-family="Helvetica,Arial,sans-serif"><rect width="595" height="842" fill="white"/>${pbLayout(m,number).map(render).join('')}</svg>`
}
function pbPDF(m){
if(!m.pages)throw Error('Keine Auswahl');
const n=v=>String(+v.toFixed(3)),rgb=hex=>hex.match(/../g).map(s=>n(parseInt(s,16)/255)).join(' ');
const stream=(s,t='')=>'<< '+t+' /Length '+s.length+' >>\nstream\n'+s+'endstream';
const mark=D.Assessment.layout.mark;
let logo='';
for(const shape of mark.shapes){
logo+=rgb(shape.color==='151515'?'16191C':shape.color)+' rg\n';
for(const c of shape.commands)logo+=c.p.join(' ')+' '+({M:'m',L:'l',C:'c',Z:'h'})[c.op]+'\n';
logo+='f*\n'
}
const objects=['<< /Type /Catalog /Pages 2 0 R /Lang (de-CH) >>','',
'<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>',
'<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold /Encoding /WinAnsiEncoding >>',
stream(logo,`/Type /XObject /Subtype /Form /BBox [0 0 ${mark.width} ${mark.height}] /Resources << >>`),
'<< /Title (SwissTalk Spickzettel) /Creator (SwissTalk) >>'];
const kids=[];
for(let i=0;i<m.pages;i++){
let body='',color='';
for(const o of pbLayout(m,i)){
if(o.mark){
const ratio=n(o.w/mark.width);
body+=`q ${ratio} 0 0 -${ratio} ${o.x} ${n(842-o.y)} cm /M Do Q\n`;
continue
}
if(color!==o.color){color=o.color;body+=rgb(color)+' rg\n'}
if(o.t===undefined)body+=`${n(o.x)} ${n(842-o.y-o.h)} ${n(o.w)} ${n(o.h)} re f\n`;
else{
const hex=certAnsi(o.t);
if(hex===null)throw Error('Zeichensatz');
body+=`BT /${o.bold?'B':'R'} ${n(o.size)} Tf ${o.track} Tc ${n(o.x)} ${n(842-o.y)} Td <${hex}> Tj ET\n`
}
}
const id=objects.length+1;kids.push(id+' 0 R');
objects.push(`<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Resources << /Font << /R 3 0 R /B 4 0 R >> /XObject << /M 5 0 R >> >> /Contents ${id+1} 0 R >>`,stream(body))
}
objects[1]=`<< /Type /Pages /Count ${kids.length} /Kids [${kids.join(' ')}] >>`;
let pdf='%PDF-1.7\n%SwissTalk-Spickzettel\n',xref='0000000000 65535 f \n';
objects.forEach((value,i)=>{
xref+=String(pdf.length).padStart(10,'0')+' 00000 n \n';
pdf+=(i+1)+' 0 obj\n'+value+'\nendobj\n'
});
const offset=pdf.length;
pdf+=`xref\n0 ${objects.length+1}\n${xref}trailer\n<< /Size ${objects.length+1} /Root 1 0 R /Info 6 0 R >>\nstartxref\n${offset}\n%%EOF\n`;
return Uint8Array.from(pdf,ch=>ch.charCodeAt(0))
}
function pbDownload(){
const m=pbModel();
if(!m.pages){note('Wähle mindestens einen Ausdruck.');return}
try{
const bytes=pbPDF(m);
if(typeof exportDocument==='function')exportDocument(m.name,bytes);
else{
const url=URL.createObjectURL(new Blob([bytes],{type:'application/pdf'}));
const link=document.createElement('a');
link.href=url;link.download=m.name;link.hidden=true;document.body.append(link);
link.click();link.remove();setTimeout(()=>URL.revokeObjectURL(url),60000)
}
cue('save')
}catch{note('Das PDF konnte nicht erstellt werden. Versuche es erneut.')}
}
function pbTabs(items,active,group,action){
return `<div class="pbTabs" role="group" aria-label="${group}">${items.map(([k,label])=>`<button data-do="${action}:${k}" aria-pressed="${k===active}">${esc(label)}</button>`).join('')}</div>`
}
function pbFileButton(m){
const arrow='<svg width="21" height="21" viewBox="0 0 24 24" aria-hidden="true" class="ico"><path d="M12 3v12m-5-5 5 5 5-5M4 15v4q0 2 2 2h12q2 0 2-2v-4"/></svg>';
return `<button class="main pbPDF" data-do="pbPDF" ${m.pages?'':'disabled'}>${arrow} PDF speichern</button>`
}
function phrasebookPage(){
const m=pbModel(),s=m.s,available=m.cards.length>0;
if(typeof premiumOn==='function'&&!premiumOn())return premiumPage();
const option=(a,icon,title,sub,after='')=>btn(a,ico(icon,22)+'<span><b>'+esc(title)+'</b><small>'+esc(sub)+'</small></span>'+(after||ico('next',17)),'pbOption');
const demo=m.pages?btn('pbInspect',pbSVG(m,0)+`<i>${ico('full',16)}</i>`,'pbSample','Seite vergrössern'):
`<div class="pbEmpty">${ico(m.all.length?'list':'bookmark',29)}<h2>${m.all.length?'Deine Auswahl ist leer':'Noch nichts gemerkt'}</h2><p>${m.all.length?'Wähle Ausdrücke für deinen Spickzettel aus.':'Tippe bei einem Wort auf das Lesezeichen. Dann kannst du es hier ausdrucken.'}</p>${btn(m.all.length?'pbAll':'pbWords',m.all.length?'Alle auswählen':'Wörter entdecken','secondary')}</div>`;
const stageName=s.source==='saved'?null:option('pbChoose','book',m.stage.topic,m.code+', Etappe '+(s.unit+1)+' von '+cat[s.level].length);
const practice=`<button class="pbOption" data-do="pbExercises" role="switch" aria-checked="${s.practice}">${ico('pen',22)}<span><b>Übungsblatt ergänzen</b><small>${m.langs.length>1?'Beide Dialekte':'Den Dialekt'} aus dem Kopf ergänzen</small></span><i class="pbSwitch"></i></button>`;
return `<section class="night nightPage pbPage">
 ${top('Spickzettel',round('pbInfo','info','So funktioniert der Spickzettel'))}
 <div class="scroll pbBody">
 ${pbTabs([['stage','Etappe'],['saved','Merkliste'],['both','Beides']],s.source,'Quelle wählen','pbSource')}
 <div class="pbShow${available?'':' pbBlank'}">${demo}</div>
 <div class="pbOptions">
 ${stageName||''}
 ${m.all.length?option('pbPick','list','Ausdrücke wählen',m.cards.length+' von '+m.all.length+' ausgewählt'):''}
 ${m.all.length?practice:''}</div>
 </div>
 <div class="pbFooter">${pbFileButton(m)}
 <small>${available?pbPages(m.pages)+' · Deutsch'+(m.langs.length>1?', ':' und ')+m.langs.map(l=>pbNames[l][0]).join(' und '):'Wähle mindestens einen Ausdruck.'}</small></div>
 </section>`
}
function pbInspect(){
const m=pbModel(),s=m.s;
if(!m.pages)return;
s.page=clamp(s.page,0,m.pages-1);
const nav=(next,icon,t)=>`<button data-do="pbTurn:${next}" aria-label="${t}" ${s.page+next<0||s.page+next>=m.pages?'disabled':''}>${ico(icon,19)}</button>`;
const scrub=m.pages>4?'<input type="range" class="pbSeek" aria-label="PDF-Seite" min="1" max="'+m.pages+'" value="'+(s.page+1)+'">':'';
const controls=`<div class="pbPageControls">${nav(-1,'back','Vorherige Seite')}<span>${s.page+1} von ${m.pages}</span>${nav(1,'next','Nächste Seite')}${btn('pbZoom',s.zoom?'1×':'2×','',s.zoom?'Verkleinern':'Vergrössern')}</div>`;
sheet('Druckansicht',`<div class="pbInspect">${controls}${scrub}<div class="pbCanvas${s.zoom?' enlarged':''}">${pbSVG(m,s.page)}</div>${pbFileButton(m)}</div>`)
const range=$('.pbSeek');
if(range)range.oninput=()=>{
s.page=clamp(Number(range.value)-1,0,m.pages-1);
$('.pbPageControls span').textContent=(s.page+1)+' von '+m.pages;
$('[data-do="pbTurn:-1"]').disabled=s.page===0;
$('[data-do="pbTurn:1"]').disabled=s.page+1===m.pages;
const box=$('.pbCanvas');box.innerHTML=pbSVG(m,s.page);box.scrollTo(0,0)
}
}
const pbNormalize=t=>t.toLocaleLowerCase('de-CH').normalize('NFD').replace(/\p{Mark}/gu,'').trim();
function pbSelector(level=pbStateNow().level){
const m=pbModel(),s=m.s;
sheet('Etappe wählen',`<div class="pbPick">
 ${pbTabs(levels.map((l,i)=>[i,l]),level,'Kursstufe','pbLevel')}
 <label class="pbSearch">${ico('search',18)}<input type="search" enterkeyhint="search" autocorrect="off" autocomplete="off" placeholder="Alle ${cat.flat().length} Etappen durchsuchen" aria-label="Etappen durchsuchen"></label>
 <div class="pbList"></div></div>`);
const input=$('.pbSearch input'),items=cat.flat().map((unit,i)=>({unit,i,num:cat[unit.levelIndex].indexOf(unit)+1}));
const render=()=>{
const q=pbNormalize(input.value);
const found=items.filter(({unit:u,num})=>q?pbNormalize(u.level+' '+num+' '+u.topic).includes(q):u.levelIndex===level);
$('.pbList').innerHTML=found.map(({unit:u,i,num})=>
btn('pbUnit:'+i,`<small>${q?u.level+' · ':''}${String(num).padStart(2,'0')}</small><span>${esc(u.topic)}</span>${u===m.stage?ico('check',20):ico('next',15)}`,u===m.stage?'picked':'')
).join('')||'<p>Keine passende Etappe gefunden.</p>'
};
input.oninput=render;render()
}
function pbPickWords(){
const m=pbModel();
sheet('Ausdrücke wählen',`<div class="pbPick">
 <div class="pbPickHead">${btn('pbAll','Alle')+btn('pbNone','Keine')}<span class="pbSelected" role="status">${m.cards.length} von ${m.all.length}</span>${btn('pbDone','Fertig')}</div>
 <label class="pbSearch">${ico('search',18)}<input type="search" enterkeyhint="search" autocorrect="off" autocomplete="off" placeholder="In allen Spalten suchen" aria-label="Ausdrücke durchsuchen"></label>
 <div class="pbList pbWords"></div></div>`);
const input=$('.pbSearch input');
input.oninput=()=>{pbState.limit=40;pbWordRows()};
pbState.limit=40;pbWordRows()
}
function pbWordRows(){
const m=pbModel(),list=$('.pbWords'),input=$('.pbSearch input');
if(!list||!input)return;
const q=pbNormalize(input.value);
let total=0,markup='';
m.all.forEach((c,i)=>{
if(q&&!pbNormalize([c.de,c.zh,c.be].join(' ')).includes(q))return;
if(++total>m.s.limit)return;
const checked=!m.s.omitted.has(c.id);
markup+=`<button data-do="pbToggle:${i}" aria-pressed="${checked}"><i>${ico('check',16)}</i>
   <span><b>${esc(c.de)}</b>${dialects.filter(l=>c[l]).map(l=>`<small>${pbNames[l][0]} · ${esc(c[l])}</small>`).join('')}</span></button>`
});
list.innerHTML=(markup||'<p>Keine passenden Ausdrücke gefunden.</p>')+(total>m.s.limit?btn('pbMore','Mehr anzeigen','ghost'):'');
$('.pbSelected').textContent=m.cards.length+' von '+m.all.length
}
function pbUpdate(){
const visible=$('#screen .pbBody');
const y=visible?.scrollTop||0;
if(visible){$('#screen').innerHTML=phrasebookPage();const now=$('#screen .pbBody');if(now)now.scrollTop=y}
}
function phrasebookAction(a,arg,i){
if(!a.startsWith('pb')||place!=='spickzettel')return false;
if(typeof premiumOn==='function'&&!premiumOn())return false;
const s=pbStateNow();
switch(a){
case 'pbInfo':sheet('Dein Spickzettel',`<div class="pbHow"><h3>Wörter zusammenstellen</h3><p>Wähle eine der ${cat.flat().length} Etappen, deine Merkliste aus dem Kurs ${locationName()} oder beides. Das ändert deinen Lernstand nicht.</p><h3>Auf Papier üben</h3><p>Schreibe die Dialektformen aus dem Gedächtnis auf. Die passende Lösungsseite steht oben auf jedem Übungsblatt.</p><h3>Auf deinem Gerät</h3><p>Das PDF entsteht hier. Öffne die gesicherte Datei zum Drucken.</p></div>${primary('dismiss','Verstanden')}`);break;
case 'pbSource':
if(!['stage','saved','both'].includes(arg))break;
s.source=arg;s.omitted.clear();s.page=0;pbUpdate();break;
case 'pbChoose':pbSelector();break;
case 'pbLevel':if(cat[i])pbSelector(i);break;
case 'pbUnit':{
const u=cat.flat()[i];if(!u)break;
s.level=u.levelIndex;s.unit=cat[s.level].indexOf(u);s.omitted.clear();s.page=0;
dismiss();pbUpdate();break
}
case 'pbWords':go('woerter');break;
case 'pbPick':pbPickWords();break;
case 'pbMore':s.limit+=40;pbWordRows();break;
case 'pbToggle':{
const m=pbModel(),c=m.all[i];if(!c)break;
if(s.omitted.has(c.id))s.omitted.delete(c.id);else s.omitted.add(c.id);
const row=$('.pbWords [data-do="pbToggle:'+i+'"]');if(row)row.setAttribute('aria-pressed',String(!s.omitted.has(c.id)));
const label=$('.pbSelected');if(label)label.textContent=(m.all.length-s.omitted.size)+' von '+m.all.length;
s.page=0;pbUpdate();break
}
case 'pbAll':case 'pbNone':
s.omitted=a==='pbAll'?new Set():new Set(pbModel().all.map(c=>c.id));s.page=0;
pbWordRows();pbUpdate();break;
case 'pbDone':dismiss();pbUpdate();break;
case 'pbExercises':s.practice=!s.practice;pbUpdate();break;
case 'pbInspect':s.page=0;s.zoom=false;pbInspect();break;
case 'pbZoom':s.zoom=!s.zoom;$('.pbCanvas')?.classList.toggle('enlarged',s.zoom);
if($('.pbPageControls [data-do="pbZoom"]')){const el=$('.pbPageControls [data-do="pbZoom"]');el.textContent=s.zoom?'1×':'2×';el.setAttribute('aria-label',s.zoom?'Verkleinern':'Vergrössern')}break;
case 'pbTurn':if(Math.abs(i)===1){s.page+=i;pbInspect()}break;
case 'pbPDF':pbDownload();break;
default:return false
}
return true
}
const dictName=lang=>names[dialects.indexOf(lang)],dictCities={zh:'Zurich',be:'Bern'},dictSpeech={zh:'Zürichdeutsch',be:'Berndeutsch'};
const dictStep=60;
let dictQuery='',dictLevel=-1,dictSaved=false,dictCount=dictStep,dictAsk=false,dictTop=0,dictHits={open:[],closed:0};
const dictLang=()=>dialects.includes(mem.lookup)?mem.lookup:null;
const dictArticle=/^(?:der|die|das|den|dem|ein|eine|einen|einem|einer|de|dr|d|s|ds|di|en|e|es) (?=.)/;
const dictClean=s=>s.replace(/['’]/g,'').replace(/[^\p{L}\p{N}]+/gu,' ').trim();
const dictBare=s=>s.replace(dictArticle,'');
function dictForms(text){
const plain=text.replace(/\s*\([^)]*\)/g,'')||text,full=dictClean(norm(text)),bare=dictBare(dictClean(norm(plain)));
return {low:dictBare(dictClean(plain.toLocaleLowerCase('de-CH').replaceAll('ß','ss'))),full,bare,loose:bare.replace(/y/g,'i').replace(/ck/g,'k').replace(/(.)\1+/g,'$1')}
}
let dictBanks={};
function dictBank(lang){
return dictBanks[lang]??=courseOf(lang).words.map(c=>{
const sort=dictClean(norm(c[lang].replace(/^(?:[dD][eris]?|[sS]|[eE][ns]?) (?=\p{Lu})/u,'')));
return {c,sort,keys:[dictForms(c[lang]),dictForms(c.de)]}
}).sort((a,b)=>a.sort<b.sort?-1:a.sort>b.sort?1:0)
}
function dictNear(a,b){
const n=a.length,m=b.length;if(Math.abs(n-m)>1)return false;
let i=0;while(i<n&&a[i]===b[i])i++;
if(n===m)return a.slice(i+1)===b.slice(i+1)||a[i]===b[i+1]&&a[i+1]===b[i]&&a.slice(i+2)===b.slice(i+2);
return n>m?a.slice(i+1)===b.slice(i):a.slice(i)===b.slice(i+1)
}
function dictRank(k,q){
const full=' '+k.full+' ',word=' '+q.bare;
if(k.low===q.low)return 0;
if(k.full===q.full||k.bare===q.bare)return 1;
if(k.full.startsWith(q.full+' ')||k.bare.startsWith(q.bare+' '))return 2;
if(full.includes(word+' '))return 3;
if(k.full.startsWith(q.full)||k.bare.startsWith(q.bare))return 4;
if(full.includes(word))return 5;
if(q.bare.length>1&&k.full.includes(q.bare))return 6;
if(q.loose.length>1){const loose=' '+k.loose+' ';if(loose.includes(' '+q.loose))return loose.includes(' '+q.loose+' ')?7:8}
return q.words.length>1&&q.words.every(w=>full.includes(' '+w))?8:99
}
function dictTypo(k,q){
const words=k.full.split(' ');
return q.words.every(w=>words.some(x=>x.startsWith(w)||w.length>3&&(dictNear(w,x)||x.length>w.length&&(dictNear(w,x.slice(0,w.length))||dictNear(w,x.slice(0,w.length+1))))))
}
function dictFind(){
const lang=dictLang(),q=dictForms(dictQuery),kept=new Set((mem[lang]?.saved)||[]),mine=new Set(kept);
for(const l of dialects){for(const id of mem[l]?.saved||[])mine.add(id);for(const id in mem[l]?.recall||{})mine.add(id)}
const list=dictBank(lang).filter(o=>(dictLevel<0||grade(o.c)===dictLevel)&&(!dictSaved||kept.has(o.c.id)));
let hits=list;
if(q.bare){
q.words=q.bare.split(' ');
const by=rank=>list.map(o=>{const a=rank(o.keys[0]),b=rank(o.keys[1]);return {c:o.c,r:Math.min(a,b),n:o.keys[b<a?1:0].bare.length}}).filter(o=>o.r<99).sort((a,b)=>a.r-b.r||a.n-b.n||grade(a.c)-grade(b.c));
hits=by(k=>dictRank(k,q));
if(dictClean(dictQuery).length>4&&!hits.some(o=>o.r<6)){const known=new Set(hits.map(o=>o.c));hits=[...hits,...by(k=>dictTypo(k,q)?9:99).filter(o=>!known.has(o.c))]}
}else if(dictQuery.trim())hits=[];
const open=hits.filter(o=>levelReady(grade(o.c))||mine.has(o.c.id));
return {open,closed:hits.length-open.length,kept}
}
const dictMark=saved=>ico('bookmark',22,saved);
function dictRows(from=0){
const lang=dictLang(),{open,closed,kept}=dictHits,typed=!!dictQuery.trim();
return open.slice(from,dictCount).map((o,i)=>{
const c=o.c,saved=kept.has(c.id),letter=!typed&&o.sort[0];
return `${letter&&letter!==open[from+i-1]?.sort[0]?`<div class="dictLetter">${letter.toUpperCase()}</div>`:''}<div class="wordEntry dictRow">${btn('dictWord:'+c.id,`<b ${gsw}>${esc(c[lang])}</b><small>${esc(c.de)}</small>`)}<span class="dictLevel">${levels[grade(c)]}</span>${btn('dictPin:'+c.id,dictMark(saved),'pin '+(saved?'saved':''),(saved?'Entfernen':'Merken')+', '+c.de)}</div>`
}).join('')+(open.length>dictCount?btn('dictMore','Weitere anzeigen','secondary moreEntries'):closed&&open.length?btn('premium',dictClosed(closed,typed),'secondary moreEntries'):'')
}
const dictClosed=(n,typed)=>typed?n===1?'Ein weiterer Treffer mit Premium':num(n)+' weitere Treffer mit Premium':num(n)+' weitere Einträge mit Premium';
function dictContent_app(){
dictHits=dictFind();
const {open,closed}=dictHits,typed=!!dictQuery.trim(),lang=dictLang();
const twists=typed&&lang===dialect&&dictLevel<0&&!dictSaved?twistRows(norm(dictQuery)):'';
const count=typed&&open.length?`<p class="dictCount" role="status">${num(open.length)} Treffer</p>`:'';
if(open.length||twists)return count+twists+(open.length?dictRows():closed?btn('premium',dictClosed(closed,typed),'secondary moreEntries'):'');
if(closed)return `<div class="dictNone"><h2 role="status">${typed?num(closed)+' Treffer mit Premium':num(closed)+' Einträge auf Stufe '+levels[dictLevel]}</h2>${primary('premium','Mit Premium nachschlagen')}</div>`;
if(dictSaved&&!typed)return `<div class="dictNone"><h2 role="status">Noch nichts gemerkt</h2><p>Tippe auf das Lesezeichen neben einem Wort.</p></div>`;
return `<div class="dictNone"><h2 role="status">Kein Treffer</h2><p>Versuch es auf Hochdeutsch oder nur mit den ersten Buchstaben.</p>${dictLevel>=0||dictSaved?btn('dictAll','In allen Wörtern suchen','secondary'):''}</div>`
}
function dictShow(){
dictCount=dictStep;dictTop=0;
const box=$('#library');$('#entries').innerHTML=dictContent();box.scrollTop=0
}
function dictMore(){
const button=$('[data-do="dictMore"]');if(!button)return;
const from=dictCount;dictCount+=dictStep;button.outerHTML=dictRows(from)
}
function dictChoice(){
return `<section class="night dictChoice">${top('Welchen Dialekt suchst du?')}
 <div class="dictCities">${[dialect,other()].map(l=>btn('dictIn:'+l,`<img alt="" src="${D.media[dictCities[l]+'.jpg']}"><span><b ${gsw}>${dictName(l)}</b><small>${num(courseOf(l).words.length)} Einträge</small></span>`,'dictCity in-'+l)).join('')}</div></section>`
}
function dictPage(){
const lang=dictLang();if(!lang||dictAsk)return dictChoice();
if(dictTop)requestAnimationFrame(()=>{const box=$('.dictPage #library');if(box)box.scrollTop=dictTop});
return `<section class="collector night dictPage in-${lang}">${backdrop(dictCities[lang],'dictSky')}
 ${top('Wörterbuch',btn('dictAsk',`<i class="canton ${lang}"></i>${dictName(lang)}`,'pill','Dialekt wechseln, jetzt '+dictSpeech[lang]))}
 <div class="scroll" id="library"><div class="wordsList">
 <div class="dictSearch"><label class="query">${ico('search',22)}<input id="dictField" type="search" enterkeyhint="search" autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false" placeholder="Deutsch oder Dialekt" value="${esc(dictQuery)}" aria-label="Im Wörterbuch suchen">${btn('dictClear',ico('close',17),'dictClear','Eingabe löschen')}</label>${btn('dictSaved',dictMark(dictSaved),'pin '+(dictSaved?'saved':''),'Nur Gemerktes').replace('<button ',`<button aria-pressed="${dictSaved}" `)}</div>
 <div class="seg dictLevels" role="group" aria-label="Stufe">${['Alle',...levels].map((label,i)=>btn('dictLevel:'+(i-1),label,i-1===dictLevel?'active':'').replace('<button ',`<button aria-pressed="${i-1===dictLevel}" `)).join('')}</div>
 <div id="entries">${dictContent()}</div></div></div></section>`
}
function dictFade(){
const old=$('#screen>section');draw();
if(!old||pmQuiet())return;
old.classList.add('dictGhost');old.inert=true;old.setAttribute('aria-hidden','true');$('#screen').append(old);
old.animate([{opacity:1},{opacity:0}],{duration:360,easing:'cubic-bezier(.4,0,.2,1)',fill:'forwards'}).finished.finally(()=>old.remove())
}
function dictOpen(focus=true,push=true){
dictQuery='';dictLevel=-1;dictSaved=dictAsk=false;dictCount=dictStep;dictTop=0;
go('woerterbuch',push);
if(focus)$('#dictField')?.focus({preventScroll:true})
}
function dictBack(){
if(!dictAsk||!dictLang())return false;
dictAsk=false;dictFade();return true
}
function dictCard(id){
const lang=dictLang(),c=courseOf(lang).byWord.get(id);if(!c)return;
const away=lang==='zh'?'be':'zh',saved=!!mem[lang]?.saved?.includes(id),say=c.example?.[lang],twin=courseOf(away).byWord.get(id);
sheet(c[lang],`<div class="wordDetail dictCard"><p class="dictMeaning">${esc(c.de)}</p>
 ${say?`<p class="dictExample" ${gsw}>${esc(say)}</p>${c.example.de?`<p class="dictGerman">${esc(c.example.de)}</p>`:''}`:''}
 <div class="dictDo">${D.media[lang+'-'+id+'.mp3']?btn('dictPlay:'+id,ico('play',18,true)+'Anhören','secondary'):''}${btn('dictPin:'+id,dictPinText(saved),'secondary')}</div>
 ${lang===dialect?btn('openPack:'+(c.pack||'intro-'+c.chapter),'Zur Etappe','ghost'):''}
 ${twin?`<p class="dictOther">${dictName(away)}: <span ${gsw}>${esc(twin[away])}</span></p>`:''}</div>`);
const box=$('#overlay .sheet'),head=box.querySelector('h2');
box.classList.add('dictSheet');head.lang='gsw-CH';head.style.fontSize=phraseFit(c[lang],{max:38,min:22,width:290,height:150})+'px'
}
const dictPinText=saved=>ico('bookmark',19,saved)+(saved?'Gemerkt':'Merken');
function dictPin(id){
const b=mem[dictLang()]??={};b.saved??=[];
const saved=!b.saved.includes(id);b.saved=saved?[...b.saved,id]:b.saved.filter(x=>x!==id);persist();
dictHits.kept=new Set(b.saved);
const mark=$('#entries [data-do="dictPin:'+id+'"]'),big=$('#overlay [data-do="dictPin:'+id+'"]');
if(mark){mark.innerHTML=dictMark(saved);mark.classList.toggle('saved',saved);mark.setAttribute('aria-label',mark.getAttribute('aria-label').replace(/^[^,]+/,saved?'Entfernen':'Merken'))}
if(big)big.innerHTML=dictPinText(saved)
}
function dictAction(a,arg,i){
if(a==='dictOpen'){dictOpen();return true}
if(place!=='woerterbuch'||!a.startsWith('dict'))return false;
const field=$('#dictField');
switch(a){
case 'dictIn':if(!dialects.includes(arg))break;if(arg!==mem.lookup){dictCount=dictStep;dictTop=0}mem.lookup=arg;dictAsk=false;persist();dictFade();break;
case 'dictAsk':field?.blur();dictAsk=true;dictFade();break;
case 'dictClear':dictQuery=field.value='';dictShow();field.focus({preventScroll:true});break;
case 'dictAll':dictLevel=-1;dictSaved=false;dictTop=0;dictCount=dictStep;draw();break;
case 'dictLevel':dictLevel=levels[i]?i:-1;all('.dictLevels button').forEach((b,n)=>{b.classList.toggle('active',n-1===dictLevel);b.setAttribute('aria-pressed',String(n-1===dictLevel))});dictShow();break;
case 'dictSaved':{dictSaved=!dictSaved;const b=$('[data-do="dictSaved"]');b.innerHTML=dictMark(dictSaved);b.classList.toggle('saved',dictSaved);b.setAttribute('aria-pressed',String(dictSaved));dictShow();break}
case 'dictMore':dictMore();break;
case 'dictWord':field?.blur();dictCard(arg);break;
case 'dictPin':dictPin(arg);break;
case 'dictPlay':{const src=D.media[dictLang()+'-'+arg+'.mp3'];if(src)playFile(src);break}
}
return true
}
document.addEventListener('input',e=>{if(e.target.id==='dictField'){dictQuery=e.target.value;dictShow()}});
document.addEventListener('keydown',e=>{if(e.target.id==='dictField'&&e.key==='Enter')e.target.blur()});
document.addEventListener('scroll',e=>{
const box=e.target;if(place!=='woerterbuch'||box.id!=='library'||box.closest('.dictGhost'))return;
dictTop=box.scrollTop;if(box.scrollHeight-dictTop-box.clientHeight<1100)dictMore()
},true);
document.addEventListener('touchmove',e=>{if(document.activeElement?.id==='dictField'&&e.target.closest?.('#library'))document.activeElement.blur()},{passive:true});
let flash=null,flashDrag=null,flashExit=null;
const flashLength=()=>[5,10,20].includes(mem.deckSize)?mem.deckSize:5;
const flashSaved=()=>{
const f=book().deckRun;
return Array.isArray(f?.ids)&&f.lang===dialect&&f.ids.length>0&&f.ids.length<=20&&f.ids.every(id=>byCard.has(id))&&Array.isArray(f.ratings)&&f.ratings.length<f.ids.length&&f.ratings.every(r=>typeof r==='boolean')&&Array.isArray(f.more)?f:null
};
function flashRun(cards,rev=!!mem.reverseCards,source='Wortschatz',pool=cards){
const ids=cards.map(c=>c.id);
if(!ids.length)return;
flash={ids,ratings:[],rev,source,lang:dialect,face:0,more:pool.slice(ids.length).map(c=>c.id)};
go('lernkarten',place!=='lernkarten')
}
function flashOpen(id=null,n=flashLength()){
const list=selectedList(),start=id?list.findIndex(c=>c.id===id):wordAt;
const pool=start<0?[findWord(id)].filter(Boolean):list.slice(start).concat(list.slice(0,start));
if(!pool.length)return;
const source=wordsFilter==='saved'?'Merkliste':wordsFilter==='due'?'Fällige Karten':wordsFilter==='topic'?wordTopic(pool[0]):wordsFilter==='tour'?levels[grade(pool[0])]:'Wortschatz';
flashRun(pool.slice(0,n),!!mem.reverseCards,source,pool)
}
function flashResume(){
const f=flashSaved();
if(!f){flashOpen();return}
flash={...f,ratings:[...f.ratings],face:0,more:(f.more||[]).filter(id=>byCard.has(id))};
go('lernkarten',place!=='lernkarten')
}
function flashResumeBtn(){
const f=flashSaved();if(!f)return '';
return btn('fcResume',ico('play',14,true)+'Weiter mit Karte '+(f.ratings.length+1)+' von '+f.ids.length,'fcResume')
}
function flashKeep(){
const f=flash;
if(f.ratings.length)book().deckRun={...f,more:f.more,face:0,ratings:[...f.ratings]};
else if(book().deckRun?.ids.join()===f.ids.join())delete book().deckRun;
persist()
}
function flashStore(){
const f=flash,b=book(),d=historyFor(today(),true);
f.ratings.forEach((known,i)=>{
const id=f.ids[i];
if(!d.seen.includes(id))d.seen.push(id);
remember({id},known);
if(!known&&!b.misses.includes(id))b.misses.push(id);
if(known)b.misses=b.misses.filter(k=>k!==id)
});
d.kinds.flash=(d.kinds.flash||0)+f.ids.length;
logRound({kind:'Karteikarten',points:0});
delete b.deckRun;storeIt()
}
function flashJudge(known,animate=true){
const f=flash;
if(!f||place!=='lernkarten'||f.ratings.length>=f.ids.length||flashExit)return;
pause();
const done=()=>{
flashExit=null;
if(place!=='lernkarten'||f!==flash)return;
f.ratings.push(known);f.face=0;
if(f.ratings.length===f.ids.length){flashStore();cue('stage')}
else{flashKeep();cue(known?'correct':'tap')}
draw()
};
const card=$('.fcMotion');
if(animate&&card&&typeof card.animate==='function'&&!window.matchMedia('(prefers-reduced-motion: reduce)').matches){
const dir=known?1:-1,anim=card.animate([{transform:getComputedStyle(card).transform,opacity:1},{transform:'translateX('+dir*410+'px) rotate('+dir*17+'deg)',opacity:.1}],{duration:196,easing:'cubic-bezier(.3,.05,.65,.94)',fill:'forwards'});
flashExit=anim;anim.oncancel=anim.onfinish=()=>{if(flashExit===anim)done()}
}else done()
}
function flashFlip(){
if(!flash||flashExit)return;
flash.face=Number(!flash.face);const card=$('.fcScene');
if(!card)return;
card.classList.toggle('turned',!!flash.face);card.classList.remove('lifted');void card.offsetWidth;card.classList.add('lifted');
for(const face of card.querySelectorAll('[data-face]'))face.setAttribute('aria-hidden',String(Number(face.dataset.face)!==flash.face));
card.setAttribute('aria-label',card.querySelector('[data-face="'+flash.face+'"]').querySelector('strong').textContent+', umdrehen');cue('flip')
}
function flashSettings(){
const f=flash;
sheet('Karteikarten',`<div class="fcPrefs">
 <h3>Vorderseite</h3><div class="seg">${[longName(),'Hochdeutsch'].map((label,i)=>btn('fcDirection:'+i,label,!!i===f.rev?'active':'')).join('')}</div>
 <h3>Karten pro Runde</h3><div class="seg">${[5,10,20].map(n=>btn('fcSize:'+n,n,flashLength()===n?'active':'')).join('')}</div>
 <p>Eine neue Grösse gilt ab der nächsten Runde. Deine Auswahl bleibt erhalten.</p>
 ${btn('fcMix',ico('mix',18)+'Restliche Karten mischen','secondary')}
 <p>Tippe zum Umdrehen. Wische nach links zum Wiederholen oder nach rechts für «Gewusst». Mit der Tastatur gehen auch Leertaste und Pfeiltasten.</p>
 <p>Die Karten zählen am Ende als geübt. Deine Selbsteinschätzung verändert die Trefferquote und die Höhenmeter nicht.</p>
 ${primary('dismiss','Fertig')}</div>`)
}
function flashFinish(f){
const good=f.ratings.filter(Boolean).length,again=f.ids.filter((id,i)=>!f.ratings[i]),len=f.ids.length;
return `<section class="night nightPage flashRoom fcEnd">
 ${top('Karteikarten','',round('back','close','Schliessen'))}
 <div class="scroll fcFinish"><div class="fcDial" style="--portion:${good/len}turn"><div><b>${good}</b><span>von ${len} gewusst</span></div></div>
 <h1>${again.length?'Noch '+again.length+' '+(again.length===1?'Karte':'Karten'):'Alle gewusst!'}</h1>
 <p>${again.length?'Wiederhole die Karten, bei denen du noch unsicher bist.':'Prüfe dich jetzt mit denselben Wörtern in einem kurzen Quiz.'}</p>
 <div class="fcCheck">${f.ids.map((id,i)=>{const c=findWord(id);return `<div>${ico(f.ratings[i]?'check':'turn',19)}<span><b>${esc(c[dialect])}</b><small>${esc(c.de)}</small></span></div>`}).join('')}</div></div>
 <div class="fcFinishActions">${again.length?primary('fcRetry',again.length===1?'Eine Karte wiederholen':again.length+' Karten wiederholen'):primary('fcTest','Wissen testen')}
 ${again.length?btn('fcTest','Alle im Quiz testen','ghost'):f.more.length?btn('fcNext','Nächste '+Math.min(flashLength(),f.more.length)+' üben','ghost'):btn('fcAgain','Noch einmal mischen','ghost')}</div></section>`
}
function flashPage(){
const f=flash;
if(!f||f.lang!==dialect)return vocabulary();
const pos=f.ratings.length,len=f.ids.length;
if(pos>=len)return flashFinish(f);
const c=findWord(f.ids[pos]),saved=savedWord(c),known=f.ratings.filter(Boolean).length,hasSound=D.media[dialect+'-'+c.id+'.mp3'];
const end=back=>cardEnd(c,back!==f.rev,Number(back),Number(back)===f.face,back?wordExample(c):'');
return `<section class="night nightPage flashRoom">
 ${top('Karteikarten',round('fcPrefs','tune','Karten einstellen'),round('back','close','Schliessen'))}
 <div class="fcPlay">
 <div class="fcStats" aria-live="polite"><div>${ico('turn',17)} ${pos-known}</div><b>${pos+1} von ${len}</b><div>${known} ${ico('check',19)}</div></div>
 <div class="fcDots" aria-hidden="true">${f.ids.map((_,i)=>`<i class="${i===pos?'here':i>pos?'':f.ratings[i]?'yes':'retry'}"></i>`).join('')}</div>
 <div class="fcTable">
 ${len-pos>2?'<i class="fcUnder"></i>':''}${len-pos>1?'<i class="fcUnder"></i>':''}<div class="fcMotion">
 ${btn('fcFlip',twoEnds(end(false),end(true)),'fcScene '+(f.face?'turned':''),c[f.face!==Number(f.rev)?'de':dialect]+', umdrehen')}
 ${btn('pin:'+c.id,ico('bookmark',22,saved),'round fcSave',saved?'Aus Merkliste entfernen':'Zur Merkliste hinzufügen')}
 ${hasSound?btn('hearCard:'+c.id,ico('sound',22),'round fcAudio','Anhören') :''}
 <div class="fcStamp" aria-hidden="true"></div>
 </div></div>
 <div class="fcAux">${btn('fcUndo',ico('turn',19)+'Zurück','fcUndo','Letzte Karte zurückholen').replace('<button ',pos?'<button ':'<button disabled ')}
 ${btn('fcSwap',ico('fcArrows',19)+(f.rev?'Deutsch zuerst':locationName()+' zuerst'),'fcSwap','Vorderseite wechseln')}</div>
 <div class="fcRates">${btn('fcMark:0',ico('turn',20)+'Nochmal','fcBad')}${btn('fcMark:1',ico('check',22)+'Gewusst','fcGood')}</div>
 </div></section>`
}
svg.fcArrows='M3 8h18m-5-5 5 5-5 5M21 16H3l5 5M3 16l5-5';
function flashAction(a,arg,i){
if(a==='fcStart'){flashOpen(arg);return true}
if(a==='fcResume'){flashResume();return true}
if(place!=='lernkarten'||!flash||!a.startsWith('fc'))return false;
const f=flash;
if(flashExit)return true;
switch(a){
case 'fcFlip':flashFlip();break;
case 'fcMark':flashJudge(!!i);break;
case 'fcPrefs':flashSettings();break;
case 'fcDirection':case 'fcSwap':f.rev=mem.reverseCards=a==='fcSwap'?!f.rev:!!i;f.face=0;flashKeep();draw();if(a==='fcDirection')flashSettings();break;
case 'fcSize':if([5,10,20].includes(i)){mem.deckSize=i;persist();flashSettings()}break;
case 'fcMix':{const at=f.ratings.length;f.ids=f.ids.slice(0,at).concat(shuffle(f.ids.slice(at)));f.face=0;flashKeep();dismiss();draw();break}
case 'fcUndo':if(f.ratings.length&&f.ratings.length<f.ids.length){pause();f.ratings.pop();f.face=0;flashKeep();cue('tap');draw()}break;
case 'fcRetry':case 'fcAgain':{
const next=shuffle(f.ids.filter((_,j)=>a==='fcAgain'||!f.ratings[j]).map(findWord));
flashRun(next,f.rev,f.source,[...next,...f.more.map(findWord)]);break}
case 'fcNext':{const pool=f.more.map(findWord);flashRun(pool.slice(0,flashLength()),f.rev,f.source,pool);break}
case 'fcTest':launch('Karteikarten',f.ids.map((id,j)=>choice(findWord(id),!!(j%2)!==f.rev)));break;
}
return true
}
function bindFlash(){
const screen=$('#screen');
const reset=(drag)=>{
if(!drag)return;
drag.motion.style.removeProperty('transform');
drag.motion.classList.remove('dragging');
drag.stamp.removeAttribute('style');
drag.stamp.textContent=''
};
screen.addEventListener('pointerdown',e=>{
const card=e.target.closest('.fcScene');
if(!card||!e.isPrimary||e.button!==0||flashExit)return;
const motion=card.closest('.fcMotion');
flashDrag={card,motion,stamp:motion.querySelector('.fcStamp'),x:e.clientX,y:e.clientY,id:e.pointerId,ratio:motion.offsetWidth/motion.getBoundingClientRect().width};
card.setPointerCapture(e.pointerId)
});
screen.addEventListener('pointermove',e=>{
const drag=flashDrag;if(!drag||e.pointerId!==drag.id||flashExit)return;
const x=(e.clientX-drag.x)*drag.ratio,y=(e.clientY-drag.y)*drag.ratio,amount=Math.abs(x);
if(!drag.active&&(amount<7||amount<Math.abs(y)*1.15))return;
drag.active=true;
drag.motion.classList.add('dragging');
drag.motion.style.transform=`translate(${x}px,${clamp(y*.15,-30,30)}px) rotate(${clamp(x/20,-13,13)}deg)`;
drag.stamp.textContent=x<0?'Nochmal':'Gewusst';
drag.stamp.classList.toggle('isYes',x>0);
drag.stamp.style.opacity=String(clamp((amount-14)/50,0,1))
});
const finish=e=>{
const drag=flashDrag;if(!drag||e.pointerId!==drag.id)return;
flashDrag=null;
const dx=(e.clientX-drag.x)*drag.ratio;
if(e.type==='pointerup'&&drag.active){
document.addEventListener('click',ev=>{if(ev.target.closest('.fcScene')){ev.preventDefault();ev.stopPropagation()}},{capture:true,once:true,signal:AbortSignal.timeout(220)});
if(Math.abs(dx)>=62){flashJudge(dx>0);return}
}
reset(drag)
};
for(const type of ['pointerup','pointercancel','lostpointercapture'])screen.addEventListener(type,finish);
document.addEventListener('keydown',e=>{
if(place!=='lernkarten'||!flash||flash.ratings.length===flash.ids.length||flashExit||flashDrag||e.defaultPrevented||e.altKey||e.metaKey||e.ctrlKey||e.repeat||$('#choose').open||$('#overlay').childElementCount)return;
if(e.key===' '&&(!e.target.closest('button')||e.target.closest('.fcScene'))){e.preventDefault();flashFlip()}
if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();flashJudge(e.key==='ArrowRight')}
})
}
const hasNative=()=>typeof nativeCall==='function'&&typeof nativeDesktop==='undefined';
const tellNative=(action,details={})=>hasNative()?Promise.resolve(nativeCall(action,details)):Promise.reject(Error('web'));
let buzzAt=0;
function buzz(kind='tap',strength=1){
if(mem.still)return;
const now=Date.now();
if(['tap','select','step'].includes(kind)&&now-buzzAt<28)return;
buzzAt=now;
if(hasNative())tellNative('haptic',{kind,strength}).catch(()=>{});
else if(navigator.userActivation?.hasBeenActive!==false)try{navigator.vibrate?.({tap:6,select:4,correct:12,wrong:[22,40,22],combo:[8,30,14],step:5,success:[12,50,26],goal:[14,60,14,60,40],summit:[20,60,20,60,20,60,70]}[kind]||6)}catch{}
}
let nativePass={active:false,plan:null,until:null,trialEnds:null,renews:false,state:'none'};
function takePass(pass){
if(!hasNative()||typeof pass?.active!=='boolean')return pass;
const was=JSON.stringify(nativePass);
nativePass=Object.freeze({...pass});
if(was!==JSON.stringify(nativePass))window.dispatchEvent(new CustomEvent('premiumchange',{detail:nativePass}));
return nativePass
}
const nativeProducts=()=>tellNative('products');
const nativeBuy=plan=>tellNative('buy',{plan}).then(takePass);
const nativeRestore=()=>tellNative('restore').then(takePass);
const nativeEntitlement=()=>tellNative('entitlement').then(takePass);
const nativeManage=()=>tellNative('manage').then(takePass);
const onNativePremium=handler=>window.addEventListener('premiumchange',e=>handler(e.detail));
const legalPages={terms:'../nutzungsbedingungen.html',privacy:'../datenschutz.html'};
const legalLink=(kind,label)=>legalPages[kind]?`<a href="${legalPages[kind]}" target="_blank" rel="noopener noreferrer">${label}</a>`:'';
const nativeRemind=(on,hour=18,minute=0)=>tellNative('remind',{on:!!on,hour,minute,lang:walkLang()});
const nativeReminder=()=>tellNative('reminder');
const trialNoteAllowed=()=>nativeReminder().then(r=>r.granted,()=>false);
const openPhoneSettings=()=>tellNative('phoneSettings');
async function shareImage(name,source){
const blob=source instanceof Blob?source:typeof source==='string'?null:await new Promise(ok=>source.toBlob(ok,'image/png'));
const data=blob?await new Promise((ok,no)=>{const r=new FileReader();r.onload=()=>ok(r.result);r.onerror=()=>no(r.error);r.readAsDataURL(blob)}):source;
if(hasNative())return tellNative('shareImage',{name,data:data.slice(data.indexOf(',')+1)});
const link=document.createElement('a');link.download=name;link.href=data;link.click()
}
let nativeSent='',studiedSent='';
const studiedToday=()=>dialects.some(d=>mem[d]?.days?.[today()]>0);
function dayPhrase(){
const list=((typeof activePack==='function'&&activePack()?.cards)||[]).concat(D.Course[0].cards).filter(c=>c?.[dialect]&&c.de&&c[dialect].length<=38);
return list[today()%list.length]||null
}
function nativeProgress(){
if(!hasNative()||!mem.dialect)return;
const c=dayPhrase(),minutes=typeof studyMinutes==='function'?Math.floor(studyMinutes()):0;
const goal=typeof goalMinutes==='function'?goalMinutes():20;
const news={day:today(),streak:streak(),minutes,goal,phrase:c?.[dialect]||'',meaning:c?.de||'',dialect,peak,lang:walkLang()};
const text=JSON.stringify(news);
if(text!==nativeSent){nativeSent=text;tellNative('progress',news).catch(()=>{nativeSent=''})}
nativeStudied()
}
function nativeStudied(day=today()){
if(!hasNative()||!studiedToday()||studiedSent===String(day))return;
studiedSent=String(day);tellNative('studied',{day}).catch(()=>{studiedSent=''})
}
function startBridge(){
if(!hasNative())return;
if('previewPlan' in mem){delete mem.previewPlan;persist()}
let open=premiumOn();
onNativePremium(()=>{
if(open===premiumOn())return;
open=premiumOn();
if(!storeBusy)pmRefresh();
if($('#overlay>.storySheet'))levelsSheet(storyPage,storyStep);else if($('#overlay .itinerary'))lessonMap();else if($('#overlay .peakList'))choosePeak();
if(!recording()&&!document.activeElement?.matches('#screen :is(input,textarea)'))draw()
});
window.addEventListener('nativePremium',e=>takePass(e.detail));
nativeEntitlement().catch(()=>{});
window.addEventListener('coursesaved',nativeProgress);
document.addEventListener('visibilitychange',()=>{if(!document.hidden)nativeProgress()});
nativeProgress()
}
const paces=[10,15,20,30,45,60];
const studyPlaces=new Set(['spiel','einstieg','anwenden','lernkarten','studio','frei','nachsprechen','dialogue','schreiben','klausur','woerter']);
const clock={at:0,touch:0,lang:'',day:0,sec:0,today:0,mine:true,id:String(Math.random()).slice(2),ring:0,fresh:false,seen:''};
const claimKey=KEY+'-window';
function noteActivity(){
clock.touch=Date.now();
if(!clock.mine){clock.mine=true;try{localStorage.setItem(claimKey,clock.id)}catch{}}
}
function studySeconds(day=today()){
const waiting=clock.lang===dialect&&clock.day===day?clock.sec:0;
return Math.floor((book().time?.[day]||0)+waiting)
}
const studyMinutes=(day=today())=>Math.floor(studySeconds(day)/60);
const planMinutes=p=>p.goal>=5?Math.min(60,Math.round(p.goal)):({1:10,2:20,3:30,4:30})[p.goal]||10;
const goalMinutes=()=>getPlan().goal;
const goalOn=day=>day===today()?goalMinutes():book().aims?.[day]||goalMinutes();
const onlyRounds=day=>day<(book().timeFrom||0)&&!studySeconds(day)&&!!book().days[day];
function goalShare(day=today()){
const done=onlyRounds(day)?book().days[day]*600:studySeconds(day);
return clamp(done/(goalOn(day)*60),0,1)
}
const goalMet=(day=today())=>goalShare(day)>=1;
function setGoal(minutes){
const b=book();b.plan={...getPlan(),goal:planMinutes({goal:minutes}),unit:'min'};
(b.aims??={})[today()]=b.plan.goal;
if(goalMet())b.goalDay=today();
storeIt()
}
function adoptOldPlans(){
let changed=false;
for(const lang of dialects){
const b=mem[lang];if(!b)continue;
const past=Object.keys({...b.days,...b.time}).filter(d=>b.days?.[d]||b.time?.[d]),goal=b.plan?planMinutes(b.plan):10;
if(!b.time){b.time={};changed=true;if(past.length)b.timeFrom=today()}
if(b.plan&&b.plan.unit!=='min'){b.plan={...b.plan,goal,unit:'min'};changed=true}
for(const d of past)if(!b.aims?.[d]){(b.aims??={})[d]=goal;changed=true}
}
return changed
}
function saveMinutes(){
const whole=Math.floor(clock.sec);if(!whole)return;
const b=mem[clock.lang]??={};b.time??={};
b.time[clock.day]=(b.time[clock.day]||0)+whole;
const goal=b.plan?planMinutes(b.plan):10;b.aims??={};
if(clock.day===today())b.aims[clock.day]=goal;else b.aims[clock.day]??=goal;
clock.sec-=whole;persist()
}
function soundRunning(){
return recording()||!!audio&&!audio.paused&&!audio.ended||!!globalThis.speechSynthesis?.speaking||typeof nativeVoice!=='undefined'&&!!nativeVoice
}
function learningNow(now=Date.now()){
if(document.hidden||!clock.mine||!studyPlaces.has(place))return false;
return soundRunning()||now-clock.touch<(place==='woerter'?15000:45000)
}
function minuteTick(){
const now=Date.now(),step=now-clock.at,day=today();clock.at=now;
if(clock.sec&&(clock.day!==day||clock.lang!==dialect)){saveMinutes();clock.sec=0}
if(step>0&&step<=3000&&learningNow(now)){
clock.day=day;clock.lang=dialect;clock.sec+=step/1000;
if(clock.sec>=10)saveMinutes();
if(book().goalDay!==day&&goalMet())goalReached()
}else if(clock.sec&&!studyPlaces.has(place))saveMinutes();
if(place!=='fortschritt')clock.seen='';
if(clock.today&&clock.today!==day&&['start','woerter','fortschritt'].includes(place)&&!$('#overlay').childElementCount)draw();
clock.today=day;
syncRing()
}
function goalReached(){
book().goalDay=today();clock.fresh=true;
if(clock.sec>=1)saveMinutes();else persist();
if(typeof queueMoment==='function')queueMoment({type:'goal',minutes:goalMinutes()});
else{note('Tagesziel erreicht');if(!soundRunning())cue('save');buzz('goal')}
}
function takeGoal(){const fresh=clock.fresh;clock.fresh=false;return fresh}
const timeText=min=>min<60?min+' Min.':Math.floor(min/60)+' Std.'+(min%60&&min<6000?' '+min%60+' Min.':'');
const timeBig=min=>(min>=60?`<b>${num(Math.floor(min/60))}</b><i>Std.</i>`:'')+(min<60||min%60&&min<6000?`<b>${min%60}</b><i>Min.</i>`:'');
const minuteWord=n=>n===1?'1 Minute':n+' Minuten';
const later=run=>{if(typeof requestAnimationFrame==='function')requestAnimationFrame(()=>requestAnimationFrame(run))};
const longDay=d=>new Date(d*864e5).toLocaleDateString('de-CH',{weekday:'long',day:'numeric',month:'long',timeZone:'UTC'});
const dayTitle=d=>d===today()?'Heute':d===today()-1?'Gestern':longDay(d);
const ringArt=share=>`<svg class="tRing" viewBox="0 0 44 44" aria-hidden="true"><circle cx="22" cy="22" r="19"/><circle class="tArc" cx="22" cy="22" r="19" pathLength="1" style="--share:${share}"/></svg>`;
function goalFace(){
const n=studyMinutes();
return goalMet()?ico('check',18):n?String(n):'<svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M9 3v6l3.6 2.4"/></svg>'
}
const goalLabel=()=>'Tagesziel, '+studyMinutes()+' von '+goalMinutes()+' Minuten';
function miniGoals(){
later(syncRing);
return btn('daily',ringArt(clock.ring)+`<span class="goalFace">${goalFace()}</span>`,'round goalPill'+(goalMet()?' met':''),goalLabel())
}
function syncRing(){
const share=goalShare(),pills=all('.goalPill');
if(!pills.length)return;
clock.ring=share;
for(const pill of pills){
pill.querySelector('.tArc').style.setProperty('--share',share);
const face=pill.querySelector('.goalFace'),next=goalFace();
if(face.dataset.now!==next){face.dataset.now=next;face.innerHTML=next}
pill.classList.toggle('met',share>=1);pill.setAttribute('aria-label',goalLabel())
}
}
function roundMinutes(){
const b=book();let rounds=0,sec=0,days=0;
for(const [d,s] of Object.entries(b.time||{}))if(b.days[d]&&s>0){rounds+=b.days[d];sec+=s;days++}
return rounds>=5?{min:clamp(sec/rounds/60,1,20),share:Math.min(1,days/30),own:days>=14}:{min:3,share:0,own:false}
}
const courseWords=new Map();
function levelWords(i,lang=dialect){
const key=lang+i;if(!courseWords.has(key))courseWords.set(key,courseOf(lang).words.filter(c=>grade(c)===i).length);
return courseWords.get(key)
}
const slowStart=plan=>walkLang()!=='de'&&plan.start<2;
function courseMinutes(rounds,i,plan=getPlan(),pace=roundMinutes()){
const words=levelWords(i,plan.lang)/total(i,plan.lang),usual=slowStart(plan)?4.5+words*1.35:3+words*.7;
return rounds*(usual+(pace.min-usual)*pace.share)
}
function planForecast(goal=goalMinutes()){
const p=getPlan(),pace=roundMinutes();let left=0,sum=0,min=0;
for(let i=p.start;i<=p.target;i++){const open=total(i)-progress(i);sum+=total(i);left+=open;min+=courseMinutes(open,i,p,pace)}
const days=Math.ceil(min/goal);
return {left,total:sum,done:sum-left,own:pace.own,days,day:today()+days}
}
function roughDate(days){
if(days<14)return days<2?'Morgen':'In '+days+' Tagen';
if(days>=350&&days<=411)return 'In etwa einem Jahr';
if(days>1800)return 'In etwa '+Math.round(days/365)+' Jahren';
const d=new Date((today()+days)*864e5),n=d.getUTCDate();
return (n<11?'Anfang ':n<21?'Mitte ':'Ende ')+d.toLocaleDateString('de-CH',{month:'long',year:'numeric',timeZone:'UTC'})
}
const forecastBasis=f=>'Noch '+countRounds(f.left)+(f.own?' in deinem Tempo.':', Wiederholen eingerechnet.');
function freeNote(){
const p=getPlan(),at=levels.findIndex((_,i)=>i>=p.start&&i<=p.target&&typeof levelOpen==='function'&&!levelOpen(i));
return at<0?'':at===0||at===p.start?levels[at]+' gehört zu Premium.':'Bis '+levels[at-1]+' gratis, ab '+levels[at]+' mit Premium.'
}
const dialSpot=(min,r)=>{const a=(min*6-90)*Math.PI/180;return [+(160+r*Math.cos(a)).toFixed(1),+(160+r*Math.sin(a)).toFixed(1)]};
let dialDrag=null,dialTimer;
const dialState=goal=>studySeconds()>=goal*60?'Minuten<em>Ziel erreicht</em>':'von '+minuteWord(goal);
function goalDial(){
const n=studyMinutes(),goal=goalMinutes();
return `<div class="goalDial${n?'':' aiming alwaysAim'}${goalMet()?' met':''}" style="--turn:${goal*6}deg">
 <svg viewBox="0 0 320 320" aria-hidden="true"><defs><linearGradient id="dialGlow" x1="1" y1="0" x2="0" y2="1"><stop class="glowA"/><stop class="glowB" offset="1"/></linearGradient></defs>
 <g class="dialTrail">${Array.from({length:60},(_,i)=>{const [x,y]=dialSpot(i+1,109);return `<circle cx="${x}" cy="${y}" r="${(i+1)%5?1.7:2.7}" class="${i<goal?'on':''}" style="--n:${i}"/>`}).join('')}</g>
 <circle class="dialArc" cx="160" cy="160" r="109" pathLength="60" style="--min:0"/></svg>
 ${paces.map(m=>{const [x,y]=dialSpot(m,149);return btn('updatePace:'+m,String(m),'dialMark'+(m===goal?' on':''),minuteWord(m)+' am Tag').replace('<button ',`<button aria-pressed="${m===goal}" style="left:${x/3.2}%;top:${y/3.2}%" `)}).join('')}
 <span class="dialKnob" role="slider" tabindex="0" aria-label="Tagesziel" aria-valuemin="10" aria-valuemax="60" aria-valuenow="${goal}" aria-valuetext="${minuteWord(goal)} am Tag"></span>
 <div class="dialNow"><b>${n}</b><span>${dialState(goal)}</span></div>
 <div class="dialAim"><b>${goal}</b><span>Minuten am Tag</span></div></div>`
}
function goalAhead(goal=goalMinutes()){
const p=getPlan(),f=planForecast(goal),aim=levels[p.target]+' · '+D.Mountains[p.target].peak;
if(!f.left)return `<small>${aim}</small><strong>Geschafft</strong><p>Dein Plan ist fertig. Setz dir ein neues Ziel.</p>`;
return `<small>Schätzung für ${aim}</small><strong>${roughDate(f.days)}</strong><p>${forecastBasis(f)}</p>${freeNote()?`<p>${freeNote()}</p>`:''}`
}
function numbersRow(d){
const r=historyFor(d),n=book().days[d]||0,words=r.seen.length;
return `<div class="dayNumbers"><div><b>${n}</b><span>${n===1?'Runde':'Runden'}</span></div><div><b>${words}</b><span>${words===1?'Wort':'Wörter'}</span></div><div><b>${num(r.climb)}</b><span>Höhenmeter</span></div></div>`
}
function dailyMenu(){
const d=today(),active=book().days[d]||historyFor(d).seen.length;
sheet('Tagesziel',`<img class="sheetSky" alt="" src="${D.media[(mem.sky||'Dusk')+'.jpg']}"><div class="goalSheet">${goalDial()}
 ${active?numbersRow(d):''}
 <div class="goalAhead" role="status">${goalAhead()}</div>
 ${primary('current',active?'Weiterlernen':'Runde starten')}</div>`);
later(()=>$('.dialArc')?.style.setProperty('--min',Math.min(60,studySeconds()/60)))
}
function showDial(goal,turn=goal*6){
const dial=$('.goalDial');if(!dial)return;
dial.style.setProperty('--turn',turn+'deg');dial.classList.add('aiming');dial.classList.toggle('met',studySeconds()>=goal*60);
const knob=dial.querySelector('.dialKnob');
if(+knob.getAttribute('aria-valuenow')===goal)return;
knob.setAttribute('aria-valuenow',goal);knob.setAttribute('aria-valuetext',minuteWord(goal)+' am Tag');
dial.querySelectorAll('.dialTrail circle').forEach((dot,i)=>dot.classList.toggle('on',i<goal));
dial.querySelectorAll('.dialMark').forEach((mark,i)=>{mark.classList.toggle('on',paces[i]===goal);mark.setAttribute('aria-pressed',paces[i]===goal)});
dial.querySelector('.dialAim b').textContent=goal;
dial.querySelector('.dialNow span').innerHTML=dialState(goal);
const ahead=$('.goalAhead');if(ahead)ahead.innerHTML=goalAhead(goal);
cue('tap');buzz('select')
}
function pickGoal(goal){
if(!paces.includes(goal))return;
showDial(goal);
if(goal!==goalMinutes()){setGoal(goal);syncRing();redrawProgress()}
clearTimeout(dialTimer);dialTimer=setTimeout(()=>$('.goalDial:not(.alwaysAim)')?.classList.remove('aiming'),1300)
}
function dialMove(e){
const box=dialDrag.dial.getBoundingClientRect(),x=e.clientX-box.x-box.width/2,y=e.clientY-box.y-box.height/2;
let min=((Math.atan2(y,x)*180/Math.PI+450)%360)/6;
if(dialDrag.min>=45&&min<22)min=60;if(dialDrag.min<=20&&min>50)min=10;
min=clamp(min,10,60);
const goal=paces.reduce((best,p)=>Math.abs(p-min)<Math.abs(best-min)?p:best);
dialDrag.min=min;dialDrag.goal=goal;return {goal,min}
}
function redrawProgress(){
if(place!=='fortschritt')return;
const y=$('.metricScroll')?.scrollTop||0;draw();const box=$('.metricScroll');if(box)box.scrollTop=y
}
let timeSpan='week',timePick=-1,timeDrag=null;
const timeSpans=[['week','Woche'],['month','Monat'],['year','Jahr']];
function weekStart(){
const b=book(),t=today(),days=[...Object.keys(b.days),...Object.keys(b.time||{})].filter(d=>b.days[d]||b.time?.[d]).map(Number),first=days.length?Math.min(...days):t;
return Math.max(t-6,Math.min(t,first))
}
function timeSeries(span=timeSpan){
const t=today(),b=book();
if(span!=='year')return Array.from({length:span==='week'?7:30},(_,i)=>{
const n=span==='week'?7:30,d=span==='week'?weekStart()+i:t-n+1+i,min=studyMinutes(d);
return {day:d,soon:d>t,min,sec:studySeconds(d),days:Number(min>0||!!b.days[d]),met:d<=t&&goalMet(d),name:dayTitle(d),tick:span==='week'?dayName(d,'week'):(n-1-i)%7===0?new Date(d*864e5).getUTCDate()+'.':''}
});
const now=new Date(t*864e5),y=now.getUTCFullYear(),m=now.getUTCMonth();
return Array.from({length:12},(_,i)=>{
const from=Date.UTC(y,m-11+i,1)/864e5,to=Math.min(t+1,Date.UTC(y,m-10+i,1)/864e5),date=new Date(from*864e5);
let sec=0,days=0;for(let d=from;d<to;d++){const s=studySeconds(d);sec+=s;days+=Number(s>=60||!!b.days[d])}
return {min:Math.floor(sec/60),sec,days,met:sec>=goalMinutes()*60*(to-from),name:date.toLocaleDateString('de-CH',{month:'long',year:'numeric',timeZone:'UTC'}),tick:date.toLocaleDateString('de-CH',{month:'narrow',timeZone:'UTC'})}
})
}
const countLearnDays=n=>n===1?'1 Lerntag':n+' Lerntage';
function timeReading(list){
const at=list[timePick];
if(at)return {min:at.min,text:at.name,more:at.day===undefined?countLearnDays(at.days):onlyRounds(at.day)?countRounds(book().days[at.day])+', Zeit nicht gemessen':at.met?'Ziel erreicht':at.days?'Ziel '+goalOn(at.day)+' Min.':'Nicht gelernt',go:at.day===undefined?'':'metricDay:'+at.day};
const min=Math.floor(list.reduce((n,x)=>n+x.sec,0)/60),days=list.reduce((n,x)=>n+x.days,0);
return {min,text:{week:weekStart()>today()-6?'Deine erste Woche':'Letzte 7 Tage',month:'Letzte 30 Tage',year:'Letzte 12 Monate'}[timeSpan],more:days===1?'1 Lerntag':days?countLearnDays(days)+', im Schnitt '+Math.max(1,Math.round(min/days))+' Min.':'Noch keine Lernzeit',go:days?'sessions':''}
}
const timeHead=read=>`<div><h2 class="timeBig" aria-label="${timeText(read.min)}">${timeBig(read.min)}</h2><p>${read.text}</p><p>${read.more}</p></div>${read.go?btn(read.go,read.go==='sessions'?'Alle Runden':'Details','timeMore'):''}`;
const lastBar=list=>list.findLastIndex(x=>!x.soon);
function timeChart(){
const list=timeSeries(),goal=goalMinutes()*(timeSpan==='year'?30.4:1),top=Math.max(goal*1.18,...list.map(x=>x.min))*1.02,read=timeReading(list),last=lastBar(list),at=timePick<0?last:timePick,since=book().timeFrom;
return `<section class="timeChart span-${timeSpan}" aria-label="Lernzeit">
 <div class="timeRead">${timeHead(read)}</div>
 <div class="timePlot${timePick<0?'':' picked'}" role="slider" tabindex="0" aria-label="Lernzeit" aria-valuemin="0" aria-valuemax="${last}" aria-valuenow="${at}" aria-valuetext="${list[at].name}, ${timeText(list[at].min)}">
 <div class="timeBars">${list.map((x,i)=>`<i class="${x.soon?'soon':x.min?x.met?'met':'':'none'}${i===timePick?' pick':''}" style="--h:${(100*x.min/top).toFixed(1)}%;--n:${i}"><u></u></i>`).join('')}</div>
 <div class="timeGoal" style="bottom:${(100*goal/top).toFixed(1)}%"><span>Ziel</span><b>${timeSpan==='year'?Math.round(goal/60)+' Std.':goal+' Min.'}</b></div></div>
 <div class="timeTicks" aria-hidden="true">${list.map(x=>`<span${x.day===today()?' class="now"':''}>${x.tick}</span>`).join('')}</div>
 <div class="timeTabs" role="group" aria-label="Zeitraum">${timeSpans.map(([id,label])=>btn('timeSpan:'+id,label,id===timeSpan?'on':'').replace('<button ',`<button aria-pressed="${id===timeSpan}" `)).join('')}</div>
 ${since&&list.some(x=>(x.day??0)<since&&x.days)?`<p class="timeSince">Gemessen seit ${dayName(since)}</p>`:''}</section>`
}
function pickBar(i){
const plot=$('.timePlot');if(!plot||i===timePick)return;
const list=timeSeries(),x=list[i];timePick=x?i:-1;
plot.classList.toggle('picked',!!x);
plot.querySelectorAll('.timeBars>i').forEach((bar,j)=>bar.classList.toggle('pick',j===timePick));
const shown=x||list[lastBar(list)];plot.setAttribute('aria-valuenow',list.indexOf(shown));plot.setAttribute('aria-valuetext',shown.name+', '+timeText(shown.min));
$('.timeRead').innerHTML=timeHead(timeReading(list));buzz('select')
}
function barAt(e){
const box=$('.timeBars').getBoundingClientRect(),n=$('.timeBars').childElementCount;
return clamp(Math.floor((e.clientX-box.x)/box.width*n),0,lastBar(timeSeries()))
}
function weekRings(){
const b=book(),t=today(),d=viewDay??t,first=!Object.keys(b.days).length&&!studySeconds(t),from=weekStart();
return `<div id="history"><div class="dayRings${first?' first':''}">${Array.from({length:7},(_,i)=>from+i).map(n=>{
const soon=n>t,share=soon?0:goalShare(n),met=share>=1,name=n===t?'Heute':dayName(n,'week');
const inner=`<span>${name}</span><em class="${met?'met':share?'some':''}">${ringArt(share)}<b>${met?ico('check',19):new Date(n*864e5).getUTCDate()}</b></em>`;
return first||soon?`<div class="${soon?'soon':'today'}">${inner}</div>`:btn('onDay:'+n,inner,(n===t?'today ':'')+(n===d?'here':''),dayTitle(n)+', '+dayLine(n)).replace('<button ',`<button aria-pressed="${n===d}" `)
}).join('')}</div>${first?'':btn('metricDay:'+d,`<b>${dayTitle(d)}</b><span>${dayLine(d)}</span>`,'dayLine')}</div>`
}
function dayLine(d){
const min=studyMinutes(d),rounds=book().days[d]||0,goal=goalOn(d);
if(onlyRounds(d))return countRounds(rounds);
if(!min&&!rounds)return d===today()?'Ziel '+minuteWord(goal):'Nicht gelernt';
return min+' von '+minuteWord(goal)+(rounds?', '+countRounds(rounds):'')
}
function streakHero(){
const s=streak(),days=Object.keys(book().days).filter(d=>book().days[d]).length;
const hero=(label,n,icon='')=>`<h1 class="dayHero"><span>${icon}${label}</span><b class="dig${String(n).length}">${num(n)}</b></h1>`;
if(s)return hero(s===1?'Tag':'Tage in Folge',s,ico('fire',20,true));
if(days)return hero(days===1?'Lerntag bisher':'Lerntage bisher',days);
return hero('Tag',1)
}
function threeNumbers(){
const rows=Object.values(book().stats||{}),sum=k=>rows.reduce((n,r)=>n+(r[k]||0),0),words=Object.keys(book().recall).length;
return `<div class="triple">${btn('wordStats',`<b>${num(words)}</b><span>${words===1?'Wort':'Wörter'}</span>`)}${btn('skills:hits',`<b>${percent(sum('hits'),sum('attempts'))}</b><span>auf Anhieb richtig</span>`)}${btn('skills:spoken',`<b>${num(sum('spoken'))}</b><span>gesprochen</span>`)}</div>`
}
const mountainPhoto=i=>D.media[D.Mountains[i].name+'.jpg'];
function heightNow(){
if(typeof currentHeight==='function')return Math.round(currentHeight());
const base=peak?D.Mountains[peak-1].height:0;return Math.round(base+(own().height-base)*progress()/total())
}
function climbScene(){
const here=heightNow(),list=D.Mountains,next=list.findIndex(m=>m.height>here),i=next<0?5:next,goal=list[i],meters=n=>typeof fmtHeight==='function'?fmtHeight(n):num(n)+' m';
const from=i?list[i-1].height:0,at=next<0?1:(i+(here-from)/(goal.height-from))/6;
const text=next<0?'Alle sechs Gipfel erreicht':here?'noch '+meters(goal.height-here)+' bis '+goal.peak:'bis zum ersten Gipfel, '+goal.peak;
return btn('hoehe',`<img alt="" src="${mountainPhoto(i)}" style="object-position:${Math.round(goal.x*100)}% 50%"><b>${meters(here||goal.height)}</b><span>${text}</span>
 <i style="--share:${at.toFixed(4)}"></i><ol aria-hidden="true">${list.map((m,k)=>`<li class="${here>=m.height?'on':k===next?'next':''}">${num(m.height)}</li>`).join('')}</ol>`,'climbScene','Höhe, '+meters(here)+', '+text)
}
const isEarned=a=>(a.now??a[2])>=(a.max??a[3]);
function progressTiles(){
const list=earnedList(),got=list.filter(isEarned).length,passed=D.Assessment?levels.filter(certSaved):[],best=passed.length?levels.indexOf(passed.at(-1)):4;
const tile=(action,photo,title,n,label)=>btn(action,`<img alt="" src="${photo}">${n?`<b>${n}</b>`:''}<span>${title}</span>`,'photoTile',label);
return `<div class="progressTiles">${D.Assessment?tile('pruefung',mountainPhoto(best===Math.max(0,D.Mountains.findIndex(m=>m.height>heightNow()))?4:best),'Zertifikate',passed.length,'Zertifikate, '+passed.length+' bestanden'):''}
 ${tile('medals',D.media['North.jpg'],'Erfolge',got,'Erfolge, '+got+' von '+list.length)}</div>`
}
function planPanel(){
const p=getPlan(),f=planForecast(),note=freeNote();
return btn('planInfo',`<small>${f.left?'Schätzung für ':''}${levels[p.target]} · ${D.Mountains[p.target].peak}</small><strong>${f.left?roughDate(f.days):'Geschafft'}</strong><span>${f.left?'Mit '+minuteWord(goalMinutes())+' am Tag':'Setz dir ein neues Ziel.'}${note?'<br>'+note:''}</span>`,'planPanel')
}
function overview(){
const b=book(),open=place==='tag',photo=mem.sky||'Dusk',begun=Object.keys(b.days).length>0||studySeconds()>0,entering=clock.seen!==place;
clock.seen=place;
return `<section class="night metricPage timePage theme${photo}${entering?' entering':''}" aria-label="${open?'Lernserie':'Fortschritt'}">
 ${backdrop(photo,'golden')}
 <div class="topline">${open?round('back','back','Zurück'):dialectBtn()}<div class="lineup">${statusPills()}</div></div>
 <div class="scroll metricScroll">
 ${streakHero()}
 ${weekRings()}
 ${streak()?'':`<div class="freshStart"><p>${begun?'Mit der nächsten Runde beginnt eine neue Serie.':'Eine Runde dauert etwa drei Minuten.'}</p>${primary('current',begun?'Weiterlernen':'Erste Runde starten')}</div>`}
 ${begun?timeChart()+threeNumbers():''}
 ${climbScene()}
 ${progressTiles()}
 ${planPanel()}
 ${premiumStrip()}
 </div>${photo==='Dusk'?backdrop(photo,'golden summitFront'):''}${nav('fortschritt')}</section>`
}
const skillNames={quiz:'Wortschatz',listen:'Hören',reply:'Dialoge',order:'Satzbau',scene:'Lesen',spoken:'Sprechen',flash:'Karteikarten',writing:'Schreiben',type:'Schreiben',pairs:'Paare',gap:'Lücken'};
function skillRows(rows){
const sum=new Map();
const add=(k,n)=>{if(!n)return;const name=skillNames[k]||'Weitere Aufgaben';sum.set(name,{name,n:(sum.get(name)?.n||0)+n})};
for(const r of rows){for(const [k,n] of Object.entries(r.kinds||{}))add(k,n);add('spoken',r.spoken)}
const list=[...sum.values()].sort((a,b)=>b.n-a.n),max=list[0]?.n||1;
return list.map((x,i)=>`<li style="--share:${(x.n/max).toFixed(3)};--n:${i}"><span>${x.name}</span><b>${num(x.n)}</b><i></i></li>`).join('')
}
function sessionRows(list){
const group=[];
for(const s of list){const old=group.find(g=>g.kind===s.kind);if(old){old.n++;old.points+=s.points}else group.push({kind:s.kind,n:1,points:s.points})}
return group.map(g=>`<li><span>${esc(g.kind)}${g.n>1?` <em>${g.n}×</em>`:''}</span><b>${g.points&&!g.kind.startsWith('Selbsttest ')?'+'+num(g.points):''}</b></li>`).join('')
}
function metrics(day=viewDay??today()){
const d=day,b=book(),r=historyFor(d),t=today(),min=studyMinutes(d),rounds=b.days[d]||0,own=(b.sessions||[]).filter(s=>s.date===d),skills=skillRows([r]);
viewDay=d;
sheet(dayTitle(d),`<div class="daySheet">
 <div class="daySwitch">${btn('metricDay:'+(d-1),ico('back',20),'round','Vorheriger Tag')}<div class="dayBig">${ringArt(goalShare(d))}<div>${onlyRounds(d)?`<b>${rounds}</b><span>${rounds===1?'Runde':'Runden'}</span>`:`<b>${min}</b><span>von ${minuteWord(goalOn(d))}</span>`}</div></div>${btn('metricDay:'+Math.min(t,d+1),ico('next',20),'round','Nächster Tag').replace('<button ',d===t?'<button disabled ':'<button ')}</div>
 ${rounds||r.attempts||r.seen.length?numbersRow(d):`<p class="dayQuiet">${d===t?'Heute ist noch alles offen.':'An diesem Tag hast du nicht gelernt.'}</p>`}
 ${r.attempts?`<p class="dayHits">${r.hits} von ${r.attempts} Aufgaben auf Anhieb richtig</p>`:''}
 ${skills?`<h3>Aufgaben</h3><ul class="skillRows">${skills}</ul>`:''}
 ${own.length?`<h3>Runden</h3><ul class="roundRows">${sessionRows(own)}</ul>`:''}
 ${d===t&&!rounds?primary('current','Runde starten'):(b.sessions||[]).length?btn('sessions','Alle Runden','secondary'):''}</div>`)
}
function sessionsSheet(){
const b=book(),rounds=Object.values(b.days).reduce((x,y)=>x+y,0),climb=Object.values(b.stats||{}).reduce((n,r)=>n+(r.climb||0),0),dates=[...new Set((b.sessions||[]).map(s=>s.date))].slice(0,21);
sheet('Alle Runden',`<div class="daySheet"><div class="dayNumbers"><div><b>${num(rounds)}</b><span>${rounds===1?'Runde':'Runden'}</span></div><div><b>${num(climb)}</b><span>Höhenmeter</span></div><div><b>${num(b.points||0)}</b><span>Punkte</span></div></div>
 <div class="logBook">${dates.map(d=>{
const list=b.sessions.filter(x=>x.date===d),n=Math.max(b.days[d]||0,list.length),min=studyMinutes(d);
return btn('metricDay:'+d,`${ringArt(goalShare(d))}<span><b>${dayTitle(d)}</b><small>${[...new Set(list.map(x=>x.kind))].slice(0,3).map(esc).join(', ')}</small></span><em>${min?timeText(min):countRounds(n)}</em>`)
}).join('')}</div></div>`)
}
function weekColumns(value,text){
const t=today(),list=Array.from({length:8},(_,i)=>{
const rows=Array.from({length:7},(_,j)=>historyFor(t-7*(8-i)+1+j));return {v:value(rows),ago:7-i}
}),max=Math.max(1,...list.map(x=>x.v||0));
return `<div class="weekColumns" role="img" aria-label="Letzte acht Wochen: ${list.map(x=>x.v===null?'keine Aufgaben':text(x.v)).join(', ')}">${list.map((x,i)=>`<div class="${i===7?'now':''}"><b>${x.v===null?'':text(x.v)}</b><i style="--h:${((x.v||0)/max*100).toFixed(1)}%;--n:${i}"></i></div>`).join('')}</div><div class="weekEnds" aria-hidden="true"><span>Vor 7 Wochen</span><span>Diese Woche</span></div>`
}
function skillSheet(kind){
const rows=Object.values(book().stats||{}),sum=(k,list=rows)=>list.reduce((n,r)=>n+(r[k]||0),0),spoken=kind==='spoken',tasks=sum('attempts'),hits=sum('hits');
if(spoken)sheet('Gesprochen',`<div class="daySheet"><div class="sheetHero"><b>${num(sum('spoken'))}</b><span>${sum('spoken')===1?'Antwort laut gesagt':'Antworten laut gesagt'}</span></div>
 ${sum('spoken')?weekColumns(list=>sum('spoken',list),String):''}<p class="under">Aufnahmen werden beim Verlassen der Übung gelöscht.</p>${primary('frei','Frei sprechen')}</div>`);
else sheet('Auf Anhieb richtig',`<div class="daySheet"><div class="sheetHero"><b>${percent(hits,tasks)}</b><span>${tasks?num(hits)+' von '+num(tasks)+' Aufgaben':'Noch keine Aufgaben'}</span></div>
 ${tasks?weekColumns(list=>{const n=sum('attempts',list);return n?Math.round(100*sum('hits',list)/n):null},n=>n+' %'):''}
 ${rows.length?`<h3>Aufgaben</h3><ul class="skillRows">${skillRows(rows)}</ul>`:''}<p class="under">Es zählt dein erster Versuch, Sprechen zählt nicht mit.</p>${reviewCards().length?primary('review',countWords(Math.min(8,reviewCards().length))+' wiederholen'):primary('current','Weiterlernen')}</div>`)
}
function wordStats(){
const b=book(),known=bank.filter(c=>b.recall[c.id]),due=reviewCards().length,n=known.length;
const firm=[0,0,0];for(const c of known){const s=b.recall[c.id].stage||0;firm[s>2?2:s?1:0]++}
sheet('Dein Wortschatz',`<div class="daySheet"><div class="sheetHero"><b>${num(n)}</b><span>von ${num(bank.length)} Ausdrücken auf ${longName()}</span></div>
 ${n?`<div class="firmBar" aria-hidden="true">${firm.map((k,i)=>k?`<i class="firm${i}" style="flex:${k}"></i>`:'').join('')}</div>
 <ul class="firmKey">${['Frisch','Wird fester','Sitzt'].map((t,i)=>`<li><i class="firm${i}"></i><b>${num(firm[i])}</b><span>${t}</span></li>`).join('')}</ul>`:''}
 <div class="levelRows">${levels.map((l,i)=>{const [seen,count]=countLearned(i);return btn('seeShelf:'+i,`<b>${l}</b><i style="--share:${(seen/count).toFixed(4)};--n:${i}"></i><span>${seen} von ${count}</span>`,'',l+', '+seen+' von '+count+' Wörtern')}).join('')}</div>
 <div class="wordDoors">${btn('faves',`<b>${num(b.saved.length)}</b><span>Gemerkt</span>`)}${btn('review',`<b>${num(due)}</b><span>Fällig</span>`)}</div>
 ${due?primary('review',countWords(Math.min(8,due))+' wiederholen'):primary('woerter','Karteikarten öffnen')}</div>`)
}
function planSheet(){
const p=getPlan(),f=planForecast(),t=today();let sec=0,days=0;
for(let d=t-28;d<t;d++){const s=studySeconds(d);sec+=s;days+=Number(s>0)}
const usual=sec/28/60,real=days>=7&&usual>=1&&f.left?planForecast(usual):null;
sheet('Dein Plan',`<div class="daySheet"><div class="sheetHero planHero2"><b>${f.left?roughDate(f.days):'Geschafft'}</b><span>${f.left?'Schätzung für '+levels[p.target]+' · '+D.Mountains[p.target].peak:destinations[p.target][0]}</span></div>
 <i class="planBar" style="--share:${f.done/f.total}"></i>
 <ul class="planFacts"><li><span>Erledigt</span><b>${num(f.done)} von ${num(f.total)} Runden</b></li>
 ${f.left?`<li><span>Mit ${minuteWord(goalMinutes())} am Tag</span><b>${roughDate(f.days)}</b></li>`:''}
 ${real?`<li><span>Wie zuletzt mit ${minuteWord(Math.round(usual))} am Tag</span><b>${roughDate(real.days)}</b></li>`:''}</ul>
 ${f.left?`<p class="under">${f.own?'Gerechnet mit deinem eigenen Tempo.':'Gerechnet ab '+levels[p.start]+', jeden Tag und mit Wiederholen.'}</p>`:''}
 ${freeNote()?`<p class="under">${freeNote()}</p>`:''}
 ${primary('daily','Tagesziel ändern')}${btn('replan','Anderes Ziel wählen','ghost')}</div>`)
}
function minuteAction(a,arg,i){
switch(a){
case 'daily':case 'paceEdit':dailyMenu();break;
case 'updatePace':if($('.goalDial'))pickGoal(i);else{setGoal(i);dailyMenu()}break;
case 'metrics':metrics();break;
case 'metricDay':if(i<=today()){metrics(i);cue('tap');buzz('select')}break;
case 'timeSpan':{
if(!timeSpans.some(x=>x[0]===arg))break;
timeSpan=arg;timePick=-1;const box=$('.timeChart');if(box)box.outerHTML=timeChart();cue('tap');buzz('select');break}
case 'sessions':sessionsSheet();break;
case 'skills':skillSheet(arg);break;
case 'planInfo':planSheet();break;
case 'hoehe':if(Object.hasOwn(panels,'hoehe'))return false;go('start');break;
default:return false
}
return true
}
function bindMinuteTouch(){
document.addEventListener('scroll',e=>{const front=e.target.matches?.('.metricScroll')&&$('.summitFront');if(front)front.style.opacity=clamp(1-e.target.scrollTop/40,0,1)},{capture:true,passive:true});
document.addEventListener('pointerdown',e=>{
const dial=e.target.closest?.('.goalDial'),plot=e.target.closest?.('.timePlot');
if(!e.isPrimary||e.button)return;
if(dial)dialDrag={dial,id:e.pointerId,x:e.clientX,y:e.clientY,min:goalMinutes(),goal:goalMinutes(),mark:!!e.target.closest('.dialMark'),centre:!!e.target.closest('.dialNow,.dialAim')};
if(plot){const i=barAt(e);timeDrag={plot,id:e.pointerId,x:e.clientX,off:i===timePick};plot.setPointerCapture(e.pointerId);if(i!==timePick)pickBar(i)}
});
document.addEventListener('pointermove',e=>{
if(timeDrag?.id===e.pointerId){if(Math.abs(e.clientX-timeDrag.x)>6)timeDrag.off=false;pickBar(barAt(e))}
const drag=dialDrag;if(!drag||drag.id!==e.pointerId)return;
if(!drag.on){
if(Math.hypot(e.clientX-drag.x,e.clientY-drag.y)<6)return;
drag.on=true;drag.dial.setPointerCapture(e.pointerId);drag.dial.classList.add('dialTurns');clearTimeout(dialTimer)
}
const {goal,min}=dialMove(e);showDial(goal,min*6)
});
const end=e=>{
if(timeDrag?.id===e.pointerId){const off=timeDrag.off;timeDrag=null;if(off&&e.type==='pointerup')pickBar(-1)}
const drag=dialDrag;if(!drag||drag.id!==e.pointerId)return;dialDrag=null;
drag.dial.classList.remove('dialTurns');
if(drag.on)pickGoal(drag.goal);
else if(e.type==='pointerup'&&!drag.mark&&!drag.centre){dialDrag=drag;const {goal}=dialMove(e);dialDrag=null;pickGoal(goal)}
};
document.addEventListener('pointerup',end);document.addEventListener('pointercancel',end);
document.addEventListener('keydown',e=>{
const step={ArrowRight:1,ArrowUp:1,PageUp:1,ArrowLeft:-1,ArrowDown:-1,PageDown:-1}[e.key],end=e.key==='Home'?0:e.key==='End'?99:-1;
if(!step&&end<0)return;
if(e.target.matches?.('.dialKnob')){e.preventDefault();pickGoal(paces[clamp(end<0?paces.indexOf(+e.target.getAttribute('aria-valuenow'))+step:end,0,paces.length-1)])}
else if(e.target.matches?.('.timePlot')){e.preventDefault();const last=lastBar(timeSeries());pickBar(clamp(end<0?(timePick<0?last:timePick)+(timePick<0&&step>0?0:step):end,0,last))}
})
}
function startMinutes(){
if(adoptOldPlans())persist();
if(goalMet())book().goalDay??=today();
clock.at=clock.touch=Date.now();clock.today=today();
for(const kind of ['pointerdown','pointermove','keydown','input','wheel','touchmove','scroll'])document.addEventListener(kind,noteActivity,{capture:true,passive:true});
document.addEventListener('visibilitychange',()=>{if(document.hidden)saveMinutes();else{clock.at=Date.now();noteActivity()}});
for(const kind of ['pagehide','beforeunload','nativePause'])window.addEventListener(kind,saveMinutes);
window.addEventListener('storage',e=>{
if(e.key===claimKey&&e.newValue!==clock.id){saveMinutes();clock.mine=false}
if(e.key===KEY&&e.newValue){
let next;try{next=JSON.parse(e.newValue)}catch{return}
for(const k of Object.keys(mem))delete mem[k];
Object.assign(mem,next)
}
});
bindMinuteTouch();noteActivity();
setInterval(minuteTick,1000)
}
const baseHeight=i=>i>0?D.Mountains[Math.min(i,6)-1].height:0;
const fmtHeight=m=>num(Math.round(m))+' m';
const climbOpen=i=>typeof levelOpen!=='function'||levelOpen(i);
function campLevel(){
let i=clamp(book().plan?.start|0,0,5);
for(let j=5;j>i;j--)if(progress(j)>=3)i=j;
while(i<5&&trophy(i))i++;
return i
}
const currentHeight=()=>heightAt(progress(campLevel()),campLevel());
function openCamp(){
const camp=campLevel();
if(climbOpen(camp))return camp;
const open=levels.map((_,i)=>i).filter(climbOpen);
return open.find(i=>!trophy(i))??open.at(-1)??0
}
const calmMotion=()=>!!globalThis.matchMedia?.('(prefers-reduced-motion:reduce)').matches;
const ascTop=4478,ascScale=.86,ascSky=590,ascFoot=520;
const ascY=m=>ascSky+(ascTop-m)*ascScale,ascTall=Math.round(ascY(0)+ascFoot);
const ascViews=[
{h:1010,x:146,foot:[222,400],sky:[1010,1130]},
{h:960,x:168,foot:[1010,1190],sky:[2050,2080]},
{h:990,x:172,foot:[1850,2110],sky:[2770,2795]},
{h:930,x:140,foot:[2560,2800],sky:[3470,3476]},
{h:1010,x:166,foot:[3320,3490],sky:[4460,4480]},
{h:720,x:150,foot:[4196,4330],sky:[4590,4740]}
];
let ascWayKey='',ascWayNow=[];
function ascWay(){
const key=cat.map(c=>c.length).join();
if(key===ascWayKey)return ascWayNow;
const out=[[0,206]],odd=(n,k)=>{const v=Math.sin(n*12.9898+k*78.233)*43758.5453;return v-Math.floor(v)};
D.Mountains.forEach((p,i)=>{
const low=baseHeight(i),span=p.height-low,top=ascViews[i].x,legs=2*clamp(Math.round(cat[i].length*3/58),2,Math.floor(span/80));
const share=Array.from({length:legs},(_,n)=>(n<2?1.28:1)*(.92+.16*odd(n,i))),sum=share.reduce((a,b)=>a+b);
let t=0;
for(let n=0;n<legs-1;n++){
t+=share[n]/sum;
const tight=clamp((t-(i===5?.1:.72))/(i===5?.95:.3),0,1)*(i===5?.62:.4),x=n%2?234-24*odd(n,i+7):86+16*odd(n,i+7);
out.push([low+span*t,Math.round(x+(top-x)*tight)])
}
out.push([p.height,top])
});
ascWayKey=key;return ascWayNow=out
}
function ascX(m){
const way=ascWay(),n=Math.max(1,way.findIndex(([h])=>h>=m)),[a,x]=way[n-1],[b,z]=way[n],t=clamp((m-a)/(b-a),0,1);
return x+(z-x)*t*t*(3-2*t)
}
const ascWayPath=()=>ascWay().map(([m,x],n)=>{
const y=ascY(m);if(!n)return `M${x} ${y}`;
const [pm,px]=ascWay()[n-1],third=(ascY(pm)-y)/3;
return `C${px} ${(ascY(pm)-third).toFixed(1)} ${x} ${(y+third).toFixed(1)} ${x} ${y.toFixed(1)}`
}).join('');
function ascTrace(from,to){
let d='';for(let m=from;;m=Math.min(to,m+9)){d+=(d?'L':'M')+ascX(m).toFixed(1)+' '+ascY(m).toFixed(1);if(m>=to)return d}
}
const ascPlaces=()=>[dialect==='be'?[540,'Bern']:[408,'Zürich'],[1560,'Davos'],[2126,'Juf'],[3089,'Gornergrat'],[3454,'Jungfraujoch'],[4003,'Solvayhütte']];
const ascStars=()=>{
let r=7,out='';const next=()=>(r=(r*16807)%2147483647)/2147483647;
for(let n=0;n<120;n++){const x=next()*402,y=next()**1.35*(ascSky-40),s=next();out+=`<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${(.45+s*s*1.15).toFixed(2)}" opacity="${(.35+s*.6).toFixed(2)}"/>`}
return `<svg class="ascStars" aria-hidden="true" viewBox="0 0 402 ${ascSky}" width="402" height="${ascSky}" fill="currentColor">${out}</svg>`
};
function ascTown(){
const be=dialect==='be',h=1080,w=h*4/3,low=ascY(0)+70-h*(be?.56:.6),left=be?-.40*w:-.17*w;
return `<img class="ascPhoto ascTown" alt="" draggable="false" decoding="async" src="${D.media[cityPhoto()+'.jpg']}" style="width:${w}px;height:${h}px;left:${left.toFixed(0)}px;top:${low.toFixed(0)}px;--a:${(ascY(430)-low).toFixed(0)}px;--b:${(ascY(300)-low).toFixed(0)}px;--c:${h-150}px;--d:${h}px">`
}
function ascPhoto(v,i){
const p=D.Mountains[i],w=v.h*p.ratio,summit=p.y*v.h,at=m=>(summit-(m-p.height)*ascScale).toFixed(0)+'px';
return `<img class="ascPhoto" alt="" draggable="false" decoding="async" src="${shots[i]}" style="width:${w.toFixed(0)}px;height:${v.h}px;left:${(v.x-p.x*w).toFixed(0)}px;top:${(ascY(p.height)-summit).toFixed(0)}px;--a:${at(v.sky[1])};--b:${at(v.sky[0])};--c:${at(v.foot[1])};--d:${at(v.foot[0])}">`
}
function ascSign(p,i){
const here=currentHeight(),camp=campLevel(),done=trophy(i),left=i===camp&&!done?'noch '+fmtHeight(p.height-here):'';
const label=`${p.code}, ${p.peak}, ${fmtHeight(p.height)}${done?', geschafft':left?', '+left:''}`;
return btn('levelInfo:'+i,`${levelMark(i)}<span><strong>${p.peak}</strong><small>${fmtHeight(p.height)}</small></span>`,'ascSign',label).replace('<button ',`<button style="left:${ascViews[i].x+(done?32:16)}px;top:${ascY(p.height).toFixed(0)}px" `)
}
const ascBorder=()=>Math.max(0,levels.findIndex((_,n)=>!climbOpen(n)));
const ascFog=()=>ascBorder()?`<canvas class="ascFog" aria-hidden="true" width="261" height="150" style="top:${(ascY(baseHeight(ascBorder()))-262).toFixed(0)}px"></canvas>`:'';
function paintFog(){
const c=$('.ascFog'),g=c?.getContext('2d');if(!g)return;
const w=c.width,h=c.height,img=g.createImageData(w,h),seed=Array.from({length:4096},(_,n)=>{const v=Math.sin(n*127.1+31.7)*43758.5453;return v-Math.floor(v)});
const cell=(x,y)=>seed[(x*57+y*131)&4095],soft=t=>t*t*(3-2*t);
const noise=(x,y)=>{const a=Math.floor(x),b=Math.floor(y),u=soft(x-a),v=soft(y-b);return (cell(a,b)*(1-u)+cell(a+1,b)*u)*(1-v)+(cell(a,b+1)*(1-u)+cell(a+1,b+1)*u)*v};
for(let y=0;y<h;y++)for(let x=0;x<w;x++){
let n=0,size=.022,part=.5;for(let k=0;k<5;k++){n+=noise(x*size+k*9,y*size*1.9+k*5)*part;size*=2.05;part*=.5}
const t=y/h,edge=clamp(Math.min(x,w-x)/26,0,1),top=soft(clamp((t-.1)/.42,0,1)),foot=1-soft(clamp((t-.62)/.36,0,1));
const a=clamp((n-.72+top*.62)*3.1,0,1)*foot*edge,light=clamp(.8+(n-.45)*.62+(.5-t)*.16,.72,1),at=(y*w+x)*4;
img.data[at]=225*light+30*light*light;img.data[at+1]=234*light+21*light*light;img.data[at+2]=247*light+8*light*light;img.data[at+3]=a*244
}
g.putImageData(img,0,0)
}
function ascGate(){
const i=ascBorder();if(!i)return '';
const m=ascWay().find(([h])=>h>baseHeight(i))[0]-6,x=Math.max(...[-32,-22,-11,0,11,22,32].map(d=>ascX(m+d)))+16;
return btn('premium',`<span><strong>Premium</strong><small>weiter bis ${fmtHeight(ascTop)}</small></span>`,'ascSign ascGate','Ab '+fmtHeight(baseHeight(i))+' geht es mit Premium weiter bis '+fmtHeight(ascTop)).replace('<button ',`<button style="left:${x.toFixed(0)}px;top:${ascY(m).toFixed(0)}px" `)
}
const ascReel=k=>`<span class="ascReel" data-reel="${k}"><i>${[0,1,2,3,4,5,6,7,8,9,0].join('<br>')}</i></span>`;
function ascentPage(){
const here=currentHeight(),y=ascY(here).toFixed(1),x=ascX(here).toFixed(1);
const lit=levels.map((_,i)=>[baseHeight(i),heightAt(progress(i),i)]).filter(([a,b])=>b>a).map(([a,b])=>ascTrace(a,b)).join('');
const marks=Array.from({length:45},(_,n)=>n*100).map(m=>`<span style="top:${ascY(m).toFixed(1)}px">${num(m)}</span>`).join('');
const camp=campLevel(),base=openCamp(),fresh=!progress(base),top=trophy(camp);
return `<section class="night ascent">
 <div class="ascView scroll" tabindex="0" aria-label="Höhenansicht von 0 bis 4’478 m">
 <div class="ascWorld" style="height:${ascTall}px">
 ${ascStars()}${ascTown()}${ascViews.map(ascPhoto).join('')}${ascFog()}<div class="ascAir"></div>
 <div class="ascScale" aria-hidden="true" style="top:${ascY(ascTop).toFixed(1)}px;height:${(ascTop*ascScale).toFixed(1)}px"></div>
 <div class="ascMarks" aria-hidden="true">${marks}</div>
 <svg class="ascTrail" aria-hidden="true" width="402" height="${ascTall}" viewBox="0 0 402 ${ascTall}" fill="none" stroke-linecap="round">
 <path d="${ascWayPath()}" class="ascGround"/><path d="${ascWayPath()}" class="ascDots"/></svg>
 <div class="ascLit" aria-hidden="true"><div><svg width="402" height="${ascTall}" viewBox="0 0 402 ${ascTall}" fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="${lit||'M0 0'}" class="ascGlow"/><path d="${lit||'M0 0'}" class="ascLine"/></svg></div></div>
 <svg class="ascFlags" aria-hidden="true" width="402" height="${ascTall}" viewBox="0 0 402 ${ascTall}">${D.Mountains.map((p,i)=>`<g transform="translate(${ascViews[i].x} ${ascY(p.height).toFixed(1)})">${trophy(i)?`<g transform="scale(.92)">${swissSummit}</g>`:'<circle r="6" class="ascTopMark"/>'}</g>`).join('')}</svg>
 ${ascPlaces().map(([m,name])=>`<span class="ascPlace" style="top:${ascY(m).toFixed(0)}px"><b>${name}</b> ${fmtHeight(m)}</span>`).join('')}
 ${D.Mountains.map(ascSign).join('')}${ascGate()}
 ${btn('campMap',`<span class="wayfarer">${trailWalker()}</span>${top?'':`<b>${stageIndex(camp)<cat[camp].length?'Etappe '+(stageIndex(camp)+1):'Gipfeltest'}</b>`}`,'ascHiker','Dein Standort, '+fmtHeight(here)).replace('class="ascHiker"',`class="ascHiker" style="transform:translate3d(${x}px,${y}px,0)"`)}
 </div></div>
 <div class="ascShade"></div>
 <div class="ascHead"><div class="topline">${round('back','back','Zurück')}<div class="lineup">${statusPills()}</div></div>
 <div class="ascMeter"><div class="ascNumber" aria-hidden="true"><span class="ascDigits">${ascReel(1000)}<u>’</u>${ascReel(100)}${ascReel(10)}${ascReel(1)}<em>m</em></span></div>
 <p class="ascNow"><b></b><span></span></p></div></div>
 <i class="ascNeedle" aria-hidden="true"></i>
 <div class="ascDock">${top||trophy(base)||!climbOpen(base)?primary('training','Frei üben'):primary('climbOn',fresh?'Wanderung starten':'Weiterlernen')}${btn('ascHome',ico('target',19)+'Dein Standort','pill')}</div>
 </section>`
}
let ascAt=null,ascFlight=0;
function bindAscent(){
const view=$('.ascView');
if(ascFlight)cancelAnimationFrame(ascFlight);ascFlight=0;
if(!view){ascAt=null;return}
const number=$('.ascDigits'),reels=all('.ascReel').map(r=>[+r.dataset.reel,r.firstElementChild]),now=$('.ascNow'),page=view.parentElement,hiker=$('.ascHiker'),clip=$('.ascLit'),marks=all('.ascSign,.ascPlace').map(e=>({e,y:parseFloat(e.style.top),off:null}));
const here=currentHeight(),camp=campLevel(),half=()=>view.clientHeight/2;
paintFog();
const photos=all('.ascPhoto'),ready=i=>{for(const n of [i+1,i+2,i])photos[n]?.decode?.().catch(()=>{})};
let mid=half(),band=-1,away=null,under=false,rest=0,flying=false,hidden=-1;
const roll=(m,whole)=>{
const v=whole?Math.round(m):m;
for(const [size,strip] of reels){
const n=v/size,digit=Math.floor(n+1e-9)%10,carry=size===1?n%1:Math.max(0,(v%size)-(size-1));
strip.style.transform='translateY('+-(digit+(whole?0:carry)).toFixed(3)*1.0+'em)'
}
const small=v<9.5?3:v<99.5?2:v<999.5?1:0;
if(small!==hidden){hidden=small;number.dataset.hide=small}
};
const show=()=>{
const m=ascAt=clamp(ascTop-(view.scrollTop+mid-ascSky)/ascScale,0,ascTop);
roll(m,false);
const i=Math.abs(m-here)<1.3?camp:Math.max(0,D.Mountains.findIndex(p=>m<=p.height+.5));
if(i!==band){
if(band>=0&&!flying)buzz('select');
band=i;ready(i);now.firstElementChild.textContent=levels[i];now.lastElementChild.textContent=D.Mountains[i].peak
}
const far=Math.abs(m-here)*ascScale>mid*.62;
if(far!==away){away=far;page.classList.toggle('ascAway',far)}
const low=mid-(here-m)*ascScale<272;if(low!==under){under=low;hiker.classList.toggle('under',low)}
for(const k of marks){const y=k.y-view.scrollTop,off=y<238||y>mid*2-118;if(off!==k.off){k.off=off;k.e.classList.toggle('under',off)}}
clearTimeout(rest);rest=setTimeout(()=>{if(view.isConnected){number.classList.add('still');roll(Math.abs(ascAt-here)<1.3?here:ascAt,true);setTimeout(()=>number.classList.remove('still'),190)}},110)
};
const place=m=>{hiker.style.transform=`translate3d(${ascX(m).toFixed(1)}px,${ascY(m).toFixed(1)}px,0)`;hiker.classList.toggle('goLeft',ascX(Math.min(ascTop,m+6))<ascX(m));hiker.classList.toggle('atTop',D.Mountains.some(p=>Math.abs(p.height-m)<62))};
const label=()=>{
const b=hiker.querySelector('b');if(!b)return;
const world=$('.ascWorld').getBoundingClientRect(),z=world.width/402,top=hiker.classList.contains('atTop'),x=ascX(here)-(top?31:0),y=ascY(here)+(top?5:0),w=b.offsetWidth,h=b.offsetHeight,scale=all('.ascMarks span');
const box=e=>{const r=e.getBoundingClientRect();return [(r.left-world.left)/z,(r.top-world.top)/z,(r.right-world.left)/z,(r.bottom-world.top)/z]},names=marks.map(k=>box(k.e)),numbers=scale.map(box);
const spots={left:[x-30-w,y-42],right:[x+32,y-42],above:[x-w/2,y-92],aside:[x-w+12,y-92]},covers=([l,t])=>([a,c,d,e])=>a<l+w+1&&d>l-1&&c<t+h+1&&e>t-1;
const free=(top?['above','left','aside']:hiker.classList.contains('goLeft')?['left','right','above','aside']:['right','left','above','aside']).map(k=>[k,spots[k]]).filter(([,p])=>p[0]>=8&&p[0]+w<=394&&!names.some(covers(p)));
const [tag,spot]=free.find(([,p])=>!numbers.some(covers(p)))||free[0]||['above',spots.above];
hiker.dataset.tag=tag;
scale.forEach((e,n)=>e.classList.toggle('under',covers(spot)(numbers[n])))
};
const reveal=m=>{const y=m===null?0:ascY(m);clip.style.transform=y?`translateY(${y}px)`:'';clip.firstElementChild.style.transform=y?`translateY(${-y}px)`:''};
const jump=m=>{view.scrollTop=ascY(m)-mid};
let last=-1;
view.addEventListener('scroll',()=>{if(last<0)last=requestAnimationFrame(()=>{last=-1;if(view.isConnected)show()})},{passive:true});
for(const kind of ['pointerdown','wheel','keydown'])view.addEventListener(kind,()=>{if(flying){cancelAnimationFrame(ascFlight);land()}},{passive:true});
const land=()=>{flying=false;place(here);reveal(null);hiker.classList.remove('climbing');page.classList.remove('ascFlying');show()};
place(here);label();
const fly=(from,to,ms,walk)=>{
if(calmMotion()){jump(to);show();return}
let begin=0;flying=true;page.classList.add('ascFlying');if(walk)hiker.classList.add('climbing');
const step=t=>{
if(!view.isConnected)return;
begin||=t;const k=clamp((t-begin)/ms,0,1),e=k<.5?4*k**3:1-(-2*k+2)**3/2,m=from+(to-from)*e;
jump(m);if(walk){place(m);reveal(m)}show();
if(k<1)ascFlight=requestAnimationFrame(step);else{land();if(walk)buzz('step')}
};
ascFlight=requestAnimationFrame(step)
};
view.ascHome=()=>fly(ascAt,here,clamp(Math.abs(ascAt-here)*.7,420,1500),false);
new ResizeObserver(()=>{if(view.isConnected&&half()!==mid&&view.clientHeight){const m=ascAt;mid=half();jump(m);show()}}).observe(view);
if(ascAt!==null){jump(ascAt);show();return}
const seen=book().heightSeen,start=here?Math.max(0,clamp(seen<here?seen:here-150,here-420,here-40)):0;
if(seen!==here){book().heightSeen=here;storeIt()}
if(here){if(!calmMotion()){place(start);reveal(start)}jump(calmMotion()?here:start);show();if(!calmMotion())fly(start,here,1500,true)}
else{jump(calmMotion()?0:620);show();if(!calmMotion())fly(620,0,1900,false)}
}
function ascentAction(a,arg,i){
switch(a){
case 'ascHome':$('.ascView')?.ascHome();break;
case 'climbOn':peak=openCamp();storeIt();if(currentAction()&&progress()<total())newNode(currentIndex());else changePeak(peak);break;
case 'campMap':peak=campLevel();storeIt();openMap();break;
case 'levelInfo':levelInfo(clamp(i,0,5));break;
default:return false
}
return true
}
function levelInfo(i){
const p=D.Mountains[i],n=progress(i),[,words]=countLearned(i),open=climbOpen(i),done=trophy(i),far=p.height-currentHeight();
const next=cat[i].slice(Math.min(cat[i].length-3,stageIndex(i)),stageIndex(i)+3);
const way=done?'Gipfel erreicht':far>0?'noch '+fmtHeight(far):'';
sheet(p.peak,`<div class="levelCard">
 <div class="levelStage"><img alt="" src="${shots[i]}" style="object-position:${p.x*100}% ${p.y*78}%"><div>${levelMark(i)}<strong>${fmtHeight(p.height)}</strong><em>${way}</em></div></div>
 <p class="levelTopics"><small>${done?'Das kannst du schon':n?'Als Nächstes':'So geht es los'}</small>${next.map(u=>`<b>${esc(u.topic)}</b>`).join('')}</p>
 ${open?primary('mount:'+i,done?'Etappen wiederholen':'Zur Wanderung'):primary('premium','Weiter mit Premium')+btn('mount:'+i,'Berg ansehen','ghost')}
 <p class="levelCredit">${cat[i].length} Etappen, ${num(words)} Wörter. Foto: <a href="${p.url}" target="_blank" rel="noopener noreferrer">${esc(p.author)}</a>, <a href="${p.link}" target="_blank" rel="noopener noreferrer">${p.license}</a>, Ausschnitt</p></div>`)
}
const skyPeaks=[
[33,46,[[-1,0],[-.74,.3],[-.44,.7],[-.14,.94],[0,1],[.24,.95],[.52,.7],[.8,.4],[1.1,0]]],
[89,60,[[-1,0],[-.76,.27],[-.55,.49],[-.31,.71],[-.1,.96],[.02,1],[.19,.91],[.36,.85],[.56,.64],[.8,.35],[1.05,0]]],
[149,56,[[-1,0],[-.8,.27],[-.67,.43],[-.57,.4],[-.4,.67],[-.31,.63],[-.11,.93],[0,1],[.09,.9],[.2,.92],[.31,.73],[.42,.76],[.57,.51],[.7,.49],[1,0]]],
[209,60,[[-1,0],[-.79,.35],[-.6,.54],[-.43,.8],[-.2,.95],[0,1],[.2,.97],[.36,.84],[.49,.65],[.62,.6],[.8,.33],[1,0]]],
[268,66,[[-1,0],[-.8,.33],[-.63,.55],[-.5,.59],[-.31,.81],[-.17,.88],[0,1],[.13,.9],[.27,.86],[.4,.66],[.53,.63],[.73,.38],[1,0]]],
[325,54,[[-1,0],[-.77,.2],[-.56,.34],[-.4,.51],[-.27,.73],[-.17,.9],[-.06,.975],[.03,1],[.1,.92],[.16,.75],[.27,.54],[.43,.39],[.67,.21],[1,0]]]
];
const skyAt=x=>Math.max(0,...skyPeaks.map(([at,w,line],i)=>{
const t=(x-at)/w,n=line.findIndex(([a])=>a>=t);if(n<1)return 0;
const [a,b]=line[n-1],[c,e]=line[n];return (b+(e-b)*(t-a)/(c-a))*D.Mountains[i].height
}));
function heightStrip(){
const here=currentHeight(),camp=campLevel(),done=trophy(camp),own=D.Mountains[camp],up=m=>(138-m*.0286).toFixed(1);
const from=camp?skyPeaks[camp-1][0]:-13,to=skyPeaks[camp][0]+2;let me=from;
if(done)me=to;else while(me<to&&skyAt(me)<here)me+=.5;
const line=(a,b)=>{let d='';for(let x=a;;x=Math.min(b,x+1.5)){d+=(d?'L':'M')+x.toFixed(1)+' '+up(skyAt(x));if(x>=b)return d}};
return btn('hoehe',`<span class="skyHead"><b>${fmtHeight(here)}</b><small>${done?'Alle Gipfel erreicht':'noch '+fmtHeight(own.height-here)+' bis '+own.peak}</small></span>
 <svg viewBox="-14 0 394 144" aria-hidden="true" fill="none" stroke="currentColor" stroke-linejoin="round" stroke-linecap="round"><path class="skyRest" d="${line(me,379)}"/>${me>-13?`<path class="skyDone" d="${line(-13,me)}"/>`:''}<circle cx="${me.toFixed(1)}" cy="${up(done?own.height:skyAt(me))}" r="6"/></svg>`,'heightStrip','Höhe, '+fmtHeight(here)+(done?', alle Gipfel erreicht':', noch '+fmtHeight(own.height-here)+' bis '+own.peak)+'. Höhenansicht öffnen')
}
const levelMark=i=>`<span class="levelMark ${i<2?'hike':i<4?'ridge':'alpine'}"><b>${levels[i]}</b></span>`;
let skyClock=()=>new Date();
function sunNow(){
const d=skyClock(),day=(Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())-Date.UTC(d.getFullYear(),0,0))/864e5,turn=2*Math.PI*(day-81)/364;
const zone=-d.getTimezoneOffset()/60,clock=d.getHours()+d.getMinutes()/60;
const solar=zone===1||zone===2?clock-zone+8.4/15+(9.87*Math.sin(2*turn)-7.53*Math.cos(turn)-1.5*Math.sin(turn))/60:clock-.4;
const lean=-.4091*Math.cos(2*Math.PI*(day+10)/365),lat=.824;
return {up:Math.asin(Math.sin(lat)*Math.sin(lean)+Math.cos(lat)*Math.cos(lean)*Math.cos((solar-12)*Math.PI/12))*180/Math.PI,morning:solar<12}
}
function skyStyle(more=''){
const {up,morning}=sunNow(),dark=clamp((-up-1)/8,0,1),glow=clamp(1-Math.abs(up-1)/8.5,0,1);
return `data-sky="${up>8?'day':up<-8?'night':morning?'morning':'evening'}" style="${more};--dark:${dark.toFixed(2)};--shine:${glow.toFixed(2)}"`
}
const skyLayers=()=>`<div class="skyGlow"></div><div class="skyDark"></div><div class="skyStars">${ascStars()}</div>`;
const trainPeak=()=>climbOpen(peak)?peak:openCamp();
const trainKinds={talk:'Dialoge',listen:'Hören',speak:'Sprechen',cards:'Karteikarten',review:'Wiederholen',quick:'Kurzrunde'};
function trainWeek(){
const sum={talk:0,listen:0,speak:0};
for(let d=today()-6;d<=today();d++){
const {kinds={},spoken=0}=historyFor(d);
sum.talk+=(kinds.reply||0)+(kinds.scene||0);sum.listen+=kinds.listen||0;sum.speak+=spoken||0
}
return sum
}
function trainPick(){
const week=trainWeek(),all=Object.values(week).reduce((a,n)=>a+n,0);
if(!all)return {id:'talk',why:'Ein guter Anfang'};
const id=['speak','listen','talk'].reduce((a,k)=>week[k]<week[a]?k:a),n=week[id],verb={talk:'geantwortet',listen:'gehört',speak:'gesprochen'}[id];
return {id,why:n?'Diese Woche am wenigsten geübt':'Diese Woche noch nicht '+verb}
}
const trainTalk=()=>{
const p=trainPeak(),n=(today()+p)%4+p*4;return {ch:n,e:D.Encounters[n]}
};
const trainSpeech=()=>{
const p=trainPeak(),sets=D.Speaking.filter(s=>Math.floor(s.chapter/4)===p);
return sets[today()%sets.length]
};
const trainSound=()=>{
const list=audioVocabulary(),at=today()%list.length,c=list[at];
return {at,word:c[dialect]}
};
function trainDeck(){
const p=trainPeak(),b=book(),due=reviewCards(),met=bank.filter(c=>b.recall[c.id]&&grade(c)<=p&&!due.includes(c));
const pack=cat[p][Math.min(stageIndex(p),cat[p].length-1)].cards;
return [...new Set([...due,...shuffle(met),...pack])]
}
const quickReady=()=>/blitz/.test(String(drillAction));
const trainRow=(id,name,note='',label=name)=>btn('train:'+id,`<b>${name}</b>${note?`<small>${note}</small>`:''}`,'',label+(note?', '+note:''));
function trainingPage(){
const pick=trainPick(),free=!premiumOn(),due=reviewCards().length,notes={review:due?num(due)+' fällig':'',quick:'60 Sekunden'};
const line={talk:()=>trainTalk().e.turns[0].partner[dialect],listen:()=>trainSound().word,speak:()=>trainSpeech().turns[0].prompt[dialect]}[pick.id]();
const rest=Object.keys(trainKinds).filter(id=>id!==pick.id&&(id!=='quick'||quickReady()));
const extra=[['szenen','Gespräche',free?'1 gratis':''],['fokus','Wackelwörter'],['schreiben','Schreiben'],['satz','Ganze Sätze']];
return `<section class="night nightPage training"><img class="trainSky" alt="" src="${D.media['Dusk.jpg']||shots[trainPeak()]}">
 ${top('Frei üben',btn('trainLevel',levelMark(trainPeak()),'trainLevel','Stufe '+levels[trainPeak()]+', ändern'))}
 <div class="scroll trainScroll"><div class="trainLead"><small>${pick.why}</small><h2>${trainKinds[pick.id]}</h2><p lang="gsw-CH" class="${line.length>52?'long':''}">${esc(line)}</p>${primary('train:'+pick.id,trainKinds[pick.id].replace(/e$/,'')+' üben')}</div>
 <div class="trainList">${rest.map(id=>trainRow(id,trainKinds[id],notes[id])).join('')}</div>
 <div class="trainList trainExtra"><h3>${free?'Mit Premium':'Deine Extras'}</h3>${extra.map(([id,name,note])=>trainRow(id,name,note,name+(free?', mit Premium':''))).join('')}</div></div></section>`
}
let trainAt=0;
function bindTraining(){
const s=$('.trainScroll');if(!s){if(!['mitreden','studio','frei','szenen','lernkarten','spiel','ende','schreiben','premium'].includes(place))trainAt=0;return}
s.scrollTop=trainAt;s.addEventListener('scroll',()=>{trainAt=s.scrollTop},{passive:true})
}
function trainingAction(a,arg,i){
if(a==='trainLevel'){
sheet('Welche Stufe?',`<div class="trainLevels">${levels.map((l,j)=>btn(climbOpen(j)?'trainAt:'+j:'premium',levelMark(j)+`<span>${D.Mountains[j].peak}</span>${climbOpen(j)?'':'<small>Premium</small>'}`,j===trainPeak()?'picked':'',l+', '+D.Mountains[j].peak+(climbOpen(j)?'':', mit Premium'))).join('')}</div>`);return true
}
if(a==='trainAt'){if(climbOpen(i)){peak=i;focusTalk=-1;storeIt();cue('select')}dismiss();draw();return true}
if(a!=='train')return false;
const p=trainPeak();if(p!==peak){peak=p;focusTalk=-1;storeIt()}
switch(arg){
case 'talk':focusTalk=trainTalk().ch;go('mitreden');break;
case 'listen':go('studio');studioSet='short';clip=trainSound().at;draw();break;
case 'speak':go('frei');spk=trainSpeech();turn=0;draw();break;
case 'cards':if(flashSaved())flashResume();else{const deck=trainDeck();flashRun(deck.slice(0,flashLength()),!!mem.reverseCards,'Frei üben',deck)}break;
case 'review':act('review');break;
case 'quick':act('blitz');break;
case 'szenen':act('szenen');if(!premiumOn()&&place==='szenen'){sceneLevel=0;draw()}break;
default:act('benefit:'+arg)
}
return true
}
const levelFree=i=>typeof levelOpen!=='function'||levelOpen(i);
const calm=()=>!!globalThis.matchMedia?.('(prefers-reduced-motion:reduce)').matches;
const metres=m=>typeof fmtHeight==='function'?fmtHeight(m):num(m)+' m';
const cueBook={
tap:['','tap'],select:['','select'],tile:['','select'],flip:['','tap'],step:['','step'],tick:['','step'],save:['','select'],whoosh:['',''],
correct:['ton','correct',1],combo:['','combo'],retry:['retry','wrong',1,2],wrong:['retry','wrong',1,2],
round:['runde','success',1],height:['hoehe','success',1],stage:['stage','success',1],success:['runde','success',1],
goal:['ziel','goal',1],task:['aufgabe','success',1],unlock:['abzeichen','success',1],rest:['ruhe','tap',1],
ignite:['feuer','goal',1],rocket:['rakete','',.8],burst:['knall','step',.9],
summit:['summit','summit',1],premium:['premium','summit',1]
};
const ladderTop=10,cueLoud=.9,lastTake={};
const takes=(file,many)=>Array.from({length:many},(_,i)=>file+(i?i+1:''));
const cueFiles=[...new Set([...Object.values(cueBook).filter(c=>c[0]&&c[0]!=='ton').flatMap(([file,,,many=1])=>takes(file,many)),...Array.from({length:ladderTop},(_,i)=>'ton'+(i+1))])];
let cueCtx=null,cueOut=null,cueBuffers=null,cueNap=0,cueCount=0,cueWoke=-1e9,cueWatch=0,ladder=0,ladderAt=0;
const cueLive=new Set();
async function loadCues(){
const Deco=globalThis.OfflineAudioContext||globalThis.webkitOfflineAudioContext;
if(cueBuffers||!Deco)return;
cueBuffers={};
const deco=new Deco(1,1,44100);
for(const name of cueFiles)try{
const url=D.media[name+'.wav'];if(!url)continue;
const data=url.startsWith('data:')?Uint8Array.from(atob(url.slice(url.indexOf(',')+1)),c=>c.charCodeAt(0)).buffer:await (await fetch(url)).arrayBuffer();
cueBuffers[name]=await deco.decodeAudioData(data)
}catch{}
}
function wakeCues(){
const Live=globalThis.AudioContext||globalThis.webkitAudioContext;
if(!Live||muted||recording())return;
try{
if(!cueCtx){cueCtx=new Live({latencyHint:'interactive'});cueOut=cueCtx.createGain();cueOut.gain.value=cueLoud;cueOut.connect(cueCtx.destination)}
cueWoke=performance.now();if(cueCtx.state!=='running')cueCtx.resume()?.catch?.(()=>{});
clearTimeout(cueNap);cueNap=setTimeout(()=>{if(cueCtx?.state==='running')cueCtx.suspend()?.catch?.(()=>{})},25000)
}catch{cueCtx=null}
}
function strike(name,volume,rate=1,delay=0){
const buffer=cueBuffers?.[name];
if(!cueCtx||!buffer||cueCtx.state==='closed'||cueCtx.state!=='running'&&performance.now()-cueWoke>600)return;
const source=cueCtx.createBufferSource(),gain=cueCtx.createGain(),live={source,gain};
source.buffer=buffer;source.playbackRate.value=rate;gain.gain.value=volume;
source.connect(gain).connect(cueOut);source.onended=()=>cueLive.delete(live);
source.start(cueCtx.currentTime+delay);cueLive.add(live);
if(!cueWatch)cueWatch=setInterval(yieldToVoice,40)
}
const voiceOn=()=>typeof soundRunning==='function'&&soundRunning();
function yieldToVoice(){
if(cueLive.size&&voiceOn()){
const t=cueCtx.currentTime;
for(const {source,gain} of cueLive){gain.gain.setTargetAtTime(0,t,.02);source.stop(t+.12)}
cueLive.clear()
}
if(!cueLive.size){clearInterval(cueWatch);cueWatch=0}
}
function playCue(kind,{step,delay=0,volume=1,rate=1,silent=false}={}){
cueCount++;
const [file,touch,loud,many=1]=cueBook[kind]||cueBook.tap;
let name=file,feel=touch;
if(kind==='correct'){
const now=Date.now();
ladder=step??(now-ladderAt<15000?ladder+1:1);ladderAt=now;
const note=(Math.max(1,ladder)-1)%ladderTop+1;
name='ton'+note;feel=note===ladderTop?'success':note>=3?'combo':'correct'
}else if(['retry','wrong','round','stage','success'].includes(kind))ladder=0;
if(many>1){const take=(lastTake[file]??-1)+1+Math.floor(Math.random()*(many-1));lastTake[file]=take%many;name=takes(file,many)[take%many]}
if(recording())return '';
if(name&&!muted&&!voiceOn())strike(name,loud*volume*(.94+Math.random()*.06),rate,delay);
return silent?'':feel
}
const fxStages=new Map();
function fxOn(canvas,fade=0){
if(!canvas?.getContext||!globalThis.requestAnimationFrame)return null;
let s=fxStages.get(canvas);
if(!s){
const w=canvas.offsetWidth||402,h=canvas.offsetHeight||874,zoom=canvas.getBoundingClientRect().width/w||1,ratio=Math.min(2,Math.max(1,(globalThis.devicePixelRatio||1)*zoom));
canvas.width=Math.round(w*ratio);canvas.height=Math.round(h*ratio);if(canvas.id!=='fx')canvas.style.height=h+'px';
s={canvas,ctx:canvas.getContext('2d'),w,h,ratio,list:[],raf:0,last:0,fade};fxStages.set(canvas,s)
}
return s
}
function fxAdd(s,effect){
if(!s)return effect;
s.list.push(effect);
if(!s.raf)s.raf=requestAnimationFrame(t=>fxFrame(s,t));
return effect
}
function fxClear(s,keep=0){
const c=s.ctx;c.setTransform(1,0,0,1,0,0);
if(keep){c.globalCompositeOperation='destination-out';c.globalAlpha=keep;c.fillStyle='#000';c.fillRect(0,0,s.canvas.width,s.canvas.height)}
else c.clearRect(0,0,s.canvas.width,s.canvas.height);
c.globalAlpha=1;c.globalCompositeOperation='source-over';c.setTransform(s.ratio,0,0,s.ratio,0,0)
}
function fxFrame(s,now){
s.raf=0;
if(!s.canvas.isConnected){fxStages.delete(s.canvas);return}
const dt=clamp((now-(s.last||now-16))/1000,.001,.034);s.last=now;
fxClear(s,s.fade&&s.list.length?1-Math.pow(1-s.fade,dt*60):0);
s.list=s.list.filter(e=>{if(e.step(dt,s)===false)return false;e.draw(s.ctx,s);return true});
if(s.list.length)s.raf=requestAnimationFrame(t=>fxFrame(s,t));
else{fxClear(s);s.last=0;if(s.canvas.id==='fx'){s.canvas.remove();fxStages.delete(s.canvas)}}
}
function fxStill(s,effect,seconds=1.4){
if(!s)return;
fxClear(s);for(let t=0;t<seconds;t+=.03)if(effect.step(.03,s)===false)break;
effect.draw(s.ctx,s)
}
const glowSprites={};
function glowSprite(rgb){
if(glowSprites[rgb])return glowSprites[rgb];
const c=document.createElement('canvas');c.width=c.height=64;const x=c.getContext('2d');if(!x)return null;
const g=x.createRadialGradient(32,32,0,32,32,32);
g.addColorStop(0,`rgba(${rgb},1)`);g.addColorStop(.35,`rgba(${rgb},.55)`);g.addColorStop(.7,`rgba(${rgb},.13)`);g.addColorStop(1,`rgba(${rgb},0)`);
x.fillStyle=g;x.fillRect(0,0,64,64);return glowSprites[rgb]=c
}
const between=(a,b)=>a+Math.random()*(b-a),bell=()=>(Math.random()+Math.random()+Math.random())/1.5-1;
function mountainFire({x,y,size=60,heat=1,embers=1,tall=1}){
const tongues=[],dots=[];let due=0,spark=0,time=0;
const fire={heat,goal:heat,x,y,size,gone:false,
step(dt){
time+=dt;fire.heat+=(fire.goal-fire.heat)*Math.min(1,dt*3.2);
const h=fire.heat,wind=Math.sin(time*1.1)*.09+Math.sin(time*2.7+1)*.05;
due+=dt*(44+92*h);
while(due>1){due--;const off=bell();tongues.push({off,x:fire.x+off*fire.size*(tall<1?.66:.46)*(.45+.55*h),y:fire.y-Math.random()*fire.size*.07,age:0,life:between(.4,1.05)*(1-.5*Math.abs(off)),rise:between(1.2,2.75)*(1-.42*Math.abs(off)),r:between(.15,.31)*(1-.28*Math.abs(off)),turn:between(0,6.3)})}
spark+=dt*embers*(2+9*h);
while(spark>1){spark--;dots.push({x:fire.x+bell()*fire.size*.3,y:fire.y-fire.size*.3,vx:between(-9,9),vy:-between(34,104)*(.6+.4*h),age:0,life:between(.8,2.4),turn:between(0,6),s:between(.7,1.9)})}
for(const p of tongues){p.age+=dt;const k=p.age/p.life;p.y-=p.rise*tall*fire.size*dt*(.55+.45*h)*(1.12-.55*k);p.x+=(-p.off*.62+wind*(1+2*k)+Math.sin(time*7+p.turn)*.16)*fire.size*dt}
for(const p of dots){p.age+=dt;p.x+=(p.vx+Math.sin(time*3+p.turn)*16+wind*70)*dt;p.y+=p.vy*dt;p.vy*=1-.35*dt}
for(const list of [tongues,dots])for(let i=list.length;i--;)if(list[i].age>=list[i].life)list.splice(i,1);
fire.shine?.(h*(.86+.14*Math.sin(time*13)*Math.sin(time*5.3)));
if(fire.gone&&!tongues.length&&!dots.length)return false
},
draw(c){
const h=fire.heat;c.globalCompositeOperation='lighter';
const halo=glowSprite('255,120,40'),flicker=.9+.1*Math.sin(time*13)*Math.sin(time*5.3);
if(halo){c.globalAlpha=.32*h*flicker;const R=fire.size*2.9;c.drawImage(halo,fire.x-R,fire.y-fire.size*.6-R,2*R,2*R);c.globalAlpha=.3*h*flicker;const q=fire.size*1.15;c.drawImage(halo,fire.x-q*1.5,fire.y-q*.34,q*3,q*.72)}
for(const p of tongues){
const k=p.age/p.life,r=p.r*fire.size*(.55+.45*h)*Math.pow(1-k,.62)*(k<.12?k/.12:1);
if(r<.6)continue;
const core=(1-k)*(1-Math.abs(p.off)*.8);
const a=glowSprite('232,62,16'),b=glowSprite('255,140,38'),d=glowSprite('255,226,150');
if(!a)return;
const high=1+k*1.5,lean=Math.sin(time*6+p.turn)*r*.18;
c.globalAlpha=(tall<1?.13:.34)*(1-k*.5);c.drawImage(a,p.x-r*1.2+lean,p.y-r*1.7*high,r*2.4,r*3.1*high);
c.globalAlpha=.44*core;c.drawImage(b,p.x-r*.82+lean,p.y-r*1.15*high,r*1.64,r*2.3*high);
c.globalAlpha=.4*core*core;c.drawImage(d,p.x-r*.52,p.y-r*.66,r*1.04,r*1.36)
}
for(const p of dots){const k=p.age/p.life;c.globalAlpha=(1-k)*(.6+.4*Math.sin(time*19+p.turn));c.fillStyle=k<.4?'#ffe0a3':'#ff9a4a';c.beginPath();c.arc(p.x,p.y,p.s*(1-.5*k),0,7);c.fill()}
c.globalAlpha=1;c.globalCompositeOperation='source-over'
}};
return fire
}
function firstOfAugust({count=9,over=402,low=.62,sound=true,far=false}={}){
const rockets=[],sparks=[];let made=0,wait=.1,time=0;
const hues=['255,74,66','255,255,255','255,206,110','255,120,80','255,236,190'];
return {
step(dt,s){
time+=dt;wait-=dt;
if(made<count&&wait<=0){
const last=made>=count-3;made++;wait=last?.16:between(.24,.56);
const x=(far?made%2?between(.08,.26):between(.74,.92):between(.16,.84))*over,size=far?.42:1;
rockets.push({x:x+between(-40,40)*size,y:s.h*low,tx:x,ty:s.h*(far?between(.4,.5):between(.13,.34)),age:0,life:between(.62,.86),hue:hues[made%hues.length],big:(last?1.2:between(.75,1.05))*size});
if(sound)cue('rocket',{volume:between(.6,1),rate:between(.9,1.15)})
}
for(let i=rockets.length;i--;){
const r=rockets[i];r.age+=dt;const k=Math.min(1,r.age/r.life),e=1-Math.pow(1-k,2.2);
r.cx=r.x+(r.tx-r.x)*e+Math.sin(r.age*21)*1.3;r.cy=r.y+(r.ty-r.y)*e;
if(k===1){
rockets.splice(i,1);
const n=Math.round(104*(far?.62:r.big)),ring=Math.random()<.35;
for(let j=0;j<n;j++){const a=Math.PI*2*j/n+between(-.05,.05),v=(ring&&j%2?300:between(60,340))*r.big;sparks.push({x:r.tx,y:r.ty,vx:Math.cos(a)*v,vy:Math.sin(a)*v*.96,age:0,life:between(1.1,2.1),hue:j%5===0?'255,244,214':r.hue,twinkle:Math.random()<.4,s:between(1.5,3)})}
sparks.push({flash:1,x:r.tx,y:r.ty,vx:0,vy:0,age:0,life:.5,hue:r.hue,s:250*r.big});
if(sound)cue('burst',{volume:between(.55,1),rate:between(.86,1.2),silent:made>1&&made<count})
}
}
for(let i=sparks.length;i--;){const p=sparks[i];p.age+=dt;if(p.age>=p.life){sparks.splice(i,1);continue}p.px=p.x;p.py=p.y;p.x+=p.vx*dt;p.y+=p.vy*dt;const drag=Math.pow(.16,dt);p.vx*=drag;p.vy=p.vy*drag+52*dt}
if(made>=count&&!rockets.length&&!sparks.length)return false
},
draw(c){
c.globalCompositeOperation='lighter';c.lineCap='round';
for(const r of rockets){c.globalAlpha=.95;c.fillStyle='#ffe9b8';c.beginPath();c.arc(r.cx,r.cy,1.7,0,7);c.fill()}
for(const p of sparks){
const k=p.age/p.life;
if(p.flash){const g=glowSprite(p.hue);if(g){c.globalAlpha=(far?.12:.045)*(1-k)*(1-k);c.drawImage(g,p.x-p.s,p.y-p.s,p.s*2,p.s*2)}continue}
c.globalAlpha=Math.max(0,(1-k*k)*(p.twinkle&&k>.5?.35+.65*Math.abs(Math.sin(p.age*38+p.s*9)):1));
c.strokeStyle=`rgb(${p.hue})`;c.lineWidth=p.s*(1-.45*k);c.beginPath();c.moveTo(p.px,p.py);c.lineTo(p.x,p.y);c.stroke()
}
c.globalAlpha=1;c.globalCompositeOperation='source-over'
}}
}
function sparkBurst(x,y,{hues=['255,206,140','255,255,255'],count=16,power=1}={}){
const bits=Array.from({length:count},(_,i)=>{const a=Math.PI*2*i/count+between(-.25,.25),v=between(40,190)*power;return {x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v-30*power,age:0,life:between(.4,.95)*(.7+.3*power),hue:hues[i%hues.length],s:between(1,2.3),turn:between(0,6)}});
return {
step(dt){let on=false;for(const p of bits){p.age+=dt;if(p.age<p.life)on=true;p.px=p.x;p.py=p.y;p.x+=p.vx*dt;p.y+=p.vy*dt;const d=Math.pow(.045,dt);p.vx*=d;p.vy=p.vy*d+80*dt}return on},
draw(c){
c.globalCompositeOperation='lighter';c.lineCap='round';
for(const p of bits){const k=p.age/p.life;if(k>=1)continue;const g=glowSprite(p.hue),r=p.s*4.500*(1-k);if(g){c.globalAlpha=.5*(1-k);c.drawImage(g,p.x-r,p.y-r,2*r,2*r)}c.globalAlpha=1-k*k;c.strokeStyle=`rgb(${p.hue})`;c.lineWidth=p.s*(1-.5*k);c.beginPath();c.moveTo(p.px-p.vx*.012,p.py-p.vy*.012);c.lineTo(p.x,p.y);c.stroke()}
c.globalAlpha=1;c.globalCompositeOperation='source-over'
}}
}
function fxOver(){
const phone=$('#phone');if(!phone?.append||!globalThis.requestAnimationFrame||calm())return null;
let c=$('#fx');if(!c){c=document.createElement('canvas');c.id='fx';c.setAttribute('aria-hidden','true');phone.append(c)}
return fxOn(c)
}
function cheer(kind='correct',element=null,{x,y}={}){
const s=fxOver();if(!s)return;
const base=s.canvas.getBoundingClientRect(),k=s.w/(base.width||s.w),r=element?.getBoundingClientRect?.();
const px=x??(r?(r.x+r.width/2-base.x)*k:201),py=y??(r?(r.y+r.height/2-base.y)*k:437);
fxAdd(s,sparkBurst(px,py,kind==='combo'?{count:30,power:1.5}:{hues:['150,255,205','255,255,255'],count:14}))
}
function countUp(el,from,to,{ms=900,format=String,tick,delay=0,done,small=''}={}){
if(!el||from===to||calm()||!globalThis.requestAnimationFrame||document.hidden){if(el)el.innerHTML=format(to)+small;done?.();return}
const begin=performance.now()+delay,range=to-from;let shown=from;el.innerHTML=format(from)+small;
const run=now=>{
if(!el.isConnected)return;
if(el.dataset.settled){el.innerHTML=format(to)+small;return}
const k=clamp((now-begin)/ms,0,1),value=Math.round(from+range*(Math.abs(range)<13?k:1-Math.pow(1-k,2.6)));
if(value!==shown){shown=value;el.innerHTML=format(value)+small;tick?.(value,k)}
k<1?requestAnimationFrame(run):done?.()
};
requestAnimationFrame(run)
}
const streakSteps=[3,7,14,30,50,100,200,365],restMax=2;
let streakMemo={};
function streakInfo(){
const b=book(),t=today(),done=!!b.days[t],size=Object.keys(b.days).length,key=[dialect,t,done,size].join();
if(streakMemo.key===key&&streakMemo.b===b)return streakMemo.value;
const list=Object.keys(b.days).map(Number).filter(d=>b.days[d]>0&&d<=t).sort((x,y)=>x-y);
let now=0,best=0,rest=1,last=null,begin=null,rested=[];
const miss=until=>{
const gap=until-last-1;if(gap<=0)return;
if(gap<=rest){for(let i=1;i<=gap;i++)rested.push(last+i);rest-=gap}
else{now=0;rest=1;begin=null}
};
for(const d of list){
if(last!==null)miss(d);
now++;begin??=d;best=Math.max(best,now);last=d;
if(now%7===0)rest=Math.min(restMax,rest+1)
}
if(last!==null)miss(t);
best=Math.max(best,b.longest||0);
const next=streakSteps.find(n=>n>now)||(Math.floor(now/365)+1)*365;
const value={now,best,rest,done,rested:new Set(rested),begin,last,next,fresh:now===0&&best>0,toRest:rest<restMax?7-now%7:0};
streakMemo={key,b,value};return value
}
const lastStep=n=>[...streakSteps].reverse().find(s=>s<=n)||0;
const momentRank={summit:0,border:1,stage:2,day:3,goal:4,quests:5,pin:6,rest:7};
const restingPlaces=['start','fortschritt','woerter','tag','training','hoehe','mitreden','studio'];
let moments=[],momentTotal=0,momentBack='start';
function queueMoment_app(m){
if(!m||!Object.hasOwn(momentRank,m.type))return;
const same=moments.find(x=>x.type===m.type);
if(same&&m.type==='pin')same.ids=[...new Set([...same.ids,...m.ids])];
else if(same)Object.assign(same,m);
else moments.push({lang:dialect,...m});
moments.sort((a,b)=>momentRank[a.type]-momentRank[b.type])
}
function dropStaleMoments(){moments=moments.filter(m=>m.lang===dialect)}
function openMoments(back=place){
dropStaleMoments();if(!moments.length)return false;
const extra=moments.splice(2);
if(play&&back==='ende')play.extras=[...(play.extras||[]),...extra];
momentTotal=moments.length;momentBack=back;moment=moments.shift();go('feier',false);return true
}
const introKind='Erste Wörter';
function roundLogged(kind,count=1){
const b=book(),t=today(),intro=b.sessions.filter(x=>x.date===t&&x.kind===introKind).length,first=(b.days[t]||0)-intro<=count,s=streakInfo();
b.longest=Math.max(b.longest||0,s.best);
if(kind===introKind)return;
const hour=new Date().getHours();
if(hour<8||hour>=21){b.hours??={};b.hours[hour<8?'early':'late']=t}
if(String(kind).startsWith('Dialog ·')){const row=historyFor(t,true);row.talks=(row.talks||0)+1}
if(first)queueMoment({type:'day',from:s.now-1,to:s.now,milestone:streakSteps.includes(s.now)||s.now>365&&s.now%365===0,back:s.now===1&&s.best>1});
settleQuests();settlePins()
}
function addPoints(n){const b=book();b.points=(b.points||0)+n;historyFor(today(),true).score+=n}
const skyTone=['#93a0a9','#8fb9d4','#6f96c6','#6a9bbc','#1f64ad','#7079a8'];
const onPage=y=>Math.round(y*($('#screen')?.offsetHeight||874)/874);
function shotWidth(i,tx,ty,low){const p=D.Mountains[i];return Math.max(402,tx/p.x,(402-tx)/(1-p.x),(low-ty)/(1-p.y)*p.ratio)}
function peakShot(i,tx=201,ty=430,low=880,cls='',more=''){
ty=onPage(ty);low=onPage(low);
const p=D.Mountains[i],w=shotWidth(i,tx,ty,low),h=w/p.ratio,y=ty-p.y*h,shot=(name,top)=>`<img alt="" class="${name}" src="${shots[i]}" style="width:${w.toFixed(0)}px;height:${h.toFixed(0)}px;left:${(tx-p.x*w).toFixed(0)}px;top:${top.toFixed(0)}px">`;
return `<div class="peakShot ${cls}" aria-hidden="true" style="--sx:${tx}px;--sy:${ty}px;--sky:${skyTone[i]};--clear:${(p.y*h*.9).toFixed(0)}px;--more:${Math.max(1,(y+70)/(p.y*h*.8)).toFixed(2)}"><div class="camera ${y>0?'openSky':''}">${y>0?shot('cloudOn',y+70):''}${shot('',y)}</div><i class="skyLight"></i><i class="rockLight"></i>${more==='fire'?`<div class="fireLit">${shot('',y)}</div>`:''}<i class="shade"></i></div>`
}
const placeShot=(photo,cls='')=>`<div class="peakShot ${cls}" aria-hidden="true" style="--sx:201px;--sy:330px"><div class="camera"><img class="whole" alt="" src="${D.media[photo+'.jpg']||shots[peak]}"></div><i class="skyLight"></i><i class="rockLight"></i><i class="shade"></i></div>`;
function photoShot(photo,cls='',tx=276,ty=318){
const i=D.Mountains.findIndex(m=>m.name===photo);
return i<0?placeShot(photo,cls):peakShot(i,tx,ty,880,cls)
}
const gsw='lang="gsw-CH"';
const dialectWord=(t,tag='span')=>`<${tag} ${gsw}>${esc(t)}</${tag}>`;
function roundTongues(q){
if(q.type==='reply')return [true,true];
if(q.type==='order')return [false,true];
if(q.type==='scene')return [true,false];
if(q.type==='speak')return [!q.hint.startsWith('Sag das auf'),true];
if(q.type==='listen')return q.sound?[true,false]:[false,true];
return q.hint.startsWith('Wie sagst du')?[false,true]:[true,false]
}
const holdSmall=t=>String(t).replace(/(^|[\s«])(\S{1,2}) (?=\S)/g,'$1$2\u00a0').replace(/(\s[dszi]) (?=\S)/g,'$1\u00a0');
function phraseFit(text,{max=62,min=23,width=356,height=200}={}){
const parts=holdSmall(text).split('\n').map(l=>l.split(' ').map(w=>Math.max(w.length*.88,inkWidth(w)/.497)));let best=0;
for(let size=max;size>min;size--){
const letter=size*.515;let rows=0,wide=false,lonely=false;
for(const words of parts){
let row=0;
words.forEach((n,i)=>{
if(n*letter*1.05>width)wide=true;
if(row&&(row+1+n)*letter*1.03>width){rows++;if(row*letter<width*.42&&words.length>2)lonely=true;row=n}else row+=(row?1:0)+n
});rows++
}
if(wide||rows*size*1.05>height)continue;
if(!lonely)return best&&size<best*.8?best:size;
best=best||size
}
return best||min
}
const shortPhone=()=>!!$('#case')?.classList?.contains?.('short');
const walkedNow=g=>g.correct+Number(!!g.answer?.good);
const warmth=run=>(Math.min(run,8)/8).toFixed(3);
function roundHead(g,q){
const n=walkedNow(g),card=q.id&&q.type!=='reply'&&q.type!=='scene'&&findWord(q.id),kept=card&&savedWord(card);
return `<div class="row lineTitle roundHead">${round('back','close','Übung verlassen')}
 <div class="wayLine" role="progressbar" aria-label="Fortschritt" aria-valuemin="0" aria-valuemax="${g.count}" aria-valuenow="${n}" style="--walked:${(n/g.count).toFixed(4)}"><i></i></div>
 ${q.clip?round('listenQ','play','Nochmal anhören'):card?btn('pin:'+q.id,ico('bookmark',21,kept),'round',kept?'Aus der Merkliste entfernen':'Wort merken'):'<span class="filler"></span>'}</div>`
}
const metIn=q=>D.Encounters[/^role(\d+)-/.exec(q.id)?.[1]];
const missLine=(q,g)=>q.type==='reply'?metIn(q)?q.name+' fragt nach':'Versuch es nochmal':g.queue.length>1?'Kommt gleich nochmal':'Gleich nochmal';
function roundReveal(g,q){
const a=g.answer;if(!a||q.type==='speak')return '';
const card=q.id&&findWord(q.id),[,says]=roundTongues(q),say=t=>dialectWord(t,'b');
if(q.type==='reply'){const met=metIn(q);return !met?'':!a.good?say(q.repair):g.queue.length===1&&met.end[dialect]?say(met.end[dialect]):''}
if(q.type==='order')return a.good?'':say(q.yes);
if(!a.good){
const mate=bank.find(c=>says?c[dialect]===a.value:c.de===a.value);
return mate&&mate[dialect]!==mate.de?`<p class="mixup">${dialectWord(mate[dialect])}<i>${esc(mate.de)}</i></p>`:''
}
const spoken=q.type==='listen'&&q.sound?q.spoken:'',line=card&&card.example?wordExample(card):'';
return line&&line!==q.title&&line!==q.yes&&line!==spoken?dialectWord(line,'p'):''
}
function roundPhrase(g,q){
const [ask]=roundTongues(q),a=g.answer;
if(q.type==='listen')return hearingView(q,a);
const place={order:{max:34,height:112},scene:{max:44,height:150},reply:{max:52,height:200-18*Math.ceil(q.hint?.length/44||0)}}[q.type]||{};
return `<h1 ${ask?gsw:''} style="font-size:${phraseFit(q.title,place)}px">${esc(holdSmall(q.title))}</h1>`
}
const decision=good=>`<svg class="decision" viewBox="0 0 28 28" aria-hidden="true"><path pathLength="1" d="${good?'M5 14.600l6.200 6.200L23.500 7.500':'M7 7l14 14M21 7 7 21'}"/></svg>`;
const verdictMark=state=>state==='right'||state==='wrong'?`<span class="srOnly">, ${state==='right'?'richtig':'falsch'}</span>${decision(state==='right')}`:'';
function choiceState(g,q,x){
const a=g.answer;if(!a)return '';
return x===q.yes?'right':a.value===x?'wrong':'quiet'
}
function roundChoices(g,q){
const [,says]=roundTongues(q),long=Math.max(...q.a.map(x=>x.length)),a=g.answer;
return `<div class="choiceList ${long>58?'tiny':long>30?'dense':''}">${q.a.map((x,i)=>{
const state=choiceState(g,q,x);
return `<button data-do="choose:${i}" class="choice ${state}" ${a?'disabled':''}><span ${says?gsw:''}>${esc(x)}</span>${verdictMark(state)}</button>`}).join('')}</div>`
}
function roundWords(g,q){
const a=g.answer,rows=Math.ceil(q.a.reduce((n,w)=>n+w.length*10.4+39,0)/350);
return `<div class="builder" style="--rows:${rows}"><div class="sentence ${a?a.good?'fits':'off':''}"${a&&q.tall?` style="min-height:${q.tall}px"`:''} aria-label="Dein Satz">${q.order.map(i=>`<button data-do="unword:${i}" class="token laid" ${a?'disabled':''} ${gsw}>${esc(q.a[i])}</button>`).join('')}</div>
 <div class="parts">${q.a.map((x,i)=>`<button data-do="word:${i}" class="token ${q.order.includes(i)?'used':''}" ${a||q.order.includes(i)?'disabled':''} ${gsw}>${esc(x)}</button>`).join('')}</div></div>`
}
function roundFoot(g,q){
const a=g.answer,run=g.combo;
let line='',action='';
if(a){
line=a.good?run>=3?`<b class="run">${run} in Folge</b>`:'<span class="srOnly">Richtig</span>':`<b>${esc(missLine(q,g))}</b>`;
action=primary('advance',!a.good&&q.type==='reply'?'Nochmal antworten':'Weiter')
}else if(q.type==='order')action=`<button data-do="checkOrder" class="main ${q.order.length===q.a.length?'':'waiting'}">Prüfen</button>`;
else if(q.type==='reply'&&(q.tip||D.Encounters[g.ch]?.tip||q.hint)!==q.hint)action=btn('hint','Hinweis','quietLink');
return `<div class="footWords" role="status">${line}</div>${action}`
}
function talkAim(g,q,quiet){
const aim=q.type==='reply'?q.hint:'',fresh=!quiet&&g.aim!==aim;g.aim=aim;
return aim?`<div class="talkAim${fresh?' coming':''}">${ico('target',20)}<p><span class="srOnly">Deine Aufgabe: </span>${esc(aim)}</p></div>`:''
}
const roundKey=(g,q)=>[g.count,g.correct,g.tries-Number(!!g.answer),q.type].join('-');
function roundAsk(g,q){
const ask=q.type==='listen'&&!g.answer?'':q.hint;
return `<p class="roundHint">${q.type==='reply'?esc(q.name):esc(q.type==='order'?'Bilde den Satz':ask||'Hör zu')}</p>${roundPhrase(g,q)}<div class="reveal">${roundReveal(g,q)}</div>`
}
function roundBody(g,q,quiet){
return `${talkAim(g,q,quiet)}<div class="askZone${quiet?'':' coming'}">${roundAsk(g,q)}</div>
 <div class="replyZone${quiet?'':' coming'}">${q.type==='order'?roundWords(g,q):roundChoices(g,q)}</div>`
}
function seatQuestion(){
const g=play,q=g?.queue[0],zone=$('#screen .stageBody:not(.leaving) .askZone');if(!zone||!q)return;
if(!g.answer&&!q.reveal||q.seat===undefined){
const body=(x,answer)=>`<div class="askZone">${x.type==='speak'?speechAsk(x):(drillTypes.has(x.type)?drillAsk:roundAsk)({...g,answer},x)}</div>`;
const gap=q.type==='gap',given=q.a.length<2||q.type==='order'?['x']:q.a,tries=document.createElement('div');tries.className='askTries';
tries.innerHTML=body({...q,reveal:false})+(gap?q.a:[q.yes]).flatMap(yes=>given.filter(x=>!gap||x!==yes).map(value=>body({...q,yes,reveal:true},{good:value===yes,value}))).join('');
zone.parentElement.append(tries);translatePage();
const high=e=>e.getBoundingClientRect().height,room=high(zone),unit=zone.offsetHeight/room||1;
const line=n=>{q.line=n;tries.style.setProperty('--line',n+'px')},most=()=>Math.max(...[...tries.children].slice(1).map(high));
if(gap){line(Math.max(...[...tries.querySelectorAll('.gapLine')].map(high))*unit);const over=most()-room;if(over>0)line(q.line-over*unit)}
const [asked,...answered]=[...tries.children].map(high);
q.seat=Math.max(0,Math.min((room-asked)/2,room-Math.max(...answered)))*unit;tries.remove()
}
if(q.line)zone.style.setProperty('--line',q.line+'px');
zone.classList.add('seated');zone.style.setProperty('--seat',q.seat+'px')
}
function roundStage(g,q){
const key=roundKey(g,q),quiet=g.shown===key;g.shown=key;
const photo=q.type==='reply'?citySample(g.ch):own().name;
return `<section class="lesson night nightPage trailRound ${'is-'+q.type} ${g.answer?g.answer.good?'solved':'missed':''}" data-key="${key}" data-photo="${photo}" style="--warm:${warmth(g.combo)}">${photoShot(photo,'ask')}${roundHead(g,q)}
 <div class="stageBody">${roundBody(g,q,quiet)}</div><div class="footZone">${roundFoot(g,q)}</div></section>`
}
function moveWay(g){
const bar=$('#screen .wayLine'),box=$('#screen .trailRound');if(!bar)return;
bar.style.setProperty('--walked',(walkedNow(g)/g.count).toFixed(4));bar.setAttribute('aria-valuenow',walkedNow(g));
box?.style.setProperty('--warm',warmth(g.combo));
if(g.answer?.good){bar.classList.remove('surge');void bar.offsetWidth;bar.classList.add('surge')}
}
function paintVerdict(){
const g=play,q=g?.queue[0],box=$('#screen .trailRound');
if(!box?.querySelectorAll||!g.answer||box.dataset.key!==roundKey(g,q))return false;
box.classList.add(g.answer.good?'solved':'missed');
box.querySelector('.reveal').innerHTML=roundReveal(g,q);
if(q.type==='listen')box.querySelector('.hearStage').outerHTML=hearingView(q,g.answer);
if(q.type==='order'){q.tall=box.querySelector('.sentence').offsetHeight;box.querySelector('.replyZone').innerHTML=roundWords(g,q)}
else box.querySelectorAll('.choice[data-do]').forEach(b=>{
const state=choiceState(g,q,q.a[+b.dataset.do.split(':')[1]]);b.classList.add(state);b.disabled=true;b.insertAdjacentHTML('beforeend',verdictMark(state))
});
const foot=box.querySelector('.footZone');
foot.innerHTML=roundFoot(g,q);
moveWay(g);translatePage();
foot.querySelector('.main')?.focus({preventScroll:true});
if(g.answer.good){
const spot=q.type==='order'?box.querySelector('.sentence'):box.querySelector('.choice.right .decision');
cheer([3,5,8].includes(g.combo)?'combo':'correct',spot);
if([3,5,8].includes(g.combo)){box.classList.remove('gleam');void box.offsetWidth;box.classList.add('gleam')}
}
return true
}
function turnRound(){
const g=play,q=g?.queue[0],box=$('#screen .trailRound');
if(!box?.querySelector||!q||q.type==='speak')return false;
const old=box.querySelector('.stageBody');if(!old)return false;
const temp=document.createElement('div');temp.innerHTML=exercise();
const next=temp.querySelector('.trailRound');
if(!next||next.dataset.photo!==box.dataset.photo)return false;
if(!calm()){
const ghost=old.cloneNode(true);ghost.className='stageBody leaving';ghost.setAttribute('aria-hidden','true');ghost.inert=true;
ghost.querySelectorAll('[data-do]').forEach(b=>b.removeAttribute('data-do'));
ghost.style.top=old.offsetTop+'px';ghost.style.height=old.offsetHeight+'px';box.append(ghost);setTimeout(()=>ghost.remove(),260)
}
old.replaceWith(next.querySelector('.stageBody'));
box.querySelector('.footZone').replaceWith(next.querySelector('.footZone'));
box.querySelector('.roundHead').lastElementChild.replaceWith(next.querySelector('.roundHead').lastElementChild);
box.className=next.className;box.dataset.key=next.dataset.key;moveWay(g);
afterDraw();return true
}
function focusQuestion(){
const ask=$('#screen .trailRound .stageBody:not(.leaving) .askZone'),spot=ask?.querySelector('h1')||ask?.querySelector('.roundHint');
if(!spot)return;
spot.tabIndex=-1;spot.focus({preventScroll:true})
}
function layWord(i,add){
const g=play,q=g?.queue[0];if(!q||q.type!=='order'||g.answer)return;
if(add&&q.order.includes(i)||!add&&!q.order.includes(i))return;
const box=$('#screen .builder'),spots=new Map();
box?.querySelectorAll('.token').forEach(b=>{if(!b.classList.contains('used'))spots.set(b.textContent+b.dataset.do.split(':')[1],b.getBoundingClientRect())});
q.order=add?[...q.order,i]:q.order.filter(x=>x!==i);cue(add?'tile':'tap');
if(!box){draw();return}
box.outerHTML=roundWords(g,q);
const main=$('.footZone .main');main?.classList.toggle('waiting',q.order.length!==q.a.length);
translatePage();
if(calm())return;
const zoom=$('#phone').getBoundingClientRect().width/402||1;
all('#screen .stageBody:not(.leaving) .builder .token:not(.used)').forEach(b=>{
const was=spots.get(b.textContent+b.dataset.do.split(':')[1]);if(!was||!b.animate)return;
const now=b.getBoundingClientRect(),dx=(was.x-now.x)/zoom,dy=(was.y-now.y)/zoom;if(Math.abs(dx)+Math.abs(dy)<1)return;
b.animate([{translate:dx+'px '+dy+'px'},{translate:'0 0'}],{duration:Math.abs(dy)>30?300:200,easing:'cubic-bezier(.2,1.15,.35,1)'})
})
}
function noteAnswer(q,good,known){
const g=play,row=historyFor(today(),true);
row.combo=Math.max(row.combo||0,g.combo);
if(q.failedBefore||!findWord(q.id))return;
if(!known){row.fresh=(row.fresh||0)+1;g.fresh=(g.fresh||0)+1}
else if(good&&(known.due<=today()||known.missed)&&known.date!==today()){row.again=(row.again||0)+1}
(g.words??=new Set()).add(q.id)
}
const figure=(n,unit='',more='')=>`<b class="figure" aria-hidden="true" ${more}>${n}${unit?`<small>${unit}</small>`:''}</b>`;
const heightFigure=m=>metres(m).replace(/\s*m$/,'')+'<small>m</small>';
function endLine(g){
if(!g.passed)return 'Sechs auf Anhieb brauchst du';
const words=g.words?.size||0,parts=[];
if(g.fresh)parts.push(g.fresh===1?'1 neues Wort':g.fresh+' neue Wörter');
else if(words)parts.push(words===1?'1 Wort geübt':words+' Wörter geübt');
else if(g.spoken)parts.push(g.spoken+' gesprochen');
if(g.graded)parts.push(g.first===g.graded?'alles auf Anhieb':g.first+' von '+g.graded+' auf Anhieb');
const line=parts.join(', ')||'Runde geschafft';return line[0].toUpperCase()+line.slice(1)
}
const endWarmth=g=>!g.passed?.12:g.graded?.2+.8*Math.pow(g.first/g.graded,1.6):.7;
const endScene=(warm,low=1040)=>peakShot(peak,201,470,low,'open');
function roundEnd(){
const g=play;
if(!g)return home();
if(g.stage==='next')return endTeaser(g);
const done=g.climbed,up=g.meters,line=endLine(g);
const big=up?figure(heightFigure(done?heightAt(g.after):heightAt(g.before))):g.passed?figure('+'+g.xp,'Punkte'):figure(g.first+' von '+g.graded).replace('figure','figure wordy');
const said=up?`Du bist jetzt auf ${metres(heightAt(g.after))}. `:g.passed?`${g.xp} Punkte. `:`${g.first} von ${g.graded} auf Anhieb. `;
return `<section class="night roundEnd ${done?'settled':''}" style="--warm:${done?endWarmth(g).toFixed(2):.04}">${endScene()}
 ${top('','<span class="filler"></span>',round('endDone','close','Schliessen'))}
 <div class="endHead">${big}<p class="endLine" role="status"><span class="srOnly">${said}</span>${line}</p></div>
 <div class="endActions">${primary('endNext','Weiter')}</div></section>`
}
function firstLine(i,idx){
const pack=cat[i][Math.floor(idx/3)],k=idx%3;if(!pack)return null;
const turns=pack.core?D.Encounters[pack.ch].turns:null;
return k===0?(turns?turns[0].partner:pack.partner)[dialect]:k===1?(turns?turns[1].partner[dialect]:wordExample(pack.cards.at(-1))):(turns?turns.at(-1).partner:pack.reply)[dialect]
}
const canBlitz=()=>String(drillAction).includes('blitz');
const textRows=list=>`<div class="textRows">${list.map(([a,t])=>btn(a,t,'textRow')).join('')}</div>`;
function endTeaser(g){
const i=openRoute(),news=endNews(g),close=round('endDone','close','Schliessen');
if(g.passed===false)return `<section class="night roundEnd is-next">${peakShot(peak,268,330,880,'deep')}
 ${top('','<span class="filler"></span>',close)}<div class="nextCopy coming"><p>Gipfeltest ${levels[peak]}</p><h1>Der Weg ist jetzt bekannt.</h1>${news}</div>
 <div class="endActions two">${primary('node:'+finalIndex(),'Nochmal versuchen')}${btn(repeatCount()>=3?'review':'freshMix',repeatCount()>=3?'Zuerst wiederholen':'Zuerst üben','quietLink')}</div></section>`;
if(i<0)return endFree(g,news,close);
const idx=currentIndex(i),pack=cat[i][Math.floor(idx/3)],line=firstLine(i,idx),rise=i!==peak;
return `<section class="night roundEnd is-next">${pack?.core?photoShot(citySample(pack.ch),'deep'):peakShot(i,268,330,880,'deep')}
 ${top('','<span class="filler"></span>',close)}
 <div class="nextCopy coming"><p>${pack?esc(pack.topic):rise?'Der nächste Berg':'Jetzt fehlt nur noch der Test'}</p>
 <h1 ${line?gsw:''} style="font-size:${phraseFit(line||'Gipfeltest',{max:60,min:30,height:270})}px">${esc(holdSmall(line||'Gipfeltest'))}</h1>${news}</div>
 <div class="endActions two">${primary('walkOn',pack?rise?'Auf zur '+D.Mountains[i].peak:'Nächste Runde':'Zum Gipfeltest')}${btn('endDone','Fertig für jetzt','quietLink')}</div></section>`
}
function endFree(g,news='',close=''){
const list=[],left=questsLeft(),n=repeatCount();
if(left)list.push(['quests',left===1?'Eine Aufgabe von heute':left+' Aufgaben von heute']);
if(n>=3)list.push(['review',Math.min(8,n)+' Wörter auffrischen']);
if(canBlitz())list.push(['blitz','Schnelle Runde']);
list.push(['freshMix','Neu gemischte Runde']);
if(list.length<3)list.push(['mitreden','Ein Gespräch führen']);
return `<section class="night roundEnd is-next">${peakShot(practiceLevel(),201,300,880,'deep')}
 ${top('','<span class="filler"></span>',close)}
 <div class="nextCopy coming"><h1>Worauf hast du Lust?</h1>${textRows(list.slice(0,3))}${news}</div>
 <div class="endActions two">${btn('endDone','Fertig für jetzt','quietLink')}${levels.some((_,j)=>!levelFree(j))?btn('premium','Weiter bergauf mit Premium','quietLink'):''}</div></section>`
}
function endNews(g){
const m=(g.extras||[]).filter(x=>x.type!=='goal').sort((a,b)=>momentRank[a.type]-momentRank[b.type])[0];
if(m?.type==='pin'){const a=earnedList().find(x=>x[6]===m.ids[0]);if(a)return btn('earnInfo:'+earnedList().findIndex(x=>x[6]===a[6]),'Neuer Erfolg: '+a[0],'newsLine')}
if(m?.type==='day')return btn('tag',countDays(m.to)+' in Folge','newsLine');
if(m?.type==='quests')return btn('quests','Alle Aufgaben erledigt','newsLine');
if(m?.type==='stage')return btn('etappen','Etappe geschafft','newsLine');
if(m?.type==='rest')return '';
if(!g.news&&questNews.length)g.news=questNews.splice(0).at(-1);
return g.news?btn('quests','Aufgabe erledigt: '+g.news,'newsLine'):''
}
let endRun=0;
function playEnd(){
const g=play,page=$('.roundEnd');if(!g||g.stage==='next'||g.climbed||!page?.querySelector)return;
const run=++endRun,here=()=>run===endRun&&place==='ende'&&!g.climbed,el=page.querySelector('.figure'),warm=endWarmth(g).toFixed(2);
g.settle=()=>{g.climbed=true;endRun++;if(place==='ende'&&g.stage!=='next')draw()};
if(calm()){g.climbed=true;page.classList.add('settled');page.style.setProperty('--warm',warm);if(g.meters)el.innerHTML=heightFigure(heightAt(g.after));cue(!g.passed?'rest':g.meters?'height':'round');return}
const arrive=()=>{
if(!here())return;page.classList.add('arrived');
if(!g.passed)cue('rest');else if(g.meters)cue('height');else buzz('success');
setTimeout(()=>{if(here())g.climbed=true},700)
};
setTimeout(()=>{if(here())page.style.setProperty('--warm',warm)},450);
if(!g.passed){setTimeout(arrive,700);return}
const from=g.meters?heightAt(g.before):0,to=g.meters?heightAt(g.after):g.xp,range=Math.max(1,to-from),ms=clamp(range*150,900,1700),begin=performance.now()+420;
const beats=clamp(range,4,9);let shown=from,beat=0;
const write=v=>{el.innerHTML=g.meters?heightFigure(v):'+'+v+'<small>Punkte</small>'};write(from);
const frame=now=>{
if(!here()||!el.isConnected)return;
const t=clamp((now-begin)/ms,0,1),k=1-Math.pow(1-t,1.7),v=Math.round(from+(to-from)*k),b=Math.floor(k*beats);
if(v!==shown){shown=v;write(v)}
if(b>beat){beat=b;cue('step',{volume:.5+.5*k,rate:.92+.26*k})}
if(t<1)requestAnimationFrame(frame);else arrive()
};
requestAnimationFrame(frame)
}
function endNext(){
const g=play;if(!g)return go('start',false);
g.climbed=true;endRun++;g.stage='next';
if(!openMoments('ende')){cue('whoosh');draw()}
}
let moment=null,momentRun=0;
const weekSpot=d=>(d+3)%7,dayShort=['Mo','Di','Mi','Do','Fr','Sa','So'];
const fireAt=[201,520];
const ridgeWidth=[66,57,55,64,55,30];
const nightShot=(i=peak)=>peakShot(i,fireAt[0],fireAt[1],890,'atNight','fire').replace('style="',`style="--ridge:${ridgeWidth[i]}deg;`);
const ridgeFires=[
[[.47,.475],[.72,.462],[.79,.52],[.52,.70],[.68,.72]],
[[.47,.40],[.69,.385],[.42,.50],[.74,.50],[.60,.62]],
[[.36,.33],[.75,.34],[.25,.42],[.62,.45],[.40,.52]],
[[.28,.27],[.49,.27],[.22,.36],[.55,.36],[.40,.48]],
[[.47,.37],[.68,.35],[.42,.47],[.74,.47],[.57,.55]],
[[.31,.55],[.52,.56],[.27,.68],[.58,.68],[.42,.72]]
];
function ridgeSpot(n){
const p=D.Mountains[peak],[fx,fy]=ridgeFires[peak][n],y=onPage(fireAt[1]),w=shotWidth(peak,fireAt[0],y,onPage(890));
return [fireAt[0]+(fx-p.x)*w,y+(fy-p.y)*w/p.ratio]
}
function summitFire(box,fx,{size=34,heat=.1,embers=1}={}){
const shot=box.querySelector('.peakShot'),fire=mountainFire({x:fireAt[0],y:onPage(fireAt[1])+3,size,heat,embers,tall:.7});
fire.shine=v=>shot?.style.setProperty('--fire',v.toFixed(3));return fire
}
function rollNumber(from,to){
const size=String(to).length>2?150:String(to).length>1?190:214;
return `<div class="rollNum" style="--size:${size}px" aria-hidden="true"><span class="old">${from}</span><span class="new">${to}</span></div>`
}
const feierFoot=(text='Weiter',more='')=>`<div class="feierFoot">${primary('momentNext',text)}${more}</div>`;
const feierBox=(type,scene,copy,foot=feierFoot(),warm=0,stages=1)=>`<section class="night feier feier-${type} ${moment.settled||calm()?'settled':''}" data-moment="${type}" data-warm="${warm}" style="--warm:${calm()?warm:0}">${scene}${stages>1?'<canvas class="fxStage over" aria-hidden="true"></canvas>':''}<canvas class="fxStage near" aria-hidden="true"></canvas>${copy}${foot}</section>`;
const daysHead=n=>n===1?'Tag in Folge':'Tage in Folge';
const feierViews={
day(m){
const s=streakInfo(),line=m.milestone?m.to>=365?'Ein ganzes Jahr am Berg':'Dein Feuer ist weit zu sehen':m.back?`Dein Rekord von ${s.best} Tagen bleibt`:'';
const head=m.back?'Schön, bist du wieder da':m.to===1?'Dein erstes Feuer brennt':daysHead(m.to);
return feierBox('day',nightShot(),`<div class="feierTop">${rollNumber(Math.max(0,m.from),m.to)}<h1 role="status">${m.to>1?`<span class="srOnly">${m.to} </span>`:''}${head}</h1>${line?`<p>${line}</p>`:''}</div>`,feierFoot(),0,m.milestone&&m.to>=100?2:1)
},
rest(m){
const s=streakInfo();
return feierBox('rest',nightShot(),`<div class="feierTop">${rollNumber(s.now,s.now)}<h1 role="status"><span class="srOnly">${s.now} </span>${daysHead(s.now)}</h1><p>${m.days>1?'Zwei Ruhetage haben deine Serie gehalten':'Gestern war Ruhetag, deine Serie bleibt'}</p></div>`)
},
goal(m){
const n=m.minutes||questMinutes();
return feierBox('goal',peakShot(peak,201,500,890,'open'),`<div class="feierTop">${figure(n,'Min.',`data-count="${n}" data-unit="Min."`)}<h1 role="status">Tagesziel erreicht</h1></div>`,feierFoot(),1)
},
quests(m){
return feierBox('quests',placeShot(cityPhoto(),'open'),`<div class="feierTop">${figure('3 von 3').replace('figure','figure wordy')}<h1 role="status">Alle Aufgaben erledigt</h1><p>+${m.points} Punkte</p></div>`,feierFoot(),.8)
},
pin(m){
const list=earnedList(),a=m.ids.map(id=>list.find(x=>x[6]===id)).filter(Boolean),one=a[0];
if(!one)return home();
return feierBox('pin',pinScene(one),`<div class="feierTop">${pinFigure(one)}<h1 role="status">${pinLine(one)}</h1>${a.length>1?`<p>${a.length===2?'Und noch ein Erfolg':`Und noch ${a.length-1} Erfolge`}</p>`:''}</div>`,feierFoot('Weiter',btn('medals','Alle Erfolge','quietLink')),.7)
},
stage(m){
const unit=cat[m.level][m.index],p=D.Mountains[m.level];
return feierBox('stage',peakShot(m.level,201,500,890,'open'),`<div class="feierTop">${figure('Etappe '+(m.index+1)).replace('figure','figure wordy')}<h1 role="status"><span class="srOnly">Etappe ${m.index+1} </span>geschafft</h1><p>${esc(unit?.topic||p.peak)}</p></div>`,feierFoot(),.9)
},
summit(m){
const p=D.Mountains[m.level];
return feierBox('summit',peakShot(m.level,201,430,874,'atNight'),`<div class="summitFlag" aria-hidden="true" style="top:${onPage(430)-124}px"><svg viewBox="0 0 90 130"><path d="M12 128V8" stroke="#f2f5f7" stroke-width="4" stroke-linecap="round"/><g class="hoist"><path class="cloth" d="M14 10H76Q70 32 76 54H14Z" fill="#e5262d"/><path d="M39.500 17h11v9.500H60v11h-9.500V47h-11v-9.500H30v-11h9.500Z" fill="#fff"/></g></svg></div>
  <div class="feierLow"><h1 role="status">${p.peak}</h1><b class="feierHuge gold" data-count="${p.height}" data-metres="1">${metres(p.height)}</b><p>${levels[m.level]} ist geschafft. Du stehst oben.</p></div>`,feierFoot('Weiter',btn('pruefung','Stufentest ansehen','quietLink')))
},
border(m){
const here=D.Mountains[m.level],last=D.Mountains.at(-1);
return feierBox('border',peakShot(Math.min(5,m.level+1),232,300,880,'deep'),`<div class="feierLow"><b class="figure">${heightFigure(here.height)}</b><h1>gratis geschafft</h1><p>Mit Premium geht es weiter bis ${metres(last.height)}.</p></div>`,
`<div class="feierFoot pair">${btn('momentNext','Weiter gratis üben','main')}${btn('premium','Premium ansehen','main')}</div>`)
}
};
function celebration(){
if(!moment){place='start';return home()}
return feierViews[moment.type](moment)
}
function playMoment(){
const m=moment,box=$('.feier');if(!m||!box?.querySelector||m.played)return;
m.played=true;const run=++momentRun,here=()=>run===momentRun&&place==='feier'&&moment===m;
const after=(ms,f)=>calm()?0:setTimeout(()=>{if(here())f()},ms);
const fx=fxOn(box.querySelector('.fxStage.near'),m.type==='summit'?.13:0),still=calm();
const huge=box.querySelector('[data-count]');
after(260,()=>box.style.setProperty('--warm',box.dataset.warm));
if(huge&&!still){
const to=+huge.dataset.count,f=v=>huge.dataset.metres?metres(v):String(v),small=huge.dataset.unit?`<small>${huge.dataset.unit}</small>`:'';
countUp(huge,0,to,{ms:m.type==='summit'?1500:1100,delay:m.type==='summit'?500:300,format:f,small,tick:(v,k)=>{if(Math.floor(k*9)!==Math.floor((huge.lastK||0)*9))cue('tick',{volume:.5,rate:.9+k*.35,silent:true});huge.lastK=k}})
}
if(m.type==='day'){
const size=30+Math.min(14,m.to*.4);
if(still){fxStill(fx,summitFire(box,fx,{size,heat:1}));cue('goal');return}
const fire=fxAdd(fx,summitFire(box,fx,{size,heat:m.from?.16:.02}));cue('whoosh',{volume:.5});
after(360,()=>{fire.goal=1.7;cue('ignite')});after(1150,()=>{fire.goal=1});
if(m.milestone){
const n=Math.max(2,Math.min(5,streakSteps.indexOf(lastStep(m.to))+1));
for(let i=0;i<n;i++)after(1500+i*240,()=>{const [x,y]=ridgeSpot(i);if(x>8&&x<394)fxAdd(fx,mountainFire({x,y,size:5.5,heat:.95,embers:0,tall:.5}));cue('step',{rate:1+i*.08})});
after(1700+n*240,()=>cue('goal'));
if(m.to>=100)after(2200+n*240,()=>fxAdd(fxOn(box.querySelector('.fxStage.over'),.13),firstOfAugust({count:m.to>=365?14:8,far:true})))
}
}else if(m.type==='rest'){
cue('rest');const fire=summitFire(box,fx,{size:26,heat:.45,embers:.4});
if(still)fxStill(fx,fire);else{fxAdd(fx,fire);fxAdd(fx,snowFall(34))}
}else if(m.type==='goal'){cue('goal')}
else if(m.type==='quests'){for(let i=0;i<3;i++)after(200+i*200,()=>cue('tick',{rate:1+i*.12}));after(860,()=>cue('task'));if(still)cue('task')}
else if(m.type==='pin'){after(380,()=>cue('unlock'));if(still)cue('unlock')}
else if(m.type==='stage'){after(420,()=>cue('stage'));if(still)cue('stage')}
else if(m.type==='summit'){
cue('summit');
if(still)fxStill(fx,firstOfAugust({count:5,sound:false,low:.5}),1.35);
else{after(700,()=>fxAdd(fx,firstOfAugust({count:14,low:.5})));after(6400,()=>fxAdd(fx,firstOfAugust({count:9,low:.5})))}
}else if(m.type==='border')cue('rest',{volume:.7})
}
function snowFall(n){
const flakes=Array.from({length:n},()=>({x:between(0,402),y:between(-20,874),v:between(14,34),s:between(1,2.6),t:between(0,6)}));
return {step(dt,s){for(const f of flakes){f.t+=dt;f.y+=f.v*dt;f.x+=Math.sin(f.t)*8*dt;if(f.y>s.h+5){f.y=-5;f.x=between(0,402)}}},draw(c){c.fillStyle='#fff';for(const f of flakes){c.globalAlpha=.28+f.s*.16;c.beginPath();c.arc(f.x,f.y,f.s,0,7);c.fill()}c.globalAlpha=1}}
}
function momentNext(){
const last=moment;momentRun++;moment=null;dropStaleMoments();
if(last?.type==='rest')rememberRest();
if(moments.length&&--momentTotal>0){moment=moments.shift();cue('whoosh',{volume:.6});draw();return}
if(momentBack==='ende'&&play){play.stage='next';place='ende';cue('whoosh');draw();return}
go(restingPlaces.includes(momentBack)?momentBack:'start',false)
}
let calMonth=null,calDay=null;
function rememberRest(){const b=book();b.restSeen=today();persist()}
function restNews(){
const s=streakInfo(),b=book(),fresh=[...s.rested].filter(d=>d>(b.restSeen??-1)&&d>=today()-2);
if(!s.now||s.done||!fresh.length||!s.rested.has(today()-1))return;
queueMoment({type:'rest',days:fresh.length})
}
const monthOf=d=>{const x=new Date(d*864e5);return x.getUTCFullYear()*12+x.getUTCMonth()};
function shareOf(d){
if(typeof goalShare==='function'){const v=goalShare(d);if(v>0||!book().days[d])return clamp(v,0,1);return .12}
return book().days[d]?1:0
}
function monthGrid(){
const t=today(),mon=calMonth??monthOf(t),first=Date.UTC(Math.floor(mon/12),mon%12,1)/864e5,len=Date.UTC(Math.floor(mon/12),mon%12+1,1)/864e5-first,s=streakInfo(),b=book();
const known=Object.keys(b.days).map(Number),least=known.length?monthOf(Math.min(...known)):monthOf(t);
const name=new Date(first*864e5).toLocaleDateString('de-CH',{month:'long',year:'numeric',timeZone:'UTC'});
const ring=d=>{const v=shareOf(d);return `<svg viewBox="0 0 44 44" aria-hidden="true"><circle class="rail" cx="22" cy="22" r="18.500"/>${v?`<circle class="run" cx="22" cy="22" r="18.500" pathLength="1" stroke-dasharray="${v} 1" transform="rotate(-90 22 22)"/>`:''}</svg>`};
const cells=Array.from({length:len},(_,i)=>{
const d=first+i,on=!!b.days[d],rest=s.rested.has(d),cls=(on?'on ':'')+(rest?'rest ':'')+(d===t?'now ':'')+(d>t?'ahead ':'')+(calDay===d?'picked':'');
const label=dayName(d)+(on?', '+countRounds(b.days[d]):rest?', Ruhetag':'');
return `<button data-do="calDay:${d}" class="${cls}" ${d>t?'disabled':''} aria-label="${label}" ${i?'':`style="grid-column:${weekSpot(first)+1}"`}>${d>t?'':ring(d)}<span>${i+1}</span></button>`}).join('');
const p=calDay;let read='';
if(p!==null&&monthOf(p)===mon){const min=typeof studyMinutes==='function'?studyMinutes(p):0;read=dayName(p)+', '+(b.days[p]?countRounds(b.days[p])+(min?' in '+(min===1?'1 Minute':min+' Minuten'):''):s.rested.has(p)?'Ruhetag':'keine Runde')}
return `<div class="monthBox"><div class="row monthHead">${mon>least?round('calMove:-1','back','Vorheriger Monat'):'<span class="filler"></span>'}<h2>${name}</h2>${mon<monthOf(t)?round('calMove:1','next','Nächster Monat'):'<span class="filler"></span>'}</div>
 <div class="monthNames" aria-hidden="true">${dayShort.map(d=>`<span>${d}</span>`).join('')}</div><div class="monthDays">${cells}</div><p class="monthRead" role="status">${read}</p></div>`
}
function milestoneLine(s){
const at=streakSteps.findIndex(n=>n>s.now),i=clamp(at<0?streakSteps.length:at,0,streakSteps.length-4),show=streakSteps.slice(i,i+4);
const k=show.findIndex(n=>s.now<n),from=k>0?show[k-1]:lastStep(Math.min(s.now,show[0]-1)),share=k<0?1:(k+(s.now-from)/(show[k]-from))/4;
return `<div class="milestones" role="img" aria-label="Nächster Meilenstein nach ${s.next} Tagen"><div class="wayLine" style="--walked:${Math.max(share,.012).toFixed(3)}"><i></i></div><div class="stepNumbers">${show.map(n=>`<span class="${n<=s.now?'got':n===s.next?'aim':''}">${n}</span>`).join('')}</div></div>`
}
function streakPage(){
const s=streakInfo(),size=String(s.now).length>2?150:String(s.now).length>1?190:214,rests=s.rest===1?'1 Ruhetag':s.rest+' Ruhetage';
const lead=s.now?`<b class="streakNow" style="font-size:${size}px" aria-hidden="true">${s.now}</b><h1><span class="srOnly">${s.now} </span>${daysHead(s.now)}</h1>`:`<h1 class="unlit">${s.best?'Zeit für ein neues Feuer':'Dein erstes Feuer wartet'}</h1>`;
return `<section class="night streakPage" >${nightShot()}<canvas class="fxStage" aria-hidden="true"></canvas>
 <div class="scroll streakScroll"><div class="streakHero">${lead}${btn('restInfo',s.best>s.now?`Rekord ${countDays(s.best)}, ${rests}`:rests,'quietLink restLink')}${milestoneLine(s)}</div>
 <div class="streakMonth">${monthGrid()}</div></div>
 ${top('',btn('medals','Erfolge','quietLink'),round('back','back','Zurück'))}
 <div class="streakFoot">${s.done?btn('quests',questsLeft()?'Aufgaben von heute':'Heute alles erledigt','main'):primary('walkOn',s.now?'Heute weiter':'Feuer anzünden')}</div></section>`
}
function playStreak(){
const box=$('.streakPage');if(!box?.querySelector)return;
const s=streakInfo(),fx=fxOn(box.querySelector('.fxStage'));if(!fx)return;
const fire=summitFire(box,fx,{size:30+Math.min(14,s.now*.4),heat:.1,embers:s.done?1:.35}),goal=s.done?1:s.now?.4:.1;
if(calm()){fire.heat=fire.goal=goal;fxStill(fx,fire);return}
fire.goal=goal;fxAdd(fx,fire);
const roll=box.querySelector('.streakScroll');roll?.addEventListener('scroll',()=>{box.style.setProperty('--rolled',clamp(roll.scrollTop/330,0,1).toFixed(3))},{passive:true})
}
function sparkAction(a,arg,i){
if(place==='spiel'&&(a==='word'||a==='unword')){layWord(i,a==='word');return true}
switch(a){
case 'endNext':endNext();return true;
case 'endDone':endRun++;if(play)play.climbed=true;if(play&&play.stage!=='next'&&openMoments('start'))return true;trail=[];go('start',false);return true;
case 'momentNext':momentNext();return true;
case 'walkOn':dismiss();if(!walkOn())practiseAgain();return true;
case 'calMove':calMonth=(calMonth??monthOf(today()))+i;calDay=null;swapMonth();cue('flip');return true;
case 'calDay':calDay=calDay===i?null:i;swapMonth();cue('select');return true;
case 'restInfo':restSheet();return true;
}
return false
}
function swapMonth(){const box=$('.monthBox');if(!box){draw();return}box.outerHTML=monthGrid();translatePage()}
function restSheet(){
const s=streakInfo();
sheet(s.rest===1?'1 Ruhetag':s.rest+' Ruhetage',`<div class="restSheet"><p>Verpasst du einen Tag, springt ein Ruhetag ein. Deine Serie läuft weiter.</p><p>Sieben Lerntage in Folge bringen einen neuen, höchstens zwei auf Vorrat.</p>${s.rest===restMax?'':`<p><b>${s.toRest===1?'Noch 1 Lerntag bis zum nächsten':'Noch '+s.toRest+' Lerntage bis zum nächsten'}</b></p>`}</div>${primary('dismiss','Alles klar')}`)
}
let sparkReady=false,lastPlace='';
function bindSpark(){
if(!globalThis.requestAnimationFrame)return;
if(lastPlace!==place){const left=fxStages.get($('#fx'));if(left)left.list=[];lastPlace=place}
if(place==='ende')playEnd();else endRun++;
if(place==='feier')playMoment();else momentRun++;
if(place==='tag')playStreak();else{calMonth=calDay=null}
if(place==='spiel'){const q=play?.queue[0];seatQuestion();if(q?.type==='listen'&&q.sound&&!q.heard&&!play.answer&&!muted){q.heard=true;setTimeout(()=>{if(place==='spiel'&&play?.queue[0]===q&&!play.answer)playQuestion(q)},340)}}
if(place==='start'&&mem.onboarded)restNews();
if(moments.length&&restingPlaces.includes(place)&&!$('#overlay').childElementCount){const at=place;queueMicrotask(()=>{if(place===at&&moments.length&&!$('#overlay').childElementCount)openMoments(at)})}
if(sparkReady||!globalThis.window?.addEventListener)return;
sparkReady=true;loadCues();
if(hasNative())setTimeout(()=>{if(!document.hidden)wakeCues()},1200);
for(const type of ['pointerdown','touchend','keydown'])window.addEventListener(type,wakeCues,{capture:true,passive:true});
let before=0;
window.addEventListener('click',()=>{before=cueCount},{capture:true});
window.addEventListener('click',e=>{if(e.target.closest?.('button[data-do],a[href]')&&cueCount===before)cue('tap')});
window.addEventListener('pointerdown',e=>{
const b=e.target.closest?.('.trailRound .choice');if(!b)return;
const r=b.getBoundingClientRect(),z=r.width/(b.offsetWidth||r.width);
b.style.setProperty('--tx',(e.clientX-r.x)/z+'px');b.style.setProperty('--ty',(e.clientY-r.y)/z+'px')
},{passive:true});
window.addEventListener('pointerdown',()=>$('#phone')?.classList.remove('keys'),{passive:true});
window.addEventListener('click',e=>{if(place==='ende'&&play&&!play.climbed&&e.target.closest?.('.roundEnd')&&!e.target.closest('button'))play.settle?.()});
window.addEventListener('keydown',e=>{
$('#phone')?.classList.add('keys');
if((place==='ende'||place==='feier')&&e.key==='Enter'&&!e.repeat&&!$('#overlay').childElementCount&&!document.activeElement?.closest?.('button')){const b=$('#screen .main');if(b){e.preventDefault();b.click()}return}
if(place!=='spiel'||!play||$('#overlay').childElementCount||e.metaKey||e.ctrlKey||e.altKey||e.repeat||/^(INPUT|TEXTAREA)$/.test(document.activeElement?.tagName))return;
const n=Number(e.key);
if(n>=1&&n<=9){const list=all(play.queue[0]?.type==='order'?'#screen .parts .token:not(:disabled)':'#screen .choice:not(:disabled)');if(list[n-1]){e.preventDefault();list[n-1].click()}}
else if(e.key==='Enter'&&!document.activeElement?.closest?.('button')){const b=$('#screen .footZone .main');if(b){e.preventDefault();b.click()}}
else if(e.key==='Backspace'&&play.queue[0]?.type==='order'){const last=all('#screen .sentence .token:not(:disabled)').at(-1);if(last){e.preventDefault();last.click()}}
})
}
const reviewedPicks=new Map('a1-kurs 6 8|a1-wohnen 8 6|a1-familie 2 a1-haben:4|a1-freizeit 6 6|a1-woche 2 a1-kurs:4|a1-elf 4 2|a1-franken 8 8|a1-uhr 0 8|a1-januar 2 6|a1-juli 4 4|a1-termin 4 4|a1-vom-bett 6 4|a1-laeden 6 6|a1-obst 6 6|a1-gemuese 0 2|a1-vorrat 0 a1-laeden:6|a1-getraenke 4 a1-laeden:6|a1-essen 0 4|a1-tisch 0 8|a1-abschmecken 6 6|a1-kleider 6 6|a1-farben 0 6|a1-anprobe 0 4|a1-wohnung 0 8|a1-moebel 0 8|a1-daheim 2 8|a1-suchen 0 6|a1-wegbeschreibung 0 0|a1-haltestelle 0 8|a1-gleis 2 8|a1-schule 8 6|a1-sprache 0 8|a1-fragen 6 4|a1-dinge 6 6|a1-helfen 4 6|a1-paket 4 0|a1-anruf 0 0|a1-koerper 6 8|a1-krank 4 a1-praxis:2|a1-praxis 4 4|a1-wetter 2 a1-ausflug:4|a1-ferien 6 8|a1-ausflug 2 8|a1-tiere 4 4|a1-sport 4 8|a1-bitte 0 a1-praxis:2|a1-zusammen 0 8|a1-laune 2 6|a1-fest 2 a1-wegbeschreibung:4|a1-einladen 8 2|a1-sein 8 6|a1-haben 6 8|a1-zweistellig 0 6|a1-verlaufen 2 a1-wegbeschreibung:4|a2-nachbarn 0 a2-wg:8|a2-inserat 6 a2-zuegeln:8|a2-wg 4 2|a2-zuegeln 4 8|a2-gemeinde 4 2|a2-formular 4 a2-bank:4|a2-bank 2 4|a2-bargeld 4 8|a2-rechnung 4 8|a2-defekt 6 6|a2-morgen 2 8|a2-hausputz 8 6|a2-abfall 0 4|a2-waesche 0 0|a2-rezept 0 4|a2-baeckerei 4 6|a2-theke 2 8|a2-kasse 4 0|a2-umtausch 0 6|a2-lokal 6 6|a2-billett 6 2|a2-verbindung 2 a2-unterkunft:6|a2-unterwegs 0 a2-hausputz:6|a2-auto 0 8|a2-taxi 6 4|a2-hotel 2 6|a2-unterkunft 4 6|a2-flug 4 2|a2-stadt 6 8|a2-wolken 0 6|a2-beruf 0 0|a2-team 8 8|a2-erklaeren 0 a2-buero:6|a2-mail 6 6|a2-buero 0 0|a2-mittag 4 6|a2-arbeitszeit 4 4|a2-kita 2 4|a2-eltern 4 a2-ueben:4|a2-ueben 4 8|a2-handy 0 8|a2-internet 2 6|a2-apotheke 2 4|a2-coiffeur 8 8|a2-training 2 4|a2-kino 6 2|a2-abmachen 4 0|a2-absage 6 a2-internet:6|a2-missverstaendnis 2 a2-abmachen:4|a2-gestern 4 a2-kino:0|b1-abgabe 2 6|b1-tausch 6 2|b1-kurs 8 8|b1-badi 0 6|b1-verlust 2 8|b1-flick 6 8|b1-waschkueche 0 2|b1-ausflug 6 8|b1-bibliothek 4 4|b1-garten 6 4|b1-zugersatz 2 4|b1-altglas 8 6|b1-flohmi 0 2|b1-einzug 2 6|b1-aushilfe 2 b1-museum:6|b1-hund 6 b1-kuchen:4|b1-berg 0 0|b1-schnee 2 8|b1-museum 2 6|b1-kuchen 2 4|b1-tanz 4 4|b1-konzert 4 6|b1-camping 2 8|b1-brille 6 4|b1-kindergeburtstag 2 6|b1-nachtzug 0 6|b1-zopf 6 8|b1-zmittag 4 6|b1-abstimmen 0 4|b1-gepaeck 2 4|b1-heben 6 8|b1-zange 6 8|b1-zuelose 6 0|b1-finken 0 6|b1-apfel 0 8|b1-flaesche 6 4|b1-schnuppertag 8 0|b1-berufsschule 0 4|b1-druckerei 4 2|b1-halle 0 b1-druckerei:2|b1-hauswart 0 4|b1-blumen 6 4|b1-radweg 0 b1-badi:6|b1-baeder 4 8|b1-wald 2 0|b1-porto 2 8|b1-schulweg 0 b1-berufsschule:4|b1-hof 4 6|b1-aufraeumen 0 6|b1-troedel 4 0|b1-waggon 0 2|b1-klima 4 4|b2-offerte 2 b2-strom:2|b2-ruhe 2 b2-gv:6|b2-gv 0 8|b2-schnupper 0 2|b2-fund 4 0|b2-einwand 2 8|b2-weiterbildung 4 6|b2-betreuung 0 8|b2-abo 2 6|b2-schaden 4 b2-veloabo:8|b2-geld 2 8|b2-stellensuche 2 4|b2-einarbeitung 6 6|b2-probe 2 4|b2-abo-wechsel 4 b2-bergbeiz:4|b2-winter 8 b2-zeitung:6|b2-keller 0 6|b2-moebel 4 0|b2-zeitung 2 6|b2-mediation 2 b2-tandem:8|b2-reparatur 2 2|b2-kurier 6 0|b2-referenz 6 6|b2-schneiderei 0 6|b2-gemeinde 2 8|b2-sport 2 8|b2-homeoffice 0 4|b2-strom 0 0|b2-veloabo 8 8|b2-tandem 0 0|b2-bildungsbericht 2 0|b2-uek 0 8|b2-wechsel 8 0|b2-rapport 0 b2-probe:4|b2-servieren 0 b2-zmittagstisch:8|b2-storen 2 b2-strom:2|b2-veranstaltung 2 8|b2-radio 4 8|b2-archiv 0 0|b2-parkkarte 0 b2-jass:6|b2-umleitung 4 4|b2-rahmen 6 0|b2-einpacken 0 b2-moebel:0|b2-buehne 0 4|b2-unterbruch 6 b2-einwand:0|b2-nachbarschaft 6 6|b2-train 4 8|b2-jass 0 6|b2-zmittagstisch 0 8|b2-bergbeiz 4 b2-umleitung:4|b2-ehrung 0 8|b2-kino 4 8|c1-vorbehalt 0 c1-verteilen:0|c1-hoerensagen 0 c1-podium:6|c1-begriff 0 c1-mietraum:6|c1-rueckhalt 6 c1-kosten:2|c1-entgegen 2 c1-bild:2|c1-vertraulich 4 c1-moral:0|c1-mehrheit 2 c1-mitfahrt:6|c1-planung 0 c1-handlung:4|c1-folge 8 c1-geschichte:4|c1-beschwerde 2 c1-absprache:2|c1-absprache 6 c1-netz:8|c1-weitergeben 4 0|c1-mildern 4 c1-mitfahrt:0|c1-zwischenfall 6 c1-sprache:4|c1-netz 4 c1-angebote:8|c1-fahrdienst 8 c1-kosten:2|c1-deeskalieren 8 c1-rechtzeitig:4|c1-reaktion 6 c1-mietraum:0|c1-hinweis 6 c1-beschwerde:8|c1-weiter 4 c1-bild:0|c1-rechtzeitig 4 c1-leser:0|c1-waegen 8 c1-moral:6|c1-podium 2 c1-kosten:0|c1-freiwillig 2 c1-indirekt:4|c1-verteilen 2 c1-netz:4|c1-alternative 8 c1-geschichte:2|c1-einspringen 8 c1-pilot:0|c1-kosten 2 c1-umbau:2|c1-grenze 2 c1-perspektive:6|c1-hochdeutsch 2 c1-planung:0|c1-indirekt 2 c1-standpunkt:6|c1-bild 2 c1-vertretung:2|c1-frage 6 c1-moral:0|c1-beraten 6 c1-bild:2|c1-perspektive 6 c1-absprache:6|c1-leser 0 c1-fahrdienst:8|c1-angebote 8 c1-rechtzeitig:2|c1-sprache 2 c1-alternative:8|c1-fragen 6 c1-zwischenfall:2|c1-umbau 4 c1-indirekt:2|c1-geschichte 2 c1-umbau:4|c1-vertretung 2 c1-sprache:2|c1-vorschuss 6 c1-grenze:8|c1-revision 6 c1-weiter:8|c1-pilot 0 c1-mietraum:8|c1-handlung 8 c1-waegen:2|c1-zusage 0 c1-bild:0|c1-mitfahrt 6 c1-podium:4|c1-nachbesprechung 8 c1-mitfahrt:8|c1-mietraum 0 c1-revision:2|c1-moral 6 c1-planung:2|c1-standpunkt 6 c1-kosten:8|c2-umweg 6 c2-telefon:8|c2-unterton 6 c2-chabis:0|c2-doppelsinn 6 c2-preis:4|c2-puenktlich - c2-schnitt:4|c2-zitat 2 c2-smalltalk:4|c2-absicht 6 c2-vermutung:2|c2-vermutung 2 c2-stets:8|c2-absage 4 c2-auswahl:8|c2-tiefstapeln 4 c2-berichtigen:2|c2-umdeuten 4 c2-auswahl:2|c2-protest 4 c2-umweg:2|c2-zaun 0 c2-bestellung:2|c2-nur 8 c2-preis:4|c2-eh 6 c2-korrigieren:4|c2-antwort 2 c2-umkehr:2|c2-freitag 6 c2-chabis:0|c2-ablehnung 2 c2-selbst:8|c2-wortlaut 4 c2-stets:8|c2-gestuerm 8 c2-umweg:2|c2-auswahl 8 c2-telefon:8|c2-chabis 2 c2-nahe:6|c2-smalltalk 0 c2-selbst:8|c2-nachsatz 4 c2-vermutung:2|c2-zuerst 0 c2-vielleicht:0|c2-fremdworte 4 c2-perspektive:0|c2-schnitt 4 c2-vermutung:2|c2-geschenkt 2 c2-berichtigen:2|c2-wahl 4 c2-korrigieren:4|c2-kollege 4 c2-auswahl:8|c2-zumuten 8 c2-umkehr:2|c2-gell 8 c2-chabis:0|c2-ja 6 c2-bestellung:2|c2-halt 2 c2-auswahl:8|c2-stets 8 c2-telefon:8|c2-scho 8 c2-korrigieren:4|c2-erst 8 c2-nachsatz:6|c2-nahe 4 c2-umweg:2|c2-vertagen 0 c2-smalltalk:4|c2-selbst 8 c2-preis:4|c2-preis 4 c2-nahe:6|c2-absichern 2 c2-nachsatz:6|c2-vielleicht 2 c2-stets:8|c2-glaube 2 c2-selbst:8|c2-perspektive 2 c2-vermutung:2|c2-telefon 0 c2-auswahl:8|c2-korrigieren 4 c2-chabis:0|c2-frageform 2 c2-bestellung:2|c2-berichtigen 2 c2-smalltalk:4|c2-bestellung 2 c2-nachsatz:6|c2-fair 6 c2-chabis:0|c2-umkehr 8 c2-bestellung:2|c2-abgang 4 c2-telefon:8|a2-maerkli 0 6|a2-stiegenhaus 8 6|a2-paeckli 4 a2-kafi:0|a2-rutschbahn 4 a2-kontrolle:6|a2-kafi 8 a2-stiegenhaus:0|a2-kontrolle 0 a2-kafi:4|b1-zahnarzt 0 8|b1-sturz 0 b1-zahnarzt:8|b1-roeschti 0 b1-sturz:0|b1-fondue 2 6|b1-grill 8 b1-fondue:6|b1-erschtauguscht 2 8|b1-samichlaus 8 b1-grill:2|b1-guetzli 6 8|b1-fasnacht 8 2|b1-chilbi 2 8|b1-gwitter 0 8|b1-naebel 2 b1-guetzli:6|b1-glatteis 0 b1-chilbi:4|b1-ruggewee 6 b1-fasnacht:2|b1-heuschnuppe 8 b1-roeschti:4|b1-schlaaflos 8 b1-fondue:0|b1-chindheit 0 6|b1-gliiche 8 4|b1-date 0 b1-glatteis:6|b1-naeie 8 6|b1-aabrennt 8 b1-date:6|b1-panne 6 8|b1-match 8 8|b1-piste 2 b1-heuschnuppe:2|b1-hoeheweg 8 b1-match:4|b1-pilz 0 b1-panne:4|b1-bettzit 4 b1-piste:6|b1-laptop 2 b1-pilz:0|b1-sparen 6 b1-bettzit:4|b1-metzg 0 6|b1-alp 2 8|b1-fruehligsputz 4 b1-alp:6|b2-krankekasse 8 b2-gletscher:2|b2-stuere 2 b2-biine:0|b2-spital 2 b2-stuere:6|b2-hypothek 6 b2-foehn:2|b2-abstimmig 4 b2-band:4|b2-iibuergerig 8 b2-striiche:6|b2-militaer 4 b2-hochsig:0|b2-lohngspraech 8 b2-chlaettere:8|b2-chuendige 8 b2-wiilaeset:2|b2-videocall 8 b2-heue:4|b2-band 8 b2-buess:6|b2-zuegnis 4 b2-gletscher:8|b2-teenager 2 b2-energie:4|b2-pfleg 6 b2-buess:4|b2-trennig 2 b2-diebstahl:4|b2-hochsig 0 4|b2-beileid 4 b2-lauf:4|b2-striiche 6 8|b2-energie 8 b2-lawine:2|b2-gletscher 8 4|b2-heue 4 4|b2-biine 8 2|b2-wiilaeset 6 2|b2-lawine 8 b2-zuegnis:6|b2-chlaettere 4 6|b2-foehn 6 4|b2-diebstahl 8 8|b2-buess 6 b2-pfleg:6|b2-zoll 8 4|b2-lauf 6 b2-firma:2|b2-firma 2 b2-fuerwehr:6|b2-fuerwehr 8 4|b2-mahnig 2 b2-marroni:8|b2-garantie 2 b2-schwinge:4|b2-schwinge 2 b2-garantie:8|b2-marroni 8 b2-mahnig:4|c1-these 0 c1-stau:6|c1-statistik 0 c1-tuerig:6|c1-tuerig 0 c1-these:8|c1-ueberstunde 8 c1-film:0|c1-mietzins 2 c1-dialaekt:4|c1-verdichte 4 c1-ueberstunde:6|c1-stau 6 c1-datelischte:4|c1-referendum 8 c1-verdichte:4|c1-roestigrabe - c1-mietzins:0|c1-dialaekt 4 c1-referendum:6|c1-ufklaerig - c1-roestigrabe:8|c1-erschoepfig 8 c1-uusstellig:8|c1-erziehig 0 c1-studie:2|c1-erbschaft 2 c1-erziehig:2|c1-film 2 c1-erbschaft:2|c1-uusstellig 4 c1-erschoepfig:6|c1-studie 2 c1-ki:4|c1-ki 2 c1-verdichte:8|c1-datelischte 2 c1-stau:0|c1-verzug 2 c1-neutralitaet:2|c1-fuehrig - c1-rede:4|c1-stimmrecht 2 c1-freundschaft:8|c1-neutralitaet 6 c1-fuehrig:4|c1-bueroredensart 8 c1-wolf:0|c1-kulturschock 4 c1-tourischte:2|c1-freundschaft 0 c1-erklaere:0|c1-erklaere 6 c1-occasion:4|c1-gfuehl - c1-genossenschaft:8|c1-rede 8 c1-gfuehl:6|c1-occasion 6 c1-fuehrig:6|c1-tourischte 0 c1-fachchraft:2|c1-wolf 2 c1-occasion:2|c1-wonigsnot 8 c1-wolf:4|c1-genossenschaft 2 c1-wolf:6|c1-patient 2 c1-occasion:8|c1-verdingchind - c1-velo:8|c1-fachchraft 4 c1-velo:4|c1-lieferig 2 c1-wonigsnot:8|c1-velo 8 c1-lieferig:2|c1-verein 2 c1-velo:4|c2-fuder 4 c2-heu:2|c2-hose 4 c2-heiri:6|c2-heu 2 c2-hose:2|c2-heiri 2 c2-fuder:2|c2-esel 4 c2-heu:8|c2-fuchs 0 c2-koerper:4|c2-tisch 4 c2-waetterwort:8|c2-zwaenzger 4 c2-stutz:2|c2-koerper 2 c2-altiwoerter:2|c2-tier 4 c2-koerper:6|c2-suppe 0 c2-waetterwort:4|c2-stutz 0 c2-waetterwort:0|c2-waetterwort 0 c2-suppe:4|c2-sprichwort 2 c2-chliises:6|c2-nachgeben 0 c2-stutz:4|c2-schimpfe 2 c2-nachgeben:2|c2-schatz 6 c2-schimpfe:6|c2-chliises 2 c2-schatz:8|c2-altiwoerter 0 c2-chliises:0|c2-luut 0 c2-altiwoerter:6|c2-hinnaeh 2 c2-luut:4|c2-aebe 0 c2-hinnaeh:2|c2-eigentlich 8 c2-aebe:2|c2-versprich 2 c2-luut:2|c2-oeppe 8 c2-versprich:6|c2-amtlich 2 c2-oeppe:2|c2-zwueschetoen 0 c2-luut:8|c2-stammtisch 2 c2-zwueschetoen:4|c2-witz 4 c2-stammtisch:6|c2-trost 2 c2-fuefer:8|c2-schwiige 6 c2-stutz:0|c2-fuefer 4 c2-schwiige:4|c2-chile 4 c2-fuefer:2|c2-buero 2 c2-chile:6|c2-fuefi 6 c2-buero:4|c2-schluuch 2 c2-luut:0|c2-fuscht 6 c2-waetterwort:6|c2-ghupft 4 c2-altiwoerter:4|c2-peter 2 c2-chliises:2|c2-zuunpfaal 2 c2-peter:8|c2-rank 6 c2-zuunpfaal:2|c2-undertriibe 0 c2-rank:4|c2-dirakt 4 c2-undertriibe:4|c2-offe 2 c2-schatz:2'.split('|').map(row=>{const [id,order,foil]=row.split(' ');return [id,{order,foil}]}));
function foilOf(pack){
const line=reviewedPicks.get(pack.id)?.foil,foil=line&&(line.includes(':')?line:pack.id+':'+line);
if(foil&&byPack.has(foil.split(':')[0]))return foil;
const list=cat[pack.levelIndex].filter(u=>!u.core);return list[(list.findIndex(u=>u.id===pack.id)+7)%list.length].id+':0'
}
const safeOrder=new Set('f16 f17 g22 g25 g27 g28 e081 e100 e102 t16 e110 e111 e162 e164 e173 e180 e183 e222 e223 e224 e230 e232 e233 e234'.split(' '));
const nearMeaning=new Map();
`bald|gleich|nachher|später|danach|gleich danach|sofort|etwas später|ab sofort|endlich
etwas abmachen|sich verabreden|einen termin abmachen|sich treffen
so ist es|stimmen|richtig|genau
sagen|sprechen|meinen|wer|jemand
gleis|bahnsteig|haltestelle|nächste halt
beleg|quittung|kassenbon|rechnung|kopie
tasche|rucksack|einkaufstasche|tüte|koffer|gepäck
günstig|kostenlos
oft|meistens
manchmal|ab und zu|abwechselnd
gern|lieber|am liebsten|von mir aus gerne
schnell|möglichst schnell|rennen
schon|schon da|vorbei|vorbei sein|fertig|am schluss
gut|besser|am besten|gut klingen|passen
probieren|anprobieren|ausprobieren|kosten|kostprobe|riechen
nehmen|mitnehmen|tragen|holen|abholen|bringen|mitbringen|hinbringen
nachschauen|anschauen|vorbeischauen|kontrollieren|vorbeikommen
hören|abhören|klingeln|anrufen|zurückrufen
bargeld|kleingeld|münzen einwerfen|banknote|geldbeutel
zumachen|abschliessen|geschlossen|ausschalten|abstellen
geöffnet|öffnen|einschalten
umziehen|aus der wohnung ausziehen|einziehen|ausziehen|anziehen
buchen|reservieren|vorbestellen|bestellen
sehr|besonders|genug
allein|selbst
gehen|spazieren|losgehen|abfahren|fahren
kaufen|laden|markt
regionalzug|anschluss|im nächsten zug
draussen|von draussen
übermorgen|für morgen|gestern
früh|früher|zuerst|pünktlich
erlaubt|dürfen|können
leider|schade|sich entschuldigen
beruf|arbeitsplatz|erste arbeitstag|arbeiten
wahrscheinlich|ungefähr|kaum
notieren|aufschreiben|schreiben|ausfüllen
aufwachen|aufstehen|ausschlafen
wohnort|adresse
suchen|finden|entdecken
freut mich|gefallen
wo|nahe|in der nähe
ein wenig mehr|ein stück
strom|heizung
sauber|putzen|waschen|abwaschen|abtrocknen
fehler|fehlen
hin und zurück|zurückkommen|zurückgeben|zurückbringen
manchmal|ab und zu|abwechselnd
rezeption|empfang|schalter
mannschaft|team|verein
hausaufgaben|aufgabe|arbeitsblatt
im zentrum|in der innenstadt|altstadt|stadt|in der stadt bleiben|in der gasse
aufladen|laden|akku
schicken|verschicken|zurückschicken|nochmals senden|nachricht senden|weiterleiten|per brief
packen|einpacken
anfangen|losgehen
sitzen|platz nehmen|setzen sie sich
mitkommen|begleiten|mittrainieren|mitspielen
zeigen|erklären|vormachen|vorweisen
wiederholen|noch einmal|nochmals senden|zur sicherheit noch einmal
anzünden|einschalten
aufräumen|abräumen|putzen|abwaschen|staub saugen|den boden nass wischen|gründlich|ordentlich|sauber
anhalten|stehen bleiben|parkieren|bleiben
gross|grösser|eine nummer grösser
klein|kurz|kürzer|zu klein
frisch|ganz frisch|frisch gebacken|neu
nebenan|nahe|in der nähe|gegenüber|direkt
gleich|direkt|genau|sofort
spät|später|etwas später|ein andermal|bis spät
nervös|aufgeregt
glücklich|sich freuen
dringend|sofort|möglichst schnell|schnell
morgens|früh|am frühen morgen|vormittag
abend|am abend|gegen abend|am freitagabend|nachts
am mittag|um zwölf uhr|um halb eins|vor dem mittagessen|vor dem essen|mittagspause
wohin|in welche richtung|wo|bis dorthin
wann|bis wann
sehr|zu viel|genug|besonders
zu hause|bei uns
pass|ausweis|bestätigung
eimer|abfall|abfallsack
laib|vollkornbrot|nur ein brot|butterzopf
automat|geldautomat|maschine
anzeige|inserat|durchsage
gepäck|handgepäck|koffer
flug|abflug|abfahrt|fliegen
jacke|regenjacke
fach|schublade|ordner
pause|mittagspause|feierabend
restaurant|kantine
tagesmenü|speisekarte
termin|sitzung|datum
unterricht|klasse|schule
nachricht|sprachnachricht|e-mail|brief|betreff
tablette|medikament|salbe|tube
schuh|turnschuhe
kino|film|vorstellung
zettel|papier|formular
badekleid|badehose|handtuch
tisch|schreibtisch
eingang|tür|vor dem eingang|unten am eingang|garderobe
kreuzung|an der ecke
ich lade dich ein|einladen
freie tag|frei haben|feierabend|ferien|während der ferien
wechseln|tauschen|umtauschen|zimmer wechseln|sich ändern|zurückgeben|zurückschicken|zurückbringen
sich melden|sich anmelden|bescheid geben|sagen|einchecken|anrufen
ausfüllen|angeben|eingeben|ankreuzen
bekommen|annehmen|abholen
aufbewahren|speichern|ablegen|sparen
legen|abstellen|ablegen|stapeln|bereitstellen|liegen
erreichen|ankommen
sortieren|getrennt sammeln|getrennt verpacken
erhitzen|anbraten|kochen|backen|umrühren
sich anstellen|warten
übernachten|schlafen|einschlafen
abreisen|abfahren|losgehen
mieten|kurz leihen
kennenlernen|sich vorstellen|sich duzen
freunde besuchen|besuch|einladung|vorbeikommen|vorbeischauen
lust haben|gern|gefallen
absagen|ausfallen|dazwischenkommen|für die absage
rausbringen|hinbringen|nach hause bringen|nach hause schicken
voll|besetzt|ausverkauft
noch frei|ist hier noch frei
zusätzlich|ein weiteres|auch|gleichfalls
vorsichtig|aufpassen|langsam
deutlich|genau
gilt|gültig|noch gültig
im flur|im treppenhaus|treppe
zu dritt|für drei personen
auf beiden seiten|an den seiten
am schluss|in letzter minute
überweisen|bar
kiste|lieferwagen
geht auf mich|ich lade dich ein|einladen`.split('\n').forEach((line,i)=>line.split('|').forEach(w=>{w=w.replace(/^(der|die|das) /,'');nearMeaning.set(w,[...(nearMeaning.get(w)||[]),i])}));
const neverTogether=['g01 g03','g02 g04','g03 g04','g01 g02','g08 g09','t11 t12','g30 s20','g20 g21','e080 e081','g14 g15','g12 g13','g16 g17','f12 f16','n14 n15'].map(s=>s.split(' '));
let luck=()=>Math.random();
function withLuck(seed,build){
let h=2166136261;for(const x of String(seed))h=Math.imul(h^x.charCodeAt(0),16777619);
const before=luck;
luck=()=>{h=h+0x6D2B79F5|0;let t=Math.imul(h^h>>>15,1|h);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
try{return build()}finally{luck=before}
}
function deal(a){a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(luck()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
const levelReady=i=>typeof levelOpen!=='function'||!!levelOpen(i);
const openCard=c=>!!c&&(levelReady(grade(c))||!!book().recall[c.id]);
const homeCards=c=>(c.pack?byPack.get(c.pack):byPack.get('intro-'+c.chapter))?.cards||[c];
const plainMeaning=s=>s.toLowerCase().replace(/\([^)]*\)/g,'').replace(/[.,!?«»:;]/g,'').replace(/^(der|die|das) /,'').replace(/\s+/g,' ').trim();
const plainWord=s=>plainMeaning(s).replace(/^(the|an?|les?|la|une?|des|du|il|lo|gli|i|uno|una|un|el|los|las|os?|as?|uma?|një) (?=.)|^(l|un)['’](?=.)/,'');
const fillers=new Set('der die das den dem des ein eine einen einem einer und oder zu zum zur im in am an auf bei beim mit von vom für ist sind es sich so da de dr d s ds en e es i a uf bi mit vo vom für isch si und oder z zum zur'.split(' '));
const numeral=/^(null|eins?|zwei|drei|vier|fünf|sechs|sieben|acht|neun|zehn|elf|zwölf|hundert|\S*(zehn|zig|ssig))$/;
const cardNotes=new Map();
function cardNote(c){
const key=dialect+c.id;let n=cardNotes.get(key);if(n)return n;
const cut=s=>{const all=plainMeaning(s).split(' '),rest=all.filter(w=>!fillers.has(w));return rest.length?rest:all};
const de=german(c),first=de.split(' ')[0],count=de.split(' ').length;
const kind=/\?$/.test(de)?'question':/[.!]$/.test(de)?'sentence':numeral.test(de)?'number':
/^(der|die|das) /.test(de)?(count>2?'group':'noun'):
count===1?/^[A-ZÄÖÜ]/.test(de)?'noun':/(en|ern|eln)$/.test(de)&&!/^(morgen|oben|unten|hinten|gestern|trocken|allein|zwischen|drinnen|draussen|deinetwegen)$/.test(de)?'verb':'word':
/^(in|im|am|an|auf|aufs|bei|beim|bis|mit|ohne|für|fürs|gegen|nach|vor|von|vom|zu|zum|zur|unter|über|aus|seit|um|per|pro|statt|trotz|hinter|neben|während|innert|innerhalb|ab|entlang|laut|durch|ins)$/.test(first)?'place':
/^(ist|sind|hat|haben|habe|wird|werden|werde|würde|würden|kann|können|könnten|könnte|muss|müssen|müssten|soll|sollte|darf|gibt|geht|geben|bleibt|bleiben|passt|liegt|liegen|steht|stehen|kommt|läuft|gilt|zeigt|hält|fehlt|fehlen|war|waren|wäre|wären|möchte|brauche|bekomme|finde|finden|nehme|nehmen|schicke|klemmt|quietscht|pfeift|tropft)$/.test(first)?'tail':
/(en|ern|eln)$/.test(de)?'verb':'group';
const own=c[dialect].toLowerCase().replace(/[.,!?«»:;]/g,'').trim();
n={kind,de:cut(de),own:cut(c[dialect]),term:own,near:nearMeaning.get(plainMeaning(de))||[],seen:plainWord(c.de),size:c[dialect].length};
cardNotes.set(key,n);return n
}
function sameWord(a,b){return a===b||a.length>5&&b.length>5&&a.slice(0,6)===b.slice(0,6)}
function covers(a,b){return a.every(x=>b.some(y=>sameWord(x,y)))}
function clash(a,b){
if(a.id===b.id)return true;
if(exclusions.some(p=>p.includes(a.id)&&p.includes(b.id))||neverTogether.some(p=>p.includes(a.id)&&p.includes(b.id)))return true;
const x=cardNote(a),y=cardNote(b);
if(x.term===y.term||german(a)===german(b)||x.seen===y.seen)return true;
if(x.kind==='number'&&y.kind==='number')return false;
if(x.near.some(n=>y.near.includes(n)))return true;
if(covers(x.de,y.de)||covers(y.de,x.de)||covers(x.own,y.own)||covers(y.own,x.own))return true;
const both=x.de.filter(w=>y.de.some(v=>sameWord(w,v))).length;
return both/(x.de.length+y.de.length-both)>=.5
}
const kindShelves=new Map();
function kindShelf(level,kind){
const key=dialect+level;let m=kindShelves.get(key);
if(!m){m={};for(const c of bank)if(grade(c)===level)(m[c.pack?cardNote(c).kind:'core']??=[]).push(c);kindShelves.set(key,m)}
return m[kind]||[]
}
function foils(card,n=2){
const me=cardNote(card),level=grade(card),home=homeCards(card),shelf=kindShelf(level,card.pack?me.kind:'core');
const far=[];for(let i=0;i<34&&shelf.length;i++)far.push(shelf[Math.floor(luck()*shelf.length)]);
const learned=book().recall,article=german(card).split(' ')[0];
const pool=[...new Set([...home,...far])].filter(c=>c.id!==card.id&&(home.includes(c)||openCard(c)));
const score=new Map(pool.map(c=>{
const it=cardNote(c);
return [c,(home.includes(c)?6:0)+(it.kind===me.kind?10:0)+(learned[c.id]?2:0)+(me.kind==='noun'&&german(c).startsWith(article)?1.5:0)
+4*Math.min(it.size,me.size)/Math.max(it.size,me.size)+luck()*4]
}));
const list=[];
for(const c of pool.sort((a,b)=>score.get(b)-score.get(a))){
if(clash(card,c)||list.some(x=>clash(x,c)))continue;
list.push(c);if(list.length===n)return list
}
for(const c of deal(bank.filter(c=>grade(c)===level&&openCard(c)))){
if(clash(card,c)||list.some(x=>clash(x,c)))continue;
list.push(c);if(list.length===n)break
}
return list
}
const letters=/^[\p{L}\p{M}’']$/u;
const dialectArticle=/^(de|dr|d|s|ds|der|die|das|en|es|e)\s+(?=\S)/i;
function bareTerm(c){return /^(der|die|das) /.test(german(c))?c[dialect].replace(dialectArticle,''):c[dialect]}
const upFirst=s=>s.charAt(0).toUpperCase()+s.slice(1), lowArticle=s=>s.replace(/^(De|Dr|D|S|Ds|En|Es|E|Ich|I)(?= )/,x=>x.toLowerCase());
function findTerm(line,term){
const low=line.toLowerCase(),want=term.toLowerCase();let at=-1,hits=0;
for(let i=low.indexOf(want);i>=0;i=low.indexOf(want,i+1)){
if(letters.test(low[i-1]||' ')||letters.test(low[i+want.length]||' '))continue;
hits++;if(at<0)at=i
}
return hits===1?at:-1
}
function gapTask(c){
const line=c.example?.[dialect];if(!line||line.length>92)return null;
let term=c[dialect].replace(/[.!?]$/,''),bare=false,at=findTerm(line,term);
if(at<0&&bareTerm(c)!==c[dialect]){term=bareTerm(c);bare=true;at=findTerm(line,term)}
if(at<0||term.length>34||term.split(' ').length>6)return null;
const before=line.slice(0,at),after=line.slice(at+term.length),yes=line.slice(at,at+term.length);
if((before+after).split(/\s+/).filter(w=>/\p{L}/u.test(w)).length<2)return null;
const opening=!before.trim();
const shape=x=>{const t=(bare?bareTerm(x):x[dialect]).replace(/[.!?]$/,'');return opening?upFirst(t):lowArticle(t)};
const others=foils(c).map(shape);
if(others.length<2||new Set([yes.toLowerCase(),...others.map(x=>x.toLowerCase())]).size<3)return null;
return {type:'gap',id:c.id,title:line,before,after,hint:'Was fehlt?',help:c.example.de||'',sought:c.example.de?'':c.de,yes,a:deal([yes,...others])}
}
const alike=c=>bareTerm(c).toLowerCase()===plainWord(c.de);
const giveaway=q=>['quiz','listen','truth'].includes(q.type)&&q.skill!=='read'&&!!findWord(q.id)&&alike(findWord(q.id));
function truthTask(c){
const fits=luck()<.5,claim=fits?c:foils(c,1)[0];if(!claim)return null;
return {type:'truth',id:c.id,title:c[dialect],claim:claim.de,meaning:c.de,hint:'Stimmt das?',yes:fits?'Stimmt':'Stimmt nicht',a:['Stimmt','Stimmt nicht']}
}
function pairsTask(cards,least=4){
const set=[];for(const c of cards)if(!set.some(x=>clash(x,c)))set.push(c);
if(set.length<least)return null;
const use=set.slice(0,5),left=deal(use);let right=deal(use);
for(let i=0;i<8&&right.some((c,j)=>c===left[j])&&right.filter((c,j)=>c===left[j]).length>1;i++)right=deal(use);
return {type:'pairs',ids:use.map(c=>c.id),left:left.map(c=>c.id),right:right.map(c=>c.id),title:'Was gehört zusammen?',hint:'Tippe auf zwei, die zusammengehören.',yes:'Alle Paare',a:['Alle Paare']}
}
function writeTask(c){
if(!book().recall[c.id]||alike(c))return null;
const word=bareTerm(c),prefix=c[dialect].slice(0,c[dialect].length-word.length).trim();
if(!/^\p{L}{3,12}$/u.test(word))return null;
return {type:'write',id:c.id,title:c.de,hint:'Schreib es auf '+longName()+'.',yes:word,prefix,a:[word],draft:'',tiles:null}
}
function readTask(c,pack){
if(!c.example?.de)return null;
const others=[];for(const x of deal((pack||byPack.get(c.pack)).cards.filter((x,i)=>i%2===0&&x.example[dialect]!==c.example[dialect])))if(others.length<2&&![c,...others].some(o=>plainWord(o.example.de)===plainWord(x.example.de)))others.push(x);
return {type:'quiz',skill:'read',id:c.id,title:c.example[dialect],hint:'Was ist gemeint?',yes:c.example.de,a:deal([c.example.de,...others.map(x=>x.example.de)])}
}
function orderCard(pack){
if(pack.core)return deal(pack.cards.filter(c=>safeOrder.has(c.id)&&c[dialect].split(' ').length>=3))[0]||null;
const k=reviewedPicks.get(pack.id)?.order;return k==='-'||k===undefined?null:pack.cards[+k]
}
function orderTask(c){
if(!c)return null;
const line=c.pack?c.example[dialect]:c[dialect],tokens=line.split(' ');
let a=deal(tokens);if(a.join(' ')===line)a.push(a.shift());
return {type:'order',id:c.id,title:c.pack?c.example.de:c.de,hint:'Bilde den Satz auf '+longName()+'.',yes:line,a,order:[]}
}
function retryTask(q){
const c=findWord(q.id);let next=null;
if(c&&q.type==='write')next={...q,tiles:letterTiles(q.yes),picked:[],draft:'',answerText:''};
else if(c&&q.type==='order')next=q.title===c.de?choice(c,false):readTask(c);
else if(c&&(q.type==='gap'||q.skill==='read'))next=choice(c,q.type==='gap');
else if(c&&q.type==='truth')next=choice(c,true);
else if(c&&q.type==='listen')next=choice(c,!!q.sound);
else if(c&&q.type==='quiz'&&!q.clip&&q.rev!==undefined)next=q.rev?gapTask(c)||choice(c,false):choice(c,true);
if(!next){q.a=shuffle(q.a);q.order=[];return q}
return Object.assign(next,{failed:true,failedBefore:true,again:true})
}
function letterTiles(word){
const own=[...word.toLowerCase()],more=[...'aeinrstlchgu'].filter(x=>!own.includes(x));
return deal([...own,...deal(more).slice(0,own.length<6?2:1)]).map((x,i)=>({x,i}))
}
const roundsSoFar=()=>Object.values(book().days).reduce((n,d)=>n+d,0);
const cardIds=q=>q?.ids||(q?.id&&findWord(q.id)?[q.id]:q?.card?[q.card]:[]);
const roundPlans={
first:['listen a','quiz b','pairs acde','reply','rev b','say c'],
0:[['quiz a','truth b','listen c','pairs abde','reply','gap c','say d','rev e'],
['pairs abcd','listen e','quiz a','reply','gap b','say c','rev d'],
['listen a','quiz b','truth c','reply','quiz d','gap e','say a','pairs bcde'],
['quiz a','listen b','pairs acde','reply','gap d','say e','rev b'],
['truth a','quiz b','listen a','pairs bcde','gap a','reply','rev c','say d']],
1:[['listen a','quiz b','reply','pairs acde','gap b','write x','say c','order'],
['quiz a','pairs bcde','reply','order','rev a','listen d','say e'],
['pairs abcd','reply','listen e','gap a','order','say b','write x','rev c'],
['truth a','listen b','pairs acde','order','quiz b','reply','gap d','say a']],
2:[['pairs abcde','listen f','reply','write g','order','gap h','say a','read i'],
['listen a','read b','reply','write c','order','gap d','say e','pairs fghij'],
['gap a','pairs bcdef','reply','listen g','order','write h','say i','rev j'],
['write a','listen b','order','reply','pairs cdefg','gap h','say i','read j']],
core:[['pairs abcde','reply 0','listen a','reply 1','gap b','scene','say c','reply 2'],
['listen a','reply 0','write b','reply 1','scene','say c','reply 2','pairs abcde'],
['gap a','reply 0','order','reply 1','listen b','scene','reply 2','say c']]
};
function buildRound(plan,block,pack,k,older){
const spot=x=>block['abcdefghij'.indexOf(x)]||null,list=[];let spare=0;
const last=()=>cardIds(list.at(-1)),lines=()=>new Set(list.map(q=>q.type==='order'||q.type==='gap'||q.skill==='read'?q.type==='order'?q.yes:q.title:''));
const search=(first,build)=>{
const taken=new Set(list.filter(q=>q.type!=='pairs').flatMap(cardIds));
const pool=[first,...deal(block.filter(c=>!taken.has(c.id))),...block].filter(Boolean),shown=lines();
for(const c of new Set(pool)){
if(last().includes(c.id)||shown.has(c.example?.[dialect]))continue;
const q=build(c);if(q)return q
}
return null
};
for(const step of plan){
const [type,arg='']=step.split(' '),c=arg.length===1?spot(arg):null;let q=null;
if(arg==='x'){
const old=older.find((w,i)=>i>=spare&&!last().includes(w.id));
if(old){spare=older.indexOf(old)+1;q=type==='write'&&writeTask(old)||gapTask(old)||choice(old,true)}
else if(k){q=search(null,w=>writeTask(w))||search(null,w=>choice(w,true))}
if(!q)continue
}
else if(type==='pairs')q=pairsTask([...arg].map(spot).filter(Boolean))||pairsTask(deal(block),3);
else if(type==='listen')q=listenTask(c);
else if(type==='reply')q=dialogueTurn(pack,arg===''?k:+arg);
else if(type==='scene')q=sceneQ(pack.ch);
else if(type==='say'){q=oralTask(pack,k,c);q.card=c.id}
else if(type==='order'){
const o=orderCard(pack);if(o&&!lines().has(o.example?.[dialect])&&!last().includes(o.id))q=orderTask(o);
q??=search(null,gapTask)||search(null,w=>choice(w,true))
}
else if(type==='gap')q=search(c,gapTask)||search(c,w=>choice(w,true));
else if(type==='write')q=search(c,writeTask)||search(c,gapTask)||search(c,w=>choice(w,true));
else if(type==='read')q=pack.core?search(c,w=>choice(w)):search(c,w=>readTask(w,pack));
else if(alike(c)&&type!=='quiz')q=search(c,gapTask)||choice(c,true);
else if(type==='truth')q=truthTask(c);
else q=choice(c,type==='rev');
if(!q)return null;
list.push(q)
}
return list
}
const askKey=q=>q.type+'|'+(q.ids?.slice().sort().join()||q.id||q.card||'')+'|'+(q.type==='pairs'?'':q.title);
function goodRound(list,block,k){
if(!list||list.length<6||list.length>8)return false;
if(new Set(list.map(askKey)).size<list.length)return false;
if(list.some((q,i)=>i&&(cardIds(q).some(id=>cardIds(list[i-1]).includes(id))||q.type===list[i-1].type&&q.type!=='reply')))return false;
if(k<2){const met=new Set(list.filter(q=>q.type!=='speak').flatMap(cardIds));if(block.some(c=>!met.has(c.id)))return false}
return new Set(list.map(q=>q.type)).size>=4
}
function olderWords(pack){
const own=new Set(pack.cards.map(c=>c.id)),b=book();
const weak=reviewCards().filter(c=>!own.has(c.id)&&openCard(c));
const missed=weak.filter(c=>b.misses.includes(c.id)),due=weak.filter(c=>!b.misses.includes(c.id)),near=c=>grade(c)===pack.levelIndex;
const known=deal(bank.filter(c=>b.recall[c.id]&&!own.has(c.id)&&near(c))).slice(0,6);
return [...new Set([...deal(missed.filter(near)),...due.filter(near).slice(0,6),...deal(missed),...due.slice(0,6),...known])].slice(0,8)
}
function mixedQuestions(pack,k,prep=false){
return withLuck([dialect,pack.id,k,prep,roundsSoFar()].join(':'),()=>{
const b=book(),part=k===2||prep?pack.cards:k===1?pack.cards.slice(-5):pack.cards.slice(0,5);
const older=olderWords(pack),hot=older.some(dueWord),beginner=pack.ch===0&&k===0&&!prep&&!Object.keys(b.recall).length;
const plans=beginner?[roundPlans.first]:k===2&&pack.core?roundPlans.core:roundPlans[k];
const start=Math.floor(luck()*plans.length);let fallback=null,best=null,least=99;
for(let i=0;i<60;i++){
let block=deal(part);
if(k===2)block.sort((x,y)=>Number(dueWord(y))-Number(dueWord(x)));
const voice=block.findIndex(c=>D.media[dialect+'-'+c.id+'.mp3']);
let plan=[...plans[(start+i)%plans.length]];
if(beginner){const at=block.findIndex(c=>c.id==='g02');if(at>=0)block.unshift(...block.splice(at,1))}
else if(voice>=0&&k<2){const seat='abcde'.indexOf(plan.find(s=>s.startsWith('listen')).at(-1));if(seat>=0)[block[seat],block[voice]]=[block[voice],block[seat]]}
if(hot&&!plan.includes('write x')&&!beginner&&k<2){
const at=plan.findIndex(s=>s.startsWith('truth'));
if(at>=0&&plan.length>7)plan[at]='write x';else if(plan.length<8)plan.splice(4,0,'write x')
}
const list=buildRound(plan,block,pack,k,older);
if(list)fallback??=list;
if(!goodRound(list,block,k))continue;
const cost=3*list.filter(giveaway).length+list.filter(q=>q.type==='speak'&&k<2&&alike(findWord(q.card))).length
+list.filter(q=>q.type==='pairs').reduce((n,q)=>n+Math.max(0,q.ids.filter(id=>alike(findWord(id))).length-2),0)+Number((start+i)%plans.length!==start);
if(cost<least){least=cost;best=list}
if(!least||best&&i>23)break
}
return best||fallback
})
}
function boardOf(q){return q.board??={pick:null,done:[],bad:[]}}
function tapPair(side,i){
const g=play,q=g?.queue[0];if(q?.type!=='pairs'||g.answer)return;
const b=boardOf(q),id=q[side==='l'?'left':'right'][i];if(!id||b.done.includes(id))return;
if(!b.pick||b.pick.side===side){b.pick=b.pick?.id===id?null:{side,id};cue('tap');paintPairs();return}
const own=side==='l'?id:b.pick.id,fits=b.pick.id===id,other=b.pick;b.pick=null;
if(!fits){
if(!b.bad.includes(own))b.bad.push(own);
q.failed=true;g.combo=0;cue('retry');paintPairs([[side,id],[other.side,other.id]]);return
}
b.done.push(id);
if(b.done.length<q.ids.length){cue('correct',{step:b.done.length});paintPairs();return}
weaveBack(g,q);checkAnswer(q.yes);drillPaint()
}
function trackPairs(q){
if(q.failedBefore)return;
const row=historyFor(today(),true),b=book(),bad=q.board?.bad||[],last=q.board?.done.at(-1);
for(const id of q.ids){
const before=b.recall[id],known=before&&{...before,missed:b.misses.includes(id)},good=!bad.includes(id);
if(!row.seen.includes(id))row.seen.push(id);
noteAnswer({id},good,known);
if(!good){if(!b.misses.includes(id))b.misses.push(id);remember({id},false)}
else if(id!==last||!known){b.misses=b.misses.filter(x=>x!==id);remember({id},true)}
}
q.failedBefore=true;row.attempts++;row.hits+=Number(!bad.length);row.kinds.pairs=(row.kinds.pairs||0)+1
}
function weaveBack(g,q){
for(const id of q.board.bad){
const c=findWord(id),list=g.queue;
if(!c||list.slice(1).some(x=>x.type!=='pairs'&&cardIds(x).includes(id)))continue;
const at=list.findIndex((x,i)=>i>1&&!x.failed&&['quiz','truth','gap'].includes(x.type)&&q.ids.includes(x.id)&&!q.board.bad.includes(x.id)&&![i-1,i+1].some(j=>cardIds(list[j]).includes(id)));
if(at>0)list[at]=choice(c,true)
}
}
const writeFold=s=>norm(s).replace(/ck/g,'k').replace(/tz/g,'z').replace(/dt|th/g,'t').replace(/ph|v/g,'f').replace(/y/g,'i').replace(/ei/g,'ai').replace(/ie/g,'i').replace(/(.)\1+/g,'$1');
function stepsApart(a,b){
let row=[...Array(b.length+1).keys()];
for(let i=1;i<=a.length;i++){const next=[i];for(let j=1;j<=b.length;j++)next[j]=Math.min(row[j]+1,next[j-1]+1,row[j-1]+(a[i-1]===b[j-1]?0:1));row=next}
return row[b.length]
}
function judgeWriting(q,typed){
const low=s=>s.trim().toLowerCase(),t=low(typed),want=low(q.yes);
if(t===want||t===low((q.prefix?q.prefix+' ':'')+q.yes))return 'exact';
const a=writeFold(typed),b=writeFold(q.yes);
if(a!==b&&writeFold(plainMeaning(q.title))===a)return 'german';
if(a===b)return 'close';
if(bank.some(c=>c.id!==q.id&&writeFold(bareTerm(c))===a))return 'no';
return b.length>=5&&stepsApart(a,b)<=(b.length>=9?2:1)?'close':'no'
}
const keyRows=['qwertzuiop','asdfghjkl','yxcvbnm','äöü'];
const draftOf=q=>q.tiles?(q.picked||[]).map(i=>q.tiles[i].x).join(''):q.draft||'';
function typeLetter(x){
const g=play,q=g?.queue[0];if(q?.type!=='write'||g.answer||q.tiles)return;
if(x==='back')q.draft=(q.draft||'').slice(0,-1);else if((q.draft||'').length<16)q.draft=(q.draft||'')+x;
cue('tap');paintWriting()
}
function takeTile(i){
const g=play,q=g?.queue[0];if(q?.type!=='write'||g.answer||!q.tiles)return;
q.picked??=[];
if(i<0)q.picked.pop();else if(q.tiles[i]&&!q.picked.includes(i)&&q.picked.length<16)q.picked.push(i);else return;
cue('tile');paintWriting()
}
function submitWriting(){
const g=play,q=g?.queue[0];if(q?.type!=='write'||g.answer)return;
const typed=draftOf(q);if(!typed){cue('tap');return}
const how=judgeWriting(q,typed);
if(how==='german'){note('Das ist Hochdeutsch. Gesucht ist der Dialekt.');return}
q.typed=typed;q.near=how==='close';checkAnswer(how==='no'?typed:q.yes);drillPaint()
}
const drillTypes=new Set(['gap','truth','pairs','write']);
function drillAsk(g,q){
const a=g.answer,right=t=>dialectWord(t,'b');
if(q.type==='gap'){
const word=a?q.yes:'';
const mate=a&&!a.good?bank.find(c=>[c[dialect],bareTerm(c)].some(x=>x.toLowerCase().replace(/[.!?]$/,'')===a.value.toLowerCase())):null;
const line=`${esc(holdSmall(q.before))}<span class="slot${a?a.good?' full':' full off':''}"${a?'':' role="img" aria-label="Lücke"'}>${a?esc(word):''}</span>${esc(q.after)}`;
return `<p class="roundHint">${esc(q.hint)}</p><h1 ${gsw} class="gapLine" style="font-size:${phraseFit(q.title,{max:46,height:shortPhone()?140:170})}px">${a?line:line.replace(/\S*<span.*<\/span>\S*/,'<span class="slotHold">$&</span>')}</h1>
  <p class="gapHelp">${esc(q.help||q.sought)}</p><div class="reveal">${mate&&!alike(mate)?`<div class="mixup"><small>Deine Antwort</small><p>${dialectWord(a.value)}<i>${esc(mate.de)}</i></p></div>`:''}</div>`
}
if(q.type==='truth')return `<p class="roundHint">${esc(q.hint)}</p><h1 ${gsw} style="font-size:${phraseFit(q.title,{max:62,height:170})}px">${esc(holdSmall(q.title))}</h1>
  <p class="truthClaim${a&&q.claim!==q.meaning?' struck':''}">${esc(q.claim)}</p><div class="reveal">${a&&q.claim!==q.meaning?`<b>${esc(q.meaning)}</b>`:''}</div>`;
if(q.type==='pairs')return `<h1 class="pairsTitle">${esc(q.title)}</h1><div class="reveal"></div>`;
const typed=draftOf(q),cells=Math.max(q.yes.length,typed.length),shown=a?[...q.yes]:[...typed];
return `<p class="roundHint">${esc(q.hint)}</p><h1 style="font-size:${phraseFit(q.title,{max:48,height:104})}px">${esc(holdSmall(q.title))}</h1>
 <div class="writeLine${a?a.good?' fits':' off':''}" ${gsw} role="img" aria-label="${esc(shown.join('')||'Noch leer')}" style="--cell:${Math.min(34,Math.floor((350-(q.prefix?q.prefix.length*13+12:0))/(a?q.yes.length:cells))-5)}px">${q.prefix?`<span class="prefix">${esc(q.prefix)}</span>`:''}${Array.from({length:a?q.yes.length:cells},(_,i)=>`<i class="${shown[i]?'has':''}">${esc(!a&&i===0&&/\p{Lu}/u.test(q.yes)?(shown[i]||'').toUpperCase():shown[i]||'')}</i>`).join('')}</div>
 <div class="reveal">${a?a.good?q.near?'<small>So schreiben wir es im Kurs</small>':'':`<div class="mixup"><small>Deine Antwort</small><p>${dialectWord(q.typed||a.value)}</p></div>`:''}</div>`
}
function drillReply(g,q){
const a=g.answer,off=a?' disabled':'';
if(q.type==='pairs'){
const b=q.board||{done:[],bad:[]},tile=(side,id,i)=>{
const c=findWord(id),text=side==='l'?c[dialect]:c.de,done=b.done.includes(id),on=b.pick?.side===side&&b.pick.id===id;
return `<button data-do="pair:${side}:${i}" data-pair="${side+id}" class="pairTile${text.length>24?' long':text.length>14?' mid':''}${done?' done':''}${on?' on':''}" aria-pressed="${on}" ${done||a?'disabled':''} ${side==='l'?gsw:''}>${esc(text)}</button>`};
return `<div class="pairBoard" style="--rows:${q.left.length}">${q.left.map((id,i)=>tile('l',id,i)+tile('r',q.right[i],i)).join('')}</div>`
}
if(q.type==='write'){
if(q.tiles)return `<div class="letterPile${a?' off':''}">${q.tiles.map(({x},i)=>`<button data-do="takeTile:${i}" class="letter${q.picked?.includes(i)?' used':''}" ${a||q.picked?.includes(i)?'disabled':''} ${gsw}>${esc(x)}</button>`).join('')}<button data-do="takeTile:-1" class="letter wipe" aria-label="Löschen"${off}>${backKey}</button></div>`;
return `<div class="letterKeys${a?' off':''}">${a?'':btn('writeTiles','Aus Buchstaben bauen','quietLink')}${keyRows.map((r,n)=>`<div class="keyRow">${[...r].map(x=>`<button data-do="typeKey:${x}" class="key"${off}><span>${x}</span></button>`).join('')}${n===2?`<button data-do="typeKey:back" class="key wide" aria-label="Löschen"${off}><span>${backKey}</span></button>`:''}</div>`).join('')}</div>`
}
const list=q.type==='truth'?['Stimmt nicht','Stimmt']:q.a,says=q.type==='gap',long=Math.max(...list.map(x=>x.length));
return `<div class="choiceList ${q.type==='truth'?'twoWay':long>30?'dense':''}">${list.map(x=>{
const state=choiceState(g,q,x);
return `<button data-do="choose:${q.a.indexOf(x)}" class="choice ${state}"${off}><span ${says?gsw:''}>${esc(x)}</span>${verdictMark(state)}</button>`}).join('')}</div>`
}
const backKey='<svg aria-hidden="true" viewBox="0 0 28 22" width="26" height="21" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M9 3h15v16H9L2 11zM13 8l6 6M19 8l-6 6"/></svg>';
function drillFoot(g,q){
if(g.answer||q.type!=='write')return roundFoot(g,q);
return `<div class="footWords" role="status"></div><button data-do="writeCheck" class="main ${draftOf(q)?'':'waiting'}">Prüfen</button>`
}
function drillView(g,q,head){
if(!drillTypes.has(q.type))return null;
const key=roundKey(g,q),quiet=g.shown===key?'':' coming';g.shown=key;
return `<section class="lesson night nightPage trailRound is-${q.type}${g.answer?g.answer.good?' solved':' missed':''}" data-key="${key}" data-photo="${own().name}" style="--warm:${warmth(g.combo)}">${photoShot(own().name,'ask')}${head}
 <div class="stageBody"><div class="askZone${quiet}">${drillAsk(g,q)}</div><div class="replyZone${quiet}">${drillReply(g,q)}</div></div><div class="footZone">${drillFoot(g,q)}</div></section>`
}
function drillPaint(){
const g=play,q=g?.queue[0],box=$('#screen .trailRound');if(!g?.answer||!drillTypes.has(q?.type)||!box?.querySelector)return;
box.querySelector('.askZone').innerHTML=drillAsk(g,q);
if(q.type==='pairs')paintPairs();else if(q.type==='write')box.querySelector('.replyZone').innerHTML=drillReply(g,q);
translatePage()
}
function paintPairs(shake=[]){
const q=play?.queue[0],box=$('#screen .pairBoard');if(!box?.querySelectorAll||q?.type!=='pairs')return;
const b=boardOf(q);
box.querySelectorAll('.pairTile').forEach(t=>{
const side=t.dataset.pair[0],id=t.dataset.pair.slice(1),done=b.done.includes(id),on=b.pick?.side===side&&b.pick.id===id;
t.classList.toggle('done',done);t.classList.toggle('on',on);t.setAttribute('aria-pressed',on);t.disabled=done||!!play.answer;
if(shake.some(([s,x])=>s===side&&x===id)){t.classList.remove('no');void t.offsetWidth;t.classList.add('no')}
})
}
function paintWriting(){
const g=play,q=g?.queue[0],box=$('#screen .is-write');if(!box?.querySelector){return}
const temp=document.createElement('div');temp.innerHTML=drillAsk(g,q);
box.querySelector('.writeLine').replaceWith(temp.querySelector('.writeLine'));
box.querySelector('.footZone .main')?.classList.toggle('waiting',!draftOf(q));
if(q.tiles)box.querySelectorAll('.letter:not(.wipe)').forEach((t,i)=>{const used=!!q.picked?.includes(i);t.classList.toggle('used',used);t.disabled=used})
}
document.addEventListener('keydown',e=>{
if(e.metaKey||e.ctrlKey||e.altKey||/^(INPUT|TEXTAREA)$/.test(document.activeElement?.tagName)||$('#overlay')?.childElementCount)return;
if(place==='blitz'&&dash?.phase==='run'&&/^[1-3]$/.test(e.key)&&!e.repeat){dashPick(Number(e.key)-1);return}
const q=place==='spiel'&&play&&!play.answer?play.queue[0]:null;
if(q?.type==='write'){
if(e.key==='Backspace'){e.preventDefault();q.tiles?takeTile(-1):typeLetter('back')}
else if(/^\p{L}$/u.test(e.key)){
const x=e.key.toLowerCase();if(q.tiles)takeTile(q.tiles.findIndex((t,i)=>t.x===x&&!q.picked?.includes(i)));else typeLetter(x)
}
}
});
function mixFor(cards){
const ways=[c=>choice(c,true),gapTask,truthTask,c=>choice(c,false)];let n=Math.floor(luck()*4);
return cards.map(c=>{for(let i=0;i<4;i++){const q=ways[n++%4](c);if(q&&!giveaway(q))return q}return choice(c,true)})
}
const dashSeconds=60,dashWords=20;
let dash=null,dashClock=0;
const blitzBest=(i=peak)=>book().blitz?.[levels[i]]?.best||0;
const dashStart=()=>levelReady(peak)?peak:practiceLevel();
function dashDeck(level){
const fits=c=>grade(c)===level&&openCard(c)&&!alike(c)&&c[dialect].length<=30&&c.de.length<=36,b=book();
const known=bank.filter(c=>b.recall[c.id]&&fits(c)),next=cat[level].flatMap(u=>u.cards).filter(c=>!b.recall[c.id]&&fits(c));
return [...known,...next.slice(0,Math.max(0,dashWords-known.length))]
}
function dashOpen(level=dashStart()){dash={phase:'start',level,clock:true,left:dashSeconds,hits:0,done:0,missed:[],q:null,wait:0}}
function dashNext(){
const d=dash;if(!d.deck?.length){d.deck=shuffle(dashDeck(d.level));if(d.deck.length>1&&d.deck[0].id===d.q?.id)d.deck.push(d.deck.shift())}
d.q=choice(d.deck.shift());d.pick=null
}
function dashGo(clock){
const level=dash?.level??dashStart();dashOpen(level);
Object.assign(dash,{phase:'run',clock,stamp:performance.now()});dashNext();cue('whoosh');draw()
}
function dashPick(i){
const d=dash,q=d?.q;if(d?.phase!=='run'||d.pick||i>=q.a.length)return;
const good=q.a[i]===q.yes,b=book(),row=historyFor(today(),true);
d.pick={value:q.a[i],good};d.done++;row.attempts++;row.hits+=Number(good);row.kinds.blitz=(row.kinds.blitz||0)+1;
if(!row.seen.includes(q.id))row.seen.push(q.id);
if(good){d.hits++;remember(q,true);cue('correct',{step:Math.min(8,d.hits%9)})}
else{if(!d.missed.includes(q.id))d.missed.push(q.id);if(!b.misses.includes(q.id))b.misses.push(q.id);cue('retry')}
storeIt();d.wait=good?230:1150;d.stamp=performance.now();
const box=$('#screen .dashPage');
all('#screen .dashPage .choice').forEach((x,n)=>{const state=choiceState({answer:d.pick},q,q.a[n]);x.classList.add(state);x.disabled=true;x.insertAdjacentHTML('beforeend',verdictMark(state))});
if(box?.querySelector)box.querySelector('.dashHits').textContent=d.hits
}
function dashTick(){
const d=dash;if(place!=='blitz'||d?.phase!=='run'){clearInterval(dashClock);dashClock=0;return}
const now=performance.now(),step=Math.min(400,now-d.stamp);d.stamp=now;
if(document.hidden||$('#overlay').childElementCount)return;
if(d.wait>0){
d.wait-=step;if(d.wait>0)return;
if(!d.clock&&d.done>=dashWords){dashStop();return}
dashNext();const stage=$('#screen .dashStage');if(stage){stage.outerHTML=dashStage(d);translatePage()}else draw();return
}
if(!d.clock)return;
const before=Math.ceil(d.left);d.left=Math.max(0,d.left-step/1000);const after=Math.ceil(d.left);
if(before!==after){
const t=$('#screen .dashTime');if(t)t.textContent=after;
$('#screen .dashPage')?.style.setProperty('--gone',((dashSeconds-d.left)/dashSeconds).toFixed(3));
if(after<=5&&after)cue('tick')
}
if(!d.left)dashStop()
}
function dashStop(){
const d=dash,b=book();clearInterval(dashClock);dashClock=0;d.phase='end';
d.counts=d.done>=5;d.before=blitzBest(d.level);
if(d.counts){
const all1=b.blitz??={},old=all1[levels[d.level]]||{};
d.record=d.clock&&d.hits>(old.best||0);
all1[levels[d.level]]={...old,best:d.clock?Math.max(old.best||0,d.hits):old.best||0,calm:d.clock?old.calm||0:Math.max(old.calm||0,d.hits),last:d.hits,date:today(),runs:(old.runs||0)+1};
logRound({kind:'60 Sekunden',points:d.hits})
}
storeIt();cue(d.record?'goal':'success');draw()
}
function dashStage(d){
const q=d.q,long=Math.max(...q.a.map(x=>x.length));
return `<div class="dashStage"><h1 ${gsw} style="font-size:${phraseFit(q.title,{max:72,height:210})}px">${esc(holdSmall(q.title))}</h1>
 <div class="choiceList${long>30?' dense':''}">${q.a.map((x,i)=>{const state=choiceState({answer:d.pick},q,x);return `<button data-do="dash:${i}" class="choice ${state}" ${d.pick?'disabled':''}><span>${esc(x)}</span>${verdictMark(state)}</button>`}).join('')}</div></div>`
}
function dashPage(){
const d=dash??(dashOpen(),dash),photo=D.Mountains[d.level].name,shell=(cls,inner,style='')=>`<section class="night nightPage trailRound dashPage ${cls}" ${style}>${photoShot(photo,'ask')}${inner}</section>`;
if(d.phase==='run')return shell('is-run',`${top(d.clock?`<b class="dashTime" role="timer" aria-label="Sekunden">${Math.ceil(d.left)}</b>`:'<span>Ohne Uhr</span>',`<b class="dashHits" aria-label="Richtig">${d.hits}</b>`,round('back','close','Beenden'))}${dashStage(d)}`,`style="--gone:${d.clock?((dashSeconds-d.left)/dashSeconds).toFixed(3):0}"`);
if(d.phase==='end'){
const list=d.missed.map(findWord).filter(Boolean),best=blitzBest(d.level);
return shell('is-end',`${top('','',round('back','close','Schliessen'))}
  <div class="dashHero"><b class="coming">${d.hits}</b><h1>${d.clock?d.hits===1?'Wort in 60 Sekunden':'Wörter in 60 Sekunden':'von '+d.done+' richtig'}</h1>${d.record&&d.before?'<p class="dashNew">Neuer Bestwert</p>':d.clock&&best>d.hits?`<p>Bestwert ${best}</p>`:''}</div>
  ${list.length?`<div class="dashWords scroll"><small>Zum Wiederholen</small>${list.slice(0,4).map(c=>`<p>${dialectWord(c[dialect],'b')}<span>${esc(c.de)}</span></p>`).join('')}</div>`:''}
  <div class="dashFoot">${list.length?primary('dashWords',list.length===1?'Dieses Wort üben':'Diese Wörter üben')+btn('dashGo:'+(d.clock?'clock':'calm'),'Nochmal','quietLink'):primary('dashGo:'+(d.clock?'clock':'calm'),'Nochmal')+btn('back','Fertig','quietLink')}</div>`)
}
const best=blitzBest(d.level);
return shell('is-start',`${top('',btn('dashLevels',levels[d.level],'pill','Stufe '+levels[d.level]+', ändern'),round('back','close','Schliessen'))}
 <div class="dashHero"><b>60</b><h1>Sekunden</h1><p>${best?'Bestwert '+best:'Wie viele Wörter kennst du?'}</p></div>
 <div class="dashFoot">${primary('dashGo:clock','Los')}${btn('dashGo:calm','Ohne Uhr','quietLink')}</div>`)
}
const twisters=[
{id:'chuchi',de:'Küchenschränkchen',ch:true,
zh:{parts:['Chu','chi','chäscht','li'],text:'Chuchichäschtli'},
be:{parts:['Chu','chi','chäscht','li'],text:'Chuchichäschtli'}},
{id:'chaes',de:'Käseküchlein',ch:true,
zh:{parts:['Chäs','chüech','li'],text:'Chäschüechli'},
be:{parts:['Chäs','chüech','li'],text:'Chäschüechli'}},
{id:'zueri',de:'Regnet es in Zürich?',
zh:{parts:['Schträäzt’s','z Züri?'],text:'Schträäzt’s z Züri?'}},
{id:'chlaemmt',de:'Der blöde Küchenschrank klemmt.',
zh:{parts:['S choge','cheibe','Chuchi-','chäschtli','chlämmt.'],text:'S choge cheibe Chuchichäschtli chlämmt.'}},
{id:'spiez',de:'Der Papst hat in Spiez das Speckbesteck zu spät bestellt.',
zh:{parts:['De Papscht','hät z Spiez','s Späck-','bschteck','z spaat','bschtellt.'],text:'De Papscht hät z Spiez s Späckbschteck z spaat bschtellt.',original:'De Papscht hät z Schpiez s Schpäckbschteck z schpaat bschtellt.'},
be:{parts:['Der Papst','het z Spiez','z Späck-','bsteck','z spät','bstellt.'],text:'Der Papst het z Spiez z Späckbsteck z spät bstellt.',original:'Der Papst het z’Spiez z’Späck-Bsteck z’spät bstellt'}},
{id:'guemlige',de:'Geh immer geradeaus nach Gümligen und schau, ob Göde Gödels Geranien immer noch nach Gümligen schauen.',
be:{parts:['Gang gäng gredi','gäge Gümlige','go gugge,','g’ob Göde Gödels','Geranium gäng no','gäge Gümlige gugge.'],text:'Gang gäng gredi gäge Gümlige go gugge, g’ob Göde Gödels Geranium gäng no gäge Gümlige gugge.'}},
{id:'samichlaus',de:'Das Christkind und der Samichlaus essen zum Znüni Guetzli und Käseküchlein aus dem Küchenschränkchen.',
zh:{parts:['S Christchindli','und de Samichlaus','ässed zum Znüni','Guetzli und','Chäschüechli usem','Chuchichäschtli.'],text:'S Christchindli und de Samichlaus ässed zum Znüni Guetzli und Chäschüechli usem Chuchichäschtli.',original:'S Christchindli und dä Samichlaus ässäd zum Z’Nüni Guetzli und Chäschüechli usem Chuchichäschtli.'}}
];
const twistSet=()=>twisters.filter(t=>t[dialect]);
let twist={at:0,step:'slow',syl:0};
const twistMet=t=>!!book().twists?.[t.id];
function twistOpen(at=0){stopCapture(true);pause();cleanRecordings();turn=0;twist={at:clamp(at,0,twistSet().length-1),step:'slow',syl:0}}
function twistStack(parts){
const longest=Math.max(...parts.map(x=>[...x].length)),short=$('#case')?.classList?.contains?.('short'),room=short?330:470;
return Math.floor(Math.min(128,356/(longest*.555),room/(parts.length*1.02)))
}
function twistPage(){
const set=twistSet(),t=set[Math.min(twist.at,set.length-1)],mine=t[dialect],n=mine.parts.length,live=recording();
const photo=['chuchi','chlaemmt'].includes(t.id)?'Bakery':t.id==='chaes'?'Bakery':t.id==='samichlaus'?'North':t.id==='spiez'?'Dusk':cityPhoto();
const shell=(cls,inner)=>`<section class="night nightPage trailRound twistPage ${cls}">${photoShot(photo,'ask')}${inner}</section>`;
if(twist.step==='list')return shell('is-list',`${top('Zungenbrecher','',round('back','close','Schliessen'))}
  <div class="twistList scroll">${set.map((x,i)=>btn('twist:'+i,`<b ${gsw} class="${x[dialect].text.includes(' ')?'line':''}">${esc(x[dialect].text)}</b>${twistMet(x)?ico('check',22):''}`,twistMet(x)?'met':'')).join('')}</div>
  <div class="dashFoot">${primary('back','Fertig')}</div>`);
const head=top('Zungenbrecher',btn('twistAll',(twist.at+1)+' von '+set.length,'pill','Alle Zungenbrecher'),round('back','close','Schliessen'));
if(twist.step==='slow'){
const word=!mine.text.includes(' '),last=twist.syl>=n-1;
return shell('is-slow',`${head}<button data-do="twistNext" class="twistStack" ${gsw} aria-label="${esc(mine.text)}" style="font-size:${twistStack(mine.parts)}px">${mine.parts.map((x,i)=>`<span class="${i<=twist.syl?'lit':''}">${esc(x)}</span>`).join('')}</button>
  <p class="twistDe">${esc(t.de)}</p>
  <div class="dashFoot">${primary('twistNext',last?'Jetzt am Stück':word?'Nächste Silbe':'Nächster Teil')}</div>`)
}
const both=ownVoice[0]&&ownVoice[1]&&!live;
const small=$('#case')?.classList?.contains?.('short'),size=mine.text.includes(' ')?phraseFit(mine.text,{max:52,height:small?150:235}):Math.min(76,Math.floor(352/(mine.text.length*.482)));
return shell('is-whole',`${head}<div class="twistWhole"><h1 ${gsw} class="${mine.text.includes(' ')?'':'oneWord'}" style="font-size:${size}px">${esc(holdSmall(mine.text))}</h1>${t.ch||t.de.length<60?`<p class="twistDe">${t.ch?'«ch» klingt immer wie in «Bach».':esc(t.de)}</p>`:''}</div>
 <div class="twistVoice">${btn('twistRec',ico(live?'stop':'mic',38,true),'sayMic '+(live?'onAir':''),live?'Stopp':ownVoice[0]?'Neu aufnehmen':'Aufnahme starten')}<b id="timeRec">${live?'Stopp':ownVoice[0]?'Nochmal aufnehmen':'Aufnehmen'}</b>
 <div class="twistTakes">${live?'':ownVoice[0]?btn('playMe:0',ico('play',18,true)+(ownVoice[1]?'Erster Versuch':'Anhören'),'hearPill')+(both?btn('playMe:1',ico('play',18,true)+'Letzter Versuch','hearPill'):''):'<small>Die Aufnahme bleibt auf deinem Gerät.</small>'}</div></div>
 <div class="footZone two">${btn('twistSlow','Langsam','secondary')}${primary('twistDone','Weiter')}</div>`)
}
function twistFinish(){
const set=twistSet(),t=set[twist.at],b=book(),day=today(),log=b.twists??={};
if(ownVoice[0]&&log[t.id]!==day)historyFor(day,true).spoken++;
log[t.id]=day;
if(set.every(x=>log[x.id]===day)&&log.round!==day){log.round=day;logRound({kind:'Zungenbrecher',points:set.length});cue('goal')}else cue('step');
storeIt();
if(twist.at+1<set.length)twistOpen(twist.at+1);else{twistOpen(0);twist.step='list'}
draw()
}
const twistEntry=()=>btn('twist','Zungenbrecher','quietLink');
function twistRows(term){
if(term.length<3)return '';
return twistSet().map((t,i)=>!t[dialect].text.includes(' ')&&[t.de,t[dialect].text].some(x=>norm(x).includes(term))?`<div class="wordEntry twistRow">${btn('twist:'+i,`<b ${gsw}>${esc(t[dialect].text)}</b><small>Zungenbrecher</small>`)}</div>`:'').join('')
}
const openWord=c=>openCard(c)||savedWord(c),shelfLevel=()=>wordLevel<0?peak:wordLevel;
function gateWords_app(level){
return withLuck('tor'+dialect+level,()=>{
const list=[];for(const c of deal(bank.filter(c=>grade(c)===level&&c.pack&&['noun','sentence','question','verb'].includes(cardNote(c).kind)&&!alike(c)&&c[dialect].length>5&&c[dialect].length<=13&&c.de.length<=22)))if(!list.some(x=>clash(x,c)||x.pack===c.pack)&&list.push(c)===3)break;
return list
})
}
function wordGate(level,met){
const p=D.Mountains[level],count=num(bank.filter(c=>grade(c)===level).length);
return `<section class="collector night gateShelf">${photoShot(p.name,'ask')}
 <div class="collectHead"><h1>Wörter</h1>${streakBtn()}${dialectBtn()}${round('dictOpen','search','Wörterbuch')}</div>
 <div class="scroll" id="library"><div class="wordsList gateTop">${filterBar()}</div>
 <div class="wordGate">${gateWords(level).map(c=>`<p>${dialectWord(c[dialect],'b')}<span>${esc(c.de)}</span></p>`).join('')}
 <h2>${count} Wörter auf Stufe ${levels[level]}</h2>${primary('premium','Mit Premium lernen')}</div>
 ${met?`<div class="wordsList"><h2>Schon gelernt</h2><div id="entries">${rows()}</div></div>`:''}</div>${nav('woerter')}</section>`
}
const drillPages={blitz:dashPage,zungenbrecher:twistPage};
panels.blitz='60 Sekunden';panels.zungenbrecher='Zungenbrecher';
if(typeof studyPlaces!=='undefined')for(const p of ['blitz','zungenbrecher'])studyPlaces.add(p);
function drillAction(a,arg,i,extra){
const q=place==='spiel'&&play?play.queue[0]:null;
if(a==='choose'&&drillTypes.has(q?.type)){if(i<q.a.length){checkAnswer(q.a[i]);drillPaint()}return true}
switch(a){
case 'pair':tapPair(arg,Number(extra));return true;
case 'typeKey':typeLetter(arg);return true;
case 'takeTile':takeTile(i);return true;
case 'writeTiles':if(q?.type==='write'&&!play.answer&&!q.tiles){q.tiles=letterTiles(q.yes);q.picked=[];cue('select');draw()}return true;
case 'writeCheck':if(place==='schreiben')return false;submitWriting();return true;
case 'blitz':dashOpen();cue('select');go('blitz');return true;
case 'twist':twistOpen(arg?i:0);cue('select');if(place==='zungenbrecher')draw();else go('zungenbrecher');return true
}
if(place==='blitz')switch(a){
case 'dashGo':dashGo(arg!=='calm');return true;
case 'dash':dashPick(i);return true;
case 'dashLevels':sheet('Welche Stufe?',`<div class="levelTiles">${levels.map((l,j)=>levelReady(j)?btn('dashLevel:'+j,`<b>${l}</b><small>${blitzBest(j)?'Bestwert '+blitzBest(j):D.Mountains[j].peak}</small>`,dash?.level===j?'picked':''):'').join('')}</div>`);return true;
case 'dashLevel':if(levelReady(i)){dashOpen(i);cue('select')}dismiss();draw();return true;
case 'dashWords':{const list=(dash?.missed||[]).map(findWord).filter(Boolean).slice(0,8);if(list.length){trail=['start'];launch('Wiederholen',mixFor(list))}return true}
}
if(place==='zungenbrecher')switch(a){
case 'twistNext':if(twist.syl<twistSet()[twist.at][dialect].parts.length-1){twist.syl++;cue('step')}else{twist.step='whole';cue('select')}
if(twist.step==='slow'&&$('#screen .twistStack'))twistLight();else draw();return true;
case 'twistSlow':stopCapture(true);twist.step='slow';twist.syl=0;cue('tap');draw();return true;
case 'twistRec':if(!recording())turn=ownVoice[0]?1:0;capture();return true;
case 'twistDone':if(recording()){stopCapture();return true}twistFinish();return true;
case 'twistAll':stopCapture(true);twist.step='list';cue('tap');draw();return true
}
return false
}
function twistLight(){
const parts=twistSet()[twist.at][dialect].parts,main=$('#screen .dashFoot .main');
all('#screen .twistStack span').forEach((x,i)=>x.classList.toggle('lit',i<=twist.syl));
if(main&&twist.syl>=parts.length-1){main.textContent='Jetzt am Stück';translatePage()}
}
function bindDrills(){
if(place==='zungenbrecher'&&!mem.dialect&&!trail.length)trail=['willkommen'];
if(place!=='blitz'&&dash)dash=null;
if(place!=='zungenbrecher'&&(twist.at||twist.syl||twist.step!=='slow'))twist={at:0,step:'slow',syl:0};
if(place==='blitz'&&dash?.phase==='run'&&!dashClock){dash.stamp=performance.now();dashClock=setInterval(dashTick,80)}
if(place!=='blitz'&&dashClock){clearInterval(dashClock);dashClock=0}
}
function openRoute(){
const fits=i=>levelFree(i)&&progress(i)<total(i);
if(fits(peak))return peak;
for(let i=peak+1;i<6;i++)if(fits(i))return i;
for(let i=0;i<peak;i++)if(fits(i))return i;
return -1
}
function practiceLevel(){
if(levelFree(peak))return peak;
for(let i=5;i>=0;i--)if(levelFree(i)&&progress(i))return i;
return 0
}
function standOn(i){if(i!==peak){peak=i;storeIt()}}
function walkOn(){
const i=openRoute();if(i<0)return false;
standOn(i);newNode(currentIndex());return true
}
const repeatCount=()=>reviewCards().length;
function practiseAgain(){
standOn(practiceLevel());
if(repeatCount()>=3)gameAction('review');else freshMix()
}
const packHere=()=>activePack()||cat[peak][0];
const germanVoice=()=>hasNative()||!!globalThis.speechSynthesis?.getVoices?.().some(v=>v.localService&&/^de[-_]/i.test(v.lang));
const questMinutes=()=>typeof goalMinutes==='function'?goalMinutes():({1:10,2:20,4:30}[getPlan().goal]||getPlan().goal);
const routeLeft=()=>{const i=openRoute();return i<0?0:total(i)-progress(i)};
const sentenceCards=()=>{
const units=cat[practiceLevel()],here=practiceLevel()===peak?stageIndex():units.length;
return units.filter((u,i)=>!u.core&&i<=Math.max(4,here)).flatMap(u=>u.cards).filter(c=>{const n=c.example?.[dialect]?.split(' ').length;return n>=3&&n<=7})
};
const questPool={
rounds:{kind:0,icon:'flag',max:m=>m<=10?2:m<=20?3:m<=30?4:5,label:n=>n+' Runden abschliessen',now:r=>dailyDone(),start:()=>walkOn()||practiseAgain()},
minutes:{kind:0,icon:'rise',can:()=>typeof studyMinutes==='function',max:m=>Math.min(30,Math.max(5,Math.round(m*.12)*5)),label:n=>n+' Minuten lernen',now:()=>studyMinutes(today()),start:()=>walkOn()||practiseAgain()},
hits:{kind:0,icon:'check',max:m=>m<=10?10:m<=20?15:m<=30?20:30,label:n=>n+' richtige Antworten',now:r=>r.hits,start:()=>walkOn()||practiseAgain()},
up:{kind:0,icon:'tour',can:()=>routeLeft()>=4,max:m=>m<=15?1:m<=30?2:3,label:n=>n===1?'Eine Runde weiter bergauf':n+' Runden weiter bergauf',now:r=>r.up||0,start:walkOn},
listen:{kind:1,icon:'phones',max:m=>m<=20?3:5,label:n=>n+' Hörfragen lösen',now:r=>r.kinds.listen||0,start:listenRound},
speak:{kind:1,icon:'mic',max:m=>m<=20?2:4,label:n=>n+' Antworten sprechen',now:r=>r.spoken,start:()=>{standOn(practiceLevel());go('frei')}},
order:{kind:1,icon:'list',can:()=>(peak>0||stageIndex()>=4)&&sentenceCards().length>=8,max:m=>m<=20?3:5,label:n=>n+' Sätze bauen',now:r=>r.kinds.order||0,start:sentenceRound},
talk:{kind:1,icon:'talk',max:()=>1,label:()=>'Ein Gespräch führen',now:r=>r.talks||0,start:()=>{standOn(practiceLevel());go('mitreden')}},
cards:{kind:1,icon:'book',can:()=>Object.keys(book().recall).length>=10,max:()=>10,label:n=>n+' Karteikarten üben',now:r=>r.kinds.flash||0,start:cardRound},
clean:{kind:2,icon:'star',max:()=>1,label:()=>'Eine Runde ohne Fehler',now:r=>r.clean||0,start:()=>walkOn()||practiseAgain()},
combo:{kind:2,icon:'rise',max:m=>m<=10?4:5,label:n=>n+' richtige in Folge',now:r=>r.combo||0,start:()=>walkOn()||practiseAgain()},
again:{kind:2,icon:'turn',can:()=>repeatCount()>=6,max:m=>m<=20?5:Math.min(8,repeatCount()),label:n=>n+' Wörter auffrischen',now:r=>r.again||0,start:practiseAgain},
words:{kind:2,icon:'word',can:()=>routeLeft()>=6,max:m=>m<=20?3:5,label:n=>n+' neue Wörter lernen',now:r=>r.fresh||0,start:walkOn}
};
function listenRound(){
standOn(practiceLevel());
const clips=audioVocabulary(),own=packHere().cards.filter(c=>!clips.includes(c));
const pool=germanVoice()?[...shuffle(clips).slice(0,2),...shuffle(own).slice(0,3)]:shuffle(clips);
launch('Hörtraining',shuffle(pool).slice(0,5).map(listenTask))
}
function sentenceRound(){
standOn(practiceLevel());
const seen=new Set(),pool=shuffle(sentenceCards()).filter(c=>{const s=c.example[dialect];return !seen.has(s)&&seen.add(s)});
launch('Sätze bauen',pool.slice(0,5).map(phrasePuzzle))
}
function cardRound(){
standOn(practiceLevel());
const b=book(),pool=shuffle(bank.filter(c=>b.recall[c.id])).sort((x,y)=>Number(!!dueWord(y))-Number(!!dueWord(x)));
flashRun((pool.length?pool:packHere().cards).slice(0,10))
}
function dice(seed){let a=seed>>>0;return ()=>{a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return ((t^t>>>14)>>>0)/4294967296}}
function questBook(){
const b=book(),t=today();
if(b.quests?.day===t&&b.quests.list?.every(q=>questPool[q.id]))return b.quests;
const row=historyFor(t),m=questMinutes(),old=(b.quests?.list||[]).map(q=>q.id),roll=dice(t*2654435761+dialects.indexOf(dialect)*977);
const firstDay=!Object.keys(b.days).some(d=>+d<t);
const list=firstDay?[{id:'rounds',max:2},{id:'listen',max:3},{id:'combo',max:3}]:[0,1,2].map(kind=>{
const fit=Object.keys(questPool).filter(id=>{const q=questPool[id];return q.kind===kind&&(!q.can||q.can())}).map(id=>({id,max:questPool[id].max(m)}));
const open=fit.filter(q=>questPool[q.id].now(row)<q.max),fresh=open.filter(q=>!old.includes(q.id));
const from=fresh.length?fresh:open.length?open:fit;return from[Math.floor(roll()*from.length)]
});
return b.quests={day:t,list:list.map(q=>({...q,done:false})),bonus:false}
}
function dailyQuests(){
const row=historyFor(today());
return questBook().list.map(q=>{const p=questPool[q.id],now=q.done?q.max:Math.min(q.max,p.now(row)||0);return {id:q.id,label:p.label(q.max),icon:p.icon,now,max:q.max,done:q.done||now>=q.max}})
}
const questsLeft=()=>dailyQuests().filter(q=>!q.done).length;
let questNews=[];
const questPoints=10,questBonus=20;
function settleQuests(){
const q=questBook(),row=historyFor(today());let won=0;
for(const x of q.list)if(!x.done&&questPool[x.id].now(row)>=x.max){x.done=true;won++;addPoints(questPoints);questNews.push(questPool[x.id].label(x.max))}
if(won&&!q.bonus&&q.list.every(x=>x.done)){
q.bonus=true;const b=book();b.questDays=(b.questDays||0)+1;addPoints(questBonus);
queueMoment({type:'quests',labels:q.list.map(x=>questPool[x.id].label(x.max)),points:q.list.length*questPoints+questBonus})
}
return won
}
function questRow(q){
return btn('quest:'+q.id,`<b>${q.label}</b><span>${q.done?'erledigt':q.now+' von '+q.max}</span><i class="wayLine" style="--walked:${(q.now/q.max).toFixed(3)}"><i></i></i>`,'questRow'+(q.done?' finished':''),q.label+', '+(q.done?'erledigt':q.now+' von '+q.max))
}
function questSheet(){
const list=dailyQuests(),left=list.filter(q=>!q.done).length;persist();
sheet('Aufgaben',`<div class="questRows">${list.map(questRow).join('')}</div>
 <p class="questFoot">${left?'Alle drei bringen dir 50 Punkte.':'Morgen gibt es neue Aufgaben.'}</p>
 ${btn('training','Frei üben','quietLink questFree')}${twistEntry()}`)
}
function questAction(a,arg){
if(a==='quests'){questSheet();cue('flip');return true}
if(a==='quest'){const q=questPool[arg];if(!q)return true;dismiss();trail=['start'];if(place==='ende'||place==='feier')place='start';q.start();return true}
return false
}
const pinGroups=['Gipfel','Unterwegs','Serie','Wörter','Können','Besonderes'];
function earnedList(){
const b=book(),had=b.pins||{},rows=Object.values(b.stats||{}),sum=f=>rows.reduce((n,r)=>n+(f(r)||0),0);
const words=Object.keys(b.recall).length,done=cat.reduce((n,a,i)=>n+a.reduce((t,_,j)=>t+Number([0,1,2].every(k=>completed(j*3+k,i))),0),0);
const s=streakInfo(),spoken=sum(r=>r.spoken),rounds=Object.values(b.days).reduce((x,y)=>x+y,0);
const list=[
['Erste Schritte','1 Etappe',done,1,'Uetliberg','1','schritt',1,'etappen','Etappen ansehen'],
['Wegweiser','5 Etappen',done,5,'Rigi','5','weiser',1,'etappen','Etappen ansehen'],
['Weitblick','30 Etappen',done,30,'Saentis','30','weitblick',1,'etappen','Etappen ansehen'],
['Kompass','100 Etappen',done,100,'Jungfrau','100','kompass',1,'etappen','Etappen ansehen'],
['Ausdauer','100 Runden',rounds,100,'Titlis','100','rucksack',1,'quests','Aufgaben ansehen'],
['Dranbleiben','7 Tage in Folge',s.best,7,'Dusk','7','feuer7',2,'tag','Serie ansehen'],
['Hüttenlicht','30 Tage in Folge',s.best,30,'Dusk','30','feuer30',2,'tag','Serie ansehen'],
['Augustfeuer','100 Tage in Folge',s.best,100,'Peak','100','feuer100',2,'tag','Serie ansehen'],
['Ein ganzes Jahr','365 Tage in Folge',s.best,365,'Peak','365','feuer365',2,'tag','Serie ansehen'],
['Ruhetag','1 Ruhetag genutzt',s.rested.size,1,'Rigi','1','ruhe',2,'tag','Serie ansehen'],
['Wortsammler','50 Wörter',words,50,'Zurich','50','edelweiss',3,'woerter','Wörter öffnen'],
['Wortschatz','250 Wörter',words,250,'Bern','250','enzian',3,'woerter','Wörter öffnen'],
['Wortwiese','1’000 Wörter',words,1000,'Titlis','1’000','alpenrose',3,'woerter','Wörter öffnen'],
['Bergkristall','2’500 Wörter',words,2500,'North','2’500','kristall',3,'woerter','Wörter öffnen'],
['Mitreden','5 Antworten gesprochen',spoken,5,'Bern','5','alphorn',4,'frei','Sprechen'],
['Klare Stimme','50 Antworten gesprochen',spoken,50,'Zurich','50','glocke',4,'frei','Sprechen'],
['Kafi und Gipfeli','10 Gespräche',sum(r=>r.talks),10,'Bakery','10','kafi',4,'mitreden','Gespräch wählen'],
['Echo','100 Hörfragen',sum(r=>r.kinds?.listen),100,'Saentis','100','echo',4,'studio','Hörstudio öffnen'],
['Bergsee','10 Runden ohne Fehler',sum(r=>r.clean),10,'Rigi','10','see',4,'quests','Aufgaben ansehen'],
['Steinmann','8 richtige in Folge',Math.max(0,...rows.map(r=>r.combo||0)),8,'Uetliberg','8','steinmann',4,'quests','Aufgaben ansehen'],
['Gute Karten','100 Karteikarten',sum(r=>r.kinds?.flash),100,'North','100','jass',4,'woerter','Karten öffnen'],
['Gipfelbuch','100 Wörter aufgefrischt',sum(r=>r.again),100,'Jungfrau','100','gipfelbuch',4,'review','Wiederholen'],
['Fondueabend','10 Tage mit allen Aufgaben',b.questDays||0,10,'Dusk','10','fondue',5,'quests','Aufgaben ansehen'],
['Frühaufsteher','Eine Runde vor 8 Uhr',b.hours?.early?1:0,1,'Bakery','8 Uhr','frueh',5,'quests','Aufgaben ansehen'],
['Schwarz auf Weiss','1 Stufentest bestanden',Object.keys(b.certificates||{}).length,1,'Zurich','1','test',5,'pruefung','Zu den Zertifikaten'],
...levels.map((code,i)=>[D.Mountains[i].peak,'Gipfeltest '+code,progress(i),total(i),D.Mountains[i].name,num(D.Mountains[i].height)+' m','gipfel'+i,0,'mount:'+i,'Zum Berg'])
];
for(const a of list)if(had[a[6]]&&a[2]<a[3])a[2]=a[3];
return list
}
const pinDone=a=>a[2]>=a[3];
function settlePins(){
const b=book(),quiet=!b.pins,mine=b.pins??={},won=[];
for(const a of earnedList())if(pinDone(a)&&!mine[a[6]]){mine[a[6]]=today();won.push(a[6])}
if(won.length&&!quiet){const rest=won.filter(id=>!id.startsWith('gipfel'));if(rest.length)queueMoment({type:'pin',ids:rest})}
return won
}
const pinPhoto=a=>D.media[a[4]+'.jpg']||shots[peak];
const pinFigure=a=>a[5].endsWith(' m')?figure(a[5].slice(0,-2),'m'):a[5].endsWith(' Uhr')?figure(a[5].slice(0,-4),'Uhr'):figure(a[5]);
const pinLine=a=>a[1].startsWith(a[5]+' ')?a[1].slice(a[5].length+1):a[1];
const pinScene=(a,ty=500)=>photoShot(a[4],'open',201,ty);
const pinShare=a=>(Math.min(a[2],a[3])/a[3]).toFixed(3);
function nextPin(list=earnedList()){
return list.filter(a=>!pinDone(a)&&(a[7]||levelFree(+a[6].at(-1)))).sort((a,b)=>b[2]/b[3]-a[2]/a[3]||a[3]-b[3])[0]
}
function pinBoard(){
const list=earnedList(),next=nextPin(list),row=a=>{
const i=list.indexOf(a),done=pinDone(a);
return btn('earnInfo:'+i,`<b>${a[0]}</b><span>${done?a[7]?a[1]:a[5]:num(Math.min(a[2],a[3]))+' von '+num(a[3])}</span>`,'pinRow'+(done?' earned':''),a[0]+', '+a[1]+(done?', erreicht':''))};
sheet('Erfolge',`<div class="pinList">${next?btn('earnInfo:'+list.indexOf(next),`<img alt="" src="${pinPhoto(next)}"><b>${next[0]}</b><span>${num(Math.min(next[2],next[3]))} von ${next[7]?next[1]:num(next[3])}</span><i class="wayLine" style="--walked:${pinShare(next)}"><i></i></i>`,'nextPin','Als Nächstes '+next[0]):''}
 ${pinGroups.map((name,g)=>`<h3>${name}</h3>${list.filter(a=>a[7]===g).sort((a,b)=>Number(pinDone(b))-Number(pinDone(a))).map(row).join('')}`).join('')}</div>`)
}
function pinDetail(i){
const a=earnedList()[i];if(!a)return;
const done=pinDone(a),when=book().pins?.[a[6]];
sheet(a[0],`<div class="pinView ${done?'earned':''}" style="--warm:${done?.75:0}">${pinScene(a,300*874/onPage(874))}<div>${pinFigure(a)}<p>${pinLine(a)}</p>${done?when?`<small>${dayName(when)}</small>`:'':`<i class="wayLine" style="--walked:${pinShare(a)}"><i></i></i><small>${num(Math.min(a[2],a[3]))} von ${num(a[3])}</small>`}</div></div>${primary(a[8],a[9])}`)
}
const gearPage=()=>home(),gearAction=()=>false;
function bindGear(){}
const walkTongues=[['de','Deutsch','Hallo'],['en','English','Hello'],['fr','Français','Bonjour'],['it','Italiano','Ciao'],['pt','Português','Olá'],['sq','Shqip','Tungjatjeta'],['es','Español','Hola']];
const readyTongues=['de'],tongueChoice=()=>walkTongues.filter(t=>readyTongues.includes(t[0]));
const walkWords={
learn:['Lern Schweizerdeutsch','Learn Swiss German','Apprends le suisse allemand','Impara lo svizzero tedesco','Aprende suíço-alemão','Mëso gjermanishten zvicerane','Aprende alemán suizo'],
begin:['Los geht’s','Let’s go','C’est parti','Si parte','Vamos','Nisemi','Vamos'],
skip:['Überspringen','Skip','Passer','Salta','Saltar','Kapërce','Saltar'],
back:['Zurück','Back','Retour','Indietro','Voltar','Kthehu','Atrás'],
close:['Schliessen','Close','Fermer','Chiudi','Fechar','Mbyll','Cerrar'],
next:['Weiter','Continue','Continuer','Avanti','Continuar','Vazhdo','Continuar'],
apply:['Übernehmen','Apply','Appliquer','Applica','Aplicar','Zbato','Aplicar'],
step:['Schritt {n} von {m}','Step {n} of {m}','Étape {n} sur {m}','Passo {n} di {m}','Passo {n} de {m}','Hapi {n} nga {m}','Paso {n} de {m}'],
undo:['Doch behalten','Keep my progress','Garder ma progression','Tieni i miei progressi','Manter o meu progresso','Mbaj përparimin tim','Conservar mi progreso'],
tongue:['Welche Sprache sprichst du am besten?','Which language do you speak best?','Quelle langue parles-tu le mieux ?','Quale lingua parli meglio?','Que língua falas melhor?','Cilën gjuhë e flet më mirë?','¿Qué idioma hablas mejor?'],
only:['','For now, the course explains most meanings in German only.','Pour l’instant, le cours explique la plupart des mots en allemand seulement.','Per ora il corso spiega quasi tutto solo in tedesco.','Por agora, o curso explica quase tudo só em alemão.','Tani për tani, kursi i shpjegon shumicën e fjalëve vetëm në gjermanisht.','De momento, el curso explica casi todo solo en alemán.'],
about:['ca. {t}','approx. {t}','env. {t}','ca. {t}','aprox. {t}','rreth {t}','aprox. {t}'],
region:['Welcher Dialekt?','Which dialect?','Quel dialecte ?','Quale dialetto?','Que dialeto?','Cili dialekt?','¿Qué dialecto?'],
zh:['Zürichdeutsch','Zurich German','Zurichois','Zurighese','Dialeto de Zurique','Dialekti i Cyrihut','Dialecto de Zúrich'],
be:['Berndeutsch','Bernese German','Bernois','Bernese','Dialeto de Berna','Dialekti i Bernës','Dialecto de Berna'],
play:['Anhören','Listen','Écouter','Ascolta','Ouvir','Dëgjo','Escuchar'],
what:['Was heisst das?','What does it mean?','Qu’est-ce que ça veut dire ?','Che cosa significa?','O que significa?','Çfarë do të thotë?','¿Qué significa?'],
g01:['Guten Tag','Hello','Bonjour','Buongiorno','Bom dia','Mirëdita','Buenos días'],
g02:['Guten Tag zusammen','Hello everyone','Bonjour à tous','Buongiorno a tutti','Bom dia a todos','Mirëdita të gjithëve','Buenos días a todos'],
g09:['Tschüss','Bye','À plus','Ci vediamo','Até logo','Mirupafshim','Hasta luego'],
g12:['Danke','Thank you','Merci','Grazie','Obrigado','Faleminderit','Gracias'],
pick:['In der Bäckerei sind schon Leute. Was sagst du?','There are people in the bakery already. What do you say?','Il y a déjà du monde à la boulangerie. Que dis-tu ?','In panetteria c’è già gente. Che cosa dici?','Já há pessoas na padaria. O que dizes?','Në furrë ka tashmë njerëz. Çfarë thua?','En la panadería ya hay gente. ¿Qué dices?'],
means:['Das heisst «{y}».','That means “{y}”.','Ça veut dire « {y} ».','Vuol dire «{y}».','Quer dizer «{y}».','Kjo do të thotë «{y}».','Eso significa «{y}».'],
good:['Genau','Exactly','Exactement','Esatto','Isso mesmo','Pikërisht','Exacto'],
say:['Jetzt du. Sag es laut.','Your turn. Say it out loud.','À toi. Dis-le à voix haute.','Tocca a te. Dillo ad alta voce.','Agora tu. Diz em voz alta.','Tani ti. Thuaje me zë.','Ahora tú. Dilo en voz alta.'],
said:['Gesagt','I said it','C’est dit','Detto','Já disse','E thashë','Dicho'],
hush:['Gerade lieber leise','Not out loud right now','Plutôt en silence','Adesso in silenzio','Agora em silêncio','Tani në heshtje','Ahora en silencio'],
firstzh:['Dein erster Satz auf Zürichdeutsch','Your first phrase in Zurich German','Ta première phrase en zurichois','La tua prima frase in zurighese','A tua primeira frase no dialeto de Zurique','Fraza jote e parë në dialektin e Cyrihut','Tu primera frase en dialecto de Zúrich'],
firstbe:['Dein erster Satz auf Berndeutsch','Your first phrase in Bernese German','Ta première phrase en bernois','La tua prima frase in bernese','A tua primeira frase no dialeto de Berna','Fraza jote e parë në dialektin e Bernës','Tu primera frase en dialecto de Berna'],
why:['Warum Schweizerdeutsch?','Why Swiss German?','Pourquoi le suisse allemand ?','Perché lo svizzero tedesco?','Porquê suíço-alemão?','Pse gjermanishtja zvicerane?','¿Por qué alemán suizo?'],
work:['Arbeit','Work','Travail','Lavoro','Trabalho','Puna','Trabajo'],
family:['Partner und Familie','Partner and family','Couple et famille','Partner e famiglia','Parceiro e família','Partneri dhe familja','Pareja y familia'],
friends:['Freunde','Friends','Amis','Amici','Amigos','Miqtë','Amigos'],
everyday:['Alltag','Everyday life','Vie de tous les jours','Vita di ogni giorno','Dia a dia','Jeta e përditshme','Día a día'],
school:['Schule und Kinder','School and children','École et enfants','Scuola e figli','Escola e filhos','Shkolla dhe fëmijët','Colegio e hijos'],
curious:['Neugier','Curiosity','Curiosité','Curiosità','Curiosidade','Kureshtja','Curiosidad'],
level:['Was verstehst du schon?','How much do you understand?','Que comprends-tu déjà ?','Quanto capisci già?','O que já percebes?','Sa kupton tashmë?','¿Cuánto entiendes ya?'],
level0:['Ich fange neu an','I’m just starting','Je débute','Parto da zero','Estou a começar','Sapo po filloj','Empiezo de cero'],
level1:['Kurze Sätze im Alltag','Short everyday sentences','Des phrases courtes du quotidien','Frasi brevi di ogni giorno','Frases curtas do dia a dia','Fjali të shkurtra të përditshme','Frases cortas del día a día'],
level2:['Gespräche über Vertrautes','Chats about familiar things','Des échanges sur des sujets familiers','Conversazioni su temi familiari','Conversas sobre temas conhecidos','Biseda për tema të njohura','Charlas sobre temas conocidos'],
level3:['Das meiste bei der Arbeit','Most of what’s said at work','Presque tout au travail','Quasi tutto al lavoro','Quase tudo no trabalho','Shumicën në punë','Casi todo en el trabajo'],
level4:['Längere Diskussionen','Longer discussions','De longues discussions','Discussioni lunghe','Discussões longas','Diskutime të gjata','Debates largos'],
level5:['Auch Witz und Ironie','Jokes and irony too','Même l’humour et l’ironie','Anche battute e ironia','Também piadas e ironia','Edhe shakatë dhe ironinë','También bromas e ironía'],
here:['Hier starte ich','I’ll start here','Je commence ici','Comincio qui','Começo aqui','Filloj këtu','Empiezo aquí'],
quick:['Lieber kurz testen','Take a quick test instead','Faire plutôt un petit test','Meglio un breve test','Prefiro um teste rápido','Më mirë një test i shkurtër','Mejor un test rápido'],
reveal:['Bedeutung zeigen','Show meaning','Voir le sens','Mostra il significato','Mostrar o significado','Trego kuptimin','Ver el significado'],
dunno:['Weiss ich nicht','I don’t know','Je ne sais pas','Non lo so','Não sei','Nuk e di','No lo sé'],
found:['Unser Vorschlag für deinen Start','Our suggestion for your start','Notre proposition pour ton départ','La nostra proposta per la partenza','A nossa sugestão para o teu início','Propozimi ynë për nisjen tënde','Nuestra propuesta para empezar'],
score:['{a} von {b} Sätzen verstanden. Du entscheidest.','You understood {a} of {b} sentences. It’s your choice.','{a} phrases comprises sur {b}. C’est toi qui décides.','Hai capito {a} frasi su {b}. Decidi tu.','Percebeste {a} de {b} frases. A decisão é tua.','Kuptove {a} nga {b} fjali. Ti vendos.','Has entendido {a} de {b} frases. Tú decides.'],
take:['Auf {x} starten','Start at {x}','Commencer en {x}','Parti da {x}','Começar em {x}','Fillo në {x}','Empezar en {x}'],
own:['Selbst wählen','Choose myself','Choisir moi-même','Scelgo io','Escolher eu','E zgjedh vetë','Elegir yo'],
fork:['Zwei gute Wege','Two good ways','Deux bons chemins','Due buone strade','Dois bons caminhos','Dy rrugë të mira','Dos buenos caminos'],
freeNote:['A1 und A2 sind gratis. B1 bis C2 gehören zu Premium.','A1 and A2 are free. B1 to C2 are part of Premium.','A1 et A2 sont gratuits. B1 à C2 font partie de Premium.','A1 e A2 sono gratis. I livelli da B1 a C2 fanno parte di Premium.','A1 e A2 são grátis. B1 a C2 fazem parte do Premium.','A1 dhe A2 janë falas. B1 deri C2 janë pjesë e Premium.','A1 y A2 son gratis. De B1 a C2 forman parte de Premium.'],
allFree:['Dein ganzer Weg ist gratis.','Your whole route is free.','Tout ton parcours est gratuit.','Tutto il tuo percorso è gratis.','Todo o teu percurso é grátis.','E gjithë rruga jote është falas.','Toda tu ruta es gratis.'],
freeFrom:['Gratis auf {x} starten','Start free at {x}','Commencer gratuitement en {x}','Parti gratis da {x}','Começar grátis em {x}','Fillo falas në {x}','Empezar gratis en {x}'],
premFrom:['Mit Premium auf {x} starten','Start at {x} with Premium','Commencer en {x} avec Premium','Parti da {x} con Premium','Começar em {x} com Premium','Fillo në {x} me Premium','Empezar en {x} con Premium'],
free:['gratis','free','gratuit','gratis','grátis','falas','gratis'],
paid:['mit Premium','with Premium','avec Premium','con Premium','com Premium','me Premium','con Premium'],
goal:['Wo willst du hin?','How far do you want to go?','Jusqu’où veux-tu aller ?','Fin dove vuoi arrivare?','Até onde queres ir?','Deri ku do të arrish?','¿Hasta dónde quieres llegar?'],
goal0:['Grüssen und bestellen','Say hello and order','Saluer et commander','Salutare e ordinare','Cumprimentar e pedir','Të përshëndesësh dhe të porosisësh','Saludar y pedir'],
goal1:['Den Alltag selbst meistern','Handle everyday life','Te débrouiller au quotidien','Cavartela ogni giorno','Desenrascar-te no dia a dia','T’ia dalësh në përditshmëri','Manejarte en el día a día'],
goal2:['Mitreden','Join the conversation','Participer aux conversations','Partecipare alle conversazioni','Participar nas conversas','Të marrësh pjesë në biseda','Participar en la conversación'],
goal3:['Im Beruf sicher sein','Feel confident at work','Être à l’aise au travail','Muoverti bene al lavoro','Estar à vontade no trabalho','Të flasësh lirshëm në punë','Moverte con soltura en el trabajo'],
goal4:['Flüssig diskutieren','Discuss fluently','Discuter avec aisance','Discutere con scioltezza','Discutir com fluência','Të diskutosh rrjedhshëm','Debatir con fluidez'],
goal5:['Witz und Ironie verstehen','Get the jokes and the irony','Saisir l’humour et l’ironie','Cogliere battute e ironia','Perceber piadas e ironia','Të kuptosh shakatë dhe ironinë','Entender bromas e ironía'],
minutes:['Wie viel Zeit am Tag?','How much time a day?','Combien de temps par jour ?','Quanto tempo al giorno?','Quanto tempo por dia?','Sa kohë në ditë?','¿Cuánto tiempo al día?'],
unit:['Minuten','minutes','minutes','minuti','minutos','minuta','minutos'],
arrive:['{p} in etwa {t}','{p} in about {t}','{p} dans environ {t}','{p} tra circa {t}','{p} em cerca de {t}','{p} për rreth {t}','{p} en cerca de {t}'],
guess:['Schätzung ab {s}: jeden Tag, mit Wiederholen','Estimate from {s}: every day, with reviews','Dès {s}, chaque jour, révisions comprises','Stima da {s}: ogni giorno, con ripassi','Desde {s}, todos os dias, com revisões','Vlerësim nga {s}: çdo ditë, me përsëritje','Desde {s}, cada día, con repasos'],
days:['1 Tag|{n} Tagen','1 day|{n} days','1 jour|{n} jours','1 giorno|{n} giorni','1 dia|{n} dias','1 ditë|{n} ditë','1 día|{n} días'],
weeks:['1 Woche|{n} Wochen','1 week|{n} weeks','1 semaine|{n} semaines','1 settimana|{n} settimane','1 semana|{n} semanas','1 javë|{n} javë','1 semana|{n} semanas'],
years:['1 Jahr|{n} Jahren','1 year|{n} years','1 an|{n} ans','1 anno|{n} anni','1 ano|{n} anos','1 vit|{n} vjet','1 año|{n} años'],
months:['1 Monat|{n} Monaten','1 month|{n} months','1 mois|{n} mois','1 mese|{n} mesi','1 mês|{n} meses','1 muaj|{n} muaj','1 mes|{n} meses'],
remind:['Wann hast du Zeit?','When do you have time?','Quand as-tu le temps ?','Quando hai tempo?','Quando tens tempo?','Kur ke kohë?','¿Cuándo tienes tiempo?'],
remindText:['Eine Erinnerung am Tag, ausser du hast schon geübt.','One reminder a day, unless you’ve already practised.','Un rappel par jour, sauf si tu as déjà pratiqué.','Un promemoria al giorno, salvo se ti sei già esercitato.','Um lembrete por dia, exceto se já praticaste.','Një kujtesë në ditë, përveç kur ke ushtruar tashmë.','Un recordatorio al día, salvo si ya has practicado.'],
remindOn:['Erinnerung einschalten','Turn on reminder','Activer le rappel','Attiva promemoria','Ativar lembrete','Aktivizo kujtesën','Activar recordatorio'],
remindOff:['Ohne Erinnerung','No reminder','Sans rappel','Senza promemoria','Sem lembrete','Pa kujtesë','Sin recordatorio'],
remindNo:['Mitteilungen sind in den iPhone-Einstellungen ausgeschaltet.','Notifications are turned off in iPhone Settings.','Les notifications sont désactivées dans les réglages de l’iPhone.','Le notifiche sono disattivate nelle impostazioni dell’iPhone.','As notificações estão desativadas nas definições do iPhone.','Njoftimet janë të fikura te cilësimet e iPhone-it.','Las notificaciones están desactivadas en los ajustes del iPhone.'],
clock:['Uhrzeit','Time','Heure','Ora','Hora','Ora','Hora'],
morning:['Morgen','Morning','Matin','Mattina','Manhã','Mëngjes','Mañana'],
noon:['Mittag','Midday','Midi','Mezzogiorno','Meio-dia','Mesditë','Mediodía'],
evening:['Abend','Evening','Soir','Sera','Noite','Mbrëmje','Noche'],
plan:['Deine Wanderung','Your hike','Ta randonnée','La tua escursione','A tua caminhada','Ecja jote','Tu ruta'],
today:['Heute','Today','Aujourd’hui','Oggi','Hoje','Sot','Hoy'],
perDay:['{n} Minuten am Tag','{n} minutes a day','{n} minutes par jour','{n} minuti al giorno','{n} minutos por dia','{n} minuta në ditë','{n} minutos al día'],
topics:['{n} Etappen zu «{w}»','{n} stages on “{w}”','{n} étapes sur « {w} »','{n} tappe su «{w}»','{n} etapas sobre «{w}»','{n} etapa për «{w}»','{n} etapas sobre «{w}»'],
go:['Los','Start hiking','En route','In cammino','A caminho','Nisu','En marcha'],
save:['Speichern','Save','Enregistrer','Salva','Guardar','Ruaj','Guardar'],
choose:['Wählen','Choose','Choisir','Scegli','Escolher','Zgjidh','Elegir'],
chGoal:['Ziel','Goal','Objectif','Meta','Objetivo','Synimi','Meta'],
chTime:['Zeit','Time','Temps','Tempo','Tempo','Koha','Tiempo'],
chWhy:['Grund','Reason','Raison','Motivo','Motivo','Arsyeja','Motivo'],
chLevel:['Stufe','Level','Niveau','Livello','Nível','Niveli','Nivel']
};
const walkLines={};
const walkSamples=['w-a1-einladen-03','w-a2-gestern-03','w-b1-schnuppertag-02','w-b2-jass-03','w-c1-fahrdienst-03','w-c2-umdeuten-01'];
const walkTests=[
['w-a1-dinge-10','w-a1-praxis-03','w-a1-einladen-09','w-a1-haltestelle-02'],
['w-a2-nachbarn-05','w-a2-abmachen-01','w-a2-beruf-03','w-a2-mittag-07'],
['w-b1-flick-01','w-b1-verlust-08','w-b1-finken-06','w-b1-kindergeburtstag-05'],
['w-b2-ruhe-09','w-b2-storen-10','w-b2-moebel-08','w-b2-gv-05'],
['w-c1-vertraulich-06','w-c1-deeskalieren-03','w-c1-reaktion-01','w-c1-verteilen-05'],
['w-c2-zumuten-03','w-c2-puenktlich-07','w-c2-korrigieren-08','w-c2-puenktlich-09']
];
const walkReasons={
work:['w-a2-team-01','a1-anruf a1-termin a2-beruf a2-team a2-erklaeren a2-mail a2-buero a2-mittag a2-arbeitszeit a2-unterwegs b1-tausch b1-aushilfe b1-zmittag b1-schnuppertag b1-berufsschule b1-druckerei b1-halle b1-klima b2-schnupper b2-weiterbildung b2-geld b2-stellensuche b2-einarbeitung b2-referenz b2-homeoffice b2-uek b2-wechsel b2-rapport b2-servieren b2-parkkarte b2-unterbruch b2-ehrung c1-rueckhalt c1-absprache c1-weitergeben c1-zwischenfall c1-rechtzeitig c1-verteilen c1-einspringen c1-grenze c1-beraten c1-angebote c1-sprache c1-umbau c1-nachbesprechung c2-fremdworte c2-vertagen c2-perspektive c2-telefon'],
family:['w-a1-freizeit-09','a1-familie a1-vom-bett a1-tisch a1-daheim a1-helfen a1-zusammen a1-laune a1-fest a1-einladen a2-hausputz a2-waesche a2-rezept a2-kita a2-gestern a2-missverstaendnis b1-ausflug b1-hund b1-kindergeburtstag b1-zopf b1-finken b2-betreuung b2-umleitung c1-vertraulich c1-deeskalieren c2-gestuerm c2-geschenkt c2-zumuten c2-umdeuten'],
friends:['w-a2-abmachen-07','a1-kurs a1-freizeit a1-getraenke a1-ausflug a1-sport a1-fest a1-einladen a2-lokal a2-training a2-kino a2-abmachen a2-absage a2-gestern b1-badi b1-tanz b1-konzert b1-camping b1-abstimmen b1-flohmi b2-probe b2-tandem b2-buehne b2-jass b2-bergbeiz b2-kino c1-zusage c1-mitfahrt c1-hinweis c2-antwort c2-zuerst c2-wahl c2-kollege c2-nahe c2-smalltalk'],
everyday:['w-a1-laeden-07','a1-laeden a1-obst a1-gemuese a1-franken a1-uhr a1-essen a1-anprobe a1-wegbeschreibung a1-haltestelle a1-gleis a1-paket a1-praxis a2-nachbarn a2-gemeinde a2-formular a2-bank a2-rechnung a2-abfall a2-baeckerei a2-theke a2-kasse a2-umtausch a2-billett a2-handy a2-apotheke b1-abgabe b1-verlust b1-waschkueche b1-zugersatz b1-altglas b1-brille b1-flaesche b1-hauswart b1-porto b1-hof b2-offerte b2-ruhe b2-abo b2-abo-wechsel b2-winter b2-keller b2-reparatur b2-kurier b2-strom b2-storen c1-beschwerde c1-netz c1-kosten c1-fahrdienst c1-mietraum c2-zaun c2-preis c2-bestellung'],
school:['w-a2-kita-05','a1-schule a1-familie a1-farben a1-tiere a1-suchen a2-kita a2-eltern a2-ueben b1-museum b1-kuchen b1-kindergeburtstag b1-berufsschule b1-schulweg b1-finken b2-schnupper b2-betreuung b2-bildungsbericht b2-uek b2-umleitung c1-angebote c1-standpunkt'],
curious:['w-a1-sprache-01','a1-sprache a1-fragen a1-wetter a1-tiere a2-stadt a2-missverstaendnis b1-ausflug b1-bibliothek b1-berg b1-museum b1-wald b2-zeitung b2-tandem b2-radio b2-archiv b2-jass c1-begriff c1-hochdeutsch c1-bild c1-leser c1-sprache c1-geschichte c2-doppelsinn c2-nur c2-eh c2-gestuerm c2-chabis c2-fremdworte c2-schnitt c2-gell c2-ja c2-halt c2-scho c2-erst']
};
const walkSteps=['open','tongue','region','hear','pick','say','why','level','goal','minutes','remind','plan'],walkLast=walkSteps.length-1;
const walkPaces=[10,15,20,30,45,60];
const walkIs=n=>walkSteps.indexOf(n);
function walkDevice(){
const nav=globalThis.navigator,list=nav?.languages?.length?nav.languages:[nav?.language||'de'];
for(const l of list){const code=String(l).slice(0,2).toLowerCase();if(walkTongues.some(t=>t[0]===code))return code}
return 'en'
}
const walkLang=()=>{const l=walkTongues.some(t=>t[0]===mem.lang)?mem.lang:mem.dialect?'de':walkDevice();return readyTongues.includes(l)?l:readyTongues[0]};
const walkRow=()=>Math.max(0,walkTongues.findIndex(t=>t[0]===walkLang()));
const walkSay=(key,v={})=>walkWords[key][walkRow()].replace(/\{(\w)\}/g,(_,k)=>v[k]??'');
const walkPeak=p=>D.Mountains[p.target].peak+' ('+levels[p.target]+')';
function walkSpan(days){
const [key,n]=days<14?['days',Math.max(1,days)]:days<75?['weeks',Math.round(days/7)]:days<700?['months',Math.round(days/30.4)]:['years',Math.round(days/182.6)/2];
return walkSay(key,{n:walkLang()==='en'?n:String(n).replace('.',',')}).split('|')[n===1?0:1]
}
const walkCard=id=>byCard.get(id)?.example||{};
const walkMeaning=id=>walkRow()?walkLines[id]?.[walkRow()-1]||walkCard(id).de:walkCard(id).de;
const walkOpen=i=>typeof levelOpen!=='function'||!!levelOpen(i);
const walkClosed=p=>!walkOpen(p.start)&&(!p.hub||!!p.moved);
const walkFree=i=>{while(i>0&&!walkOpen(i))i--;return i};
const walkSwiss=(text,tag='span',cls='')=>`<${tag} lang="gsw-CH"${cls?` class="${cls}"`:''}>${esc(text)}</${tag}>`;
function reasonUnits(i=peak,reason=mem.reason){
const ids=walkReasons[reason]?.[1].split(' ')||[];
return cat[i].filter(u=>ids.includes(u.id))
}
const walkGoal=plan=>!plan?20:plan.unit==='min'?plan.goal:({1:10,2:20,3:30,4:30})[plan.goal]||(plan.goal>=10?plan.goal:10);
const walkRounds=(p,to=p.target)=>{
let n=0;const known=mem.dialect&&p.lang===dialect;
for(let i=p.start;i<=to;i++)n+=Math.max(0,total(i,p.lang)-(known?progress(i):0));
return n
};
const walkDays=(p,to=p.target)=>{
let min=0;const known=mem.dialect&&p.lang===dialect;
for(let i=p.start;i<=to;i++)min+=courseMinutes(Math.max(0,total(i,p.lang)-(known?progress(i):0)),i,p);
return Math.ceil(min/p.goal)
};
const albanMonths=['janarit','shkurtit','marsit','prillit','majit','qershorit','korrikut','gushtit','shtatorit','tetorit','nëntorit','dhjetorit'];
function walkMonth(days,brief){
const d=new Date(Date.now()+days*864e5),l=walkLang();
return l==='sq'?albanMonths[d.getMonth()]+' '+d.getFullYear():d.toLocaleDateString(l==='de'?'de-CH':l==='pt'?'pt-PT':l,{month:brief?'short':'long',year:'numeric'})
}
const walkGuess=[.34,.2,.16,.12,.08,.06,.04];
function walkBelief(asked){
const w=walkGuess.map((v,k)=>asked.reduce((t,[l,ok])=>t*(ok?k>l?.92:.25:k>l?.08:.75),v)),sum=w.reduce((a,b)=>a+b,0);
return w.map(x=>x/sum)
}
const walkKnown=asked=>{const w=walkBelief(asked);return w.indexOf(Math.max(...w))};
const walkEnough=asked=>asked.length>=8||asked.length>=3&&Math.max(...walkBelief(asked))>=.7||asked.length>1&&Math.max(...walkBelief(asked))>=.9;
function walkNextLevel(asked){
if(!asked.length)return 0;
const w=walkBelief(asked);let best=0,gap=9;
for(let l=0;l<6;l++){
if(asked.filter(a=>a[0]===l).length>=walkTests[l].length)continue;
const above=w.slice(l+1).reduce((a,b)=>a+b,0),d=Math.abs(above-.5);
if(d<gap){gap=d;best=l}
}
return best
}
function walkQuestion(test){
const l=walkNextLevel(test.asked),used=test.used||[];
const id=walkTests[l].find(x=>!used.includes(x));
const near=[...walkTests[l],walkSamples[l]],far=[...(walkTests[l-1]||[]),...(walkTests[l+1]||[])];
const others=[...shuffle(near),...shuffle(far)].filter(x=>x!==id&&!used.includes(x)).slice(0,3);
test.used=[...used,id];test.q={id,l,a:shuffle([id,...others]),got:null}
}
let wipedState=null,walkTimer;
const walkNew=()=>!mem.onboarded&&!mem.dialect;
function walkDraft(){
if(!draftPlan){
draftPlan=walkNew()&&mem.walk?.lang?{...newPlan(mem.walk.lang),...mem.walk}:newPlan();
if(draftPlan.step&&!walkStops().includes(draftPlan.step))draftPlan.step++
}
draftPlan.step=clamp(draftPlan.step|0,0,walkLast);
return draftPlan
}
function walkKeep(){if(draftPlan&&walkNew()&&draftPlan.step>0){mem.walk=draftPlan;persist()}}
const walkStops_app=()=>walkSteps.map((_,i)=>i).filter(i=>i&&(i!==walkIs('remind')||hasNative())&&(i!==walkIs('tongue')||tongueChoice().length>1));
function walkAnswered(p=draftPlan){
return {open:true,tongue:true,region:!!p.region,hear:!!p.taste?.hear,pick:!!p.taste?.pick,say:!!p.taste?.say,why:!!p.reason,level:p.view==='fork'?!!p.way:p.view!=='test',goal:true,minutes:true,remind:true,plan:true}[walkSteps[p.step]]
}
function walkStart(p,start){
p.start=start;if(!p.aimed||p.target<start)p.target=clamp(start+1,start,5)
}
const walkFace=i=>[shots[i],D.Mountains[i].x*100,D.Mountains[i].y*70];
function walkPhoto(p){
const pic=(n,x=50,y=50)=>[D.media[n+'.jpg'],x,y],home=p.lang==='be'?pic('Bern',50,40):pic('Zurich',50,40);
switch(walkSteps[p.step]){
case 'open':return pic('Peak',56,40);
case 'tongue':return pic('Jungfrau',60,30);
case 'say':return p.taste?.say==='loud'?pic('Peak',56,40):home;
case 'region':case 'hear':return home;
case 'pick':return pic('Bakery',50,40);
case 'why':return pic('Dusk',62,50);
case 'level':return walkFace(p.view==='test'?p.test.q.l:p.view==='fork'||p.view==='found'?p.known:p.start);
case 'goal':case 'plan':return walkFace(p.target);
case 'minutes':return pic('Dusk',62,50);
default:return pic('Rigi',50,40)
}
}
const walkMeters=i=>altitude(D.Mountains[i]);
const walkMark='<i class="trailMark" aria-hidden="true"></i>';
const walkHead=(text,extra='')=>`<div class="walkAsk"><h1 tabindex="-1">${text}</h1>${extra}</div>`;
const walkChoice=(action,label,cls='',attr='')=>`<button data-do="${action}" class="${cls}"${attr}>${label}</button>`;
const walkWave=file=>`<span class="walkWave" aria-hidden="true">${(soundBars[file]||[]).filter((_,i)=>i%2===0).map(v=>`<i style="height:${Math.max(8,v)}%"></i>`).join('')}</span>`;
function walkEar(id,lang,big=''){
const file=lang+'-'+id+'.mp3';
return `<button data-do="walkHear:${id}" class="walkEar ${big}" aria-label="${walkSay('play')}: ${esc(findWord(id)[lang])}"><span class="earDisc">${ico('play',26,true)}</span>${walkWave(file)}</button>`
}
const walkRange=(name,label,min,max,value,text)=>`<input class="walkRange" type="range" data-range="${name}" aria-label="${label}" min="${min}" max="${max}" step="1" value="${value}" aria-valuetext="${esc(text)}">`;
const walkLevels=(picked,action,from=0)=>levels.map((code,k)=>`<button data-do="${action}:${k}" tabindex="-1" aria-hidden="true"${k<from?' disabled':''} class="${k===picked?'taken':''}">${code}</button>`).join('');
function walkStage(p){
const name=walkSteps[p.step],view=p.view;
if(name==='open')return `<div class="walkHello">
 <h1 tabindex="-1">${walkSwiss('Grüezi')}${walkSwiss('Grüessech')}</h1><p>${walkSay('learn')}</p></div>`;
if(name==='tongue')return walkHead(walkSay('tongue'))+`<div class="walkReasons tongues" role="radiogroup" aria-label="${walkSay('tongue')}">${tongueChoice().map(([code,own])=>{
const on=code===walkLang();
return `<button data-do="walkTongue:${code}" role="radio" aria-checked="${on}" class="${on?'taken':'other'}" lang="${code}"><b>${walkMark}<span>${own}</span></b><span class="walkSample"><span><small>${on?walkSay('only'):''}</small></span></span></button>`}).join('')}</div>`;
if(name==='region')return `<div class="twoTowns" role="radiogroup" aria-label="${walkSay('region')}">${[['zh','Zurich','Züri'],['be','Bern','Bärn']].map(([code,img,town])=>{
const on=p.region===code,word=findWord('g01')[code];
return `<button data-do="walkRegion:${code}" role="radio" aria-checked="${on}" class="town-${code}${on?' taken':p.region?' other':''}"><img alt="" src="${D.media[img+'.jpg']}"><span class="townWords"><small>${walkSwiss(town)}${walkSay(code)}</small>${walkSwiss(word,'b')}</span>${on?walkWave(code+'-g01.mp3'):`<span class="earDisc">${ico('play',22,true)}</span>`}</button>`}).join('')}</div>${walkHead(walkSay('region'))}`;
if(name==='hear'){
const got=p.taste?.hear;
return walkHead(walkSay('what'))+`<div class="walkWord">${walkEar('g01',p.lang)}${walkSwiss(findWord('g01')[p.lang],'h2')}</div>
  <div class="walkAnswers">${['g12','g01','g09'].map(id=>walkChoice('walkMean:'+id,`<span>${walkSay(id)}</span>${got&&id==='g01'?ico('check',22):''}`,got&&id==='g01'?'right':(p.missed||[]).includes(id)?'gone':got?'rest':'',(p.missed||[]).includes(id)||got?' disabled':'')).join('')}</div>`
}
if(name==='pick'){
const got=p.taste?.pick;
return walkHead(walkSay('pick'))+`<div class="walkAnswers bubbles">${['g09','g12','g02'].map(id=>walkChoice('walkPick:'+id,`${walkSwiss(findWord(id)[p.lang])}${got&&id==='g02'?ico('check',22):''}`,got&&id==='g02'?'right':(p.missed||[]).includes(id)?'gone':got?'rest':'',(p.missed||[]).includes(id)||got?' disabled':'')).join('')}</div>`
}
if(name==='say'){
const done=p.taste?.say,word=findWord('g02')[p.lang];
return walkHead(done==='loud'?walkSay('first'+p.lang):walkSay('say'))+`<div class="walkWord speakNow${done==='loud'?' spoken':''}">${walkEar('g02',p.lang)}${walkSwiss(word,'h2')}<p>${walkSay('g02')}</p></div>`
}
if(name==='why')return walkHead(walkSay('why'))+`<div class="walkReasons" role="radiogroup" aria-label="${walkSay('why')}">${Object.entries(walkReasons).map(([key,[card]])=>{
const on=p.reason===key;
return `<button data-do="walkWhy:${key}" role="radio" aria-checked="${on}" class="${on?'taken':p.reason?'other':''}"><b>${walkMark}<span>${walkSay(key)}</span></b><span class="walkSample"><span>${walkSwiss('«'+walkCard(card)[p.lang]+'»','em')}<small>${esc(walkMeaning(card))}</small></span></span></button>`}).join('')}</div>`;
if(name==='level')return view==='test'?walkTestView(p):view==='fork'?walkForkView(p):view==='found'?walkFoundView(p):walkLevelView(p);
if(name==='goal')return walkGoalView(p);
if(name==='minutes')return walkMinutesView(p);
if(name==='remind')return walkRemindView(p);
return walkPlanView(p)
}
function walkLevelView_app(p){
const i=p.start,card=walkSamples[i];
return walkHead(walkSay('level'))+`<div class="walkPeak"><b class="walkCode">${levels[i]}</b><h2>${walkSay('level'+i)}</h2>
 <button data-do="walkReveal" class="walkQuote" aria-expanded="${!!p.shown}">${walkSwiss('«'+walkCard(card)[p.lang]+'»','em')}<small>${p.shown?esc(walkMeaning(card)):walkSay('reveal')}</small></button></div>
 <div class="walkRow" data-drag="level" style="--at:${i}">${walkRange('level',walkSay('level'),0,5,i,levels[i]+', '+walkSay('level'+i))}${walkLevels(i,'walkLevel')}</div>`
}
function walkTestView(p){
const q=p.test.q;
return `<div class="walkAsk"><small>${walkSay('what')}</small><h1 tabindex="-1" lang="gsw-CH">${esc(walkCard(q.id)[p.lang])}</h1></div>
 <div class="walkAnswers">${q.a.map((id,k)=>walkChoice('walkGuess:'+k,`<span>${esc(walkMeaning(id))}</span>${q.got!==null&&id===q.id?ico('check',22):''}`,q.got===null?'':id===q.id?'right':q.got===k?'gone':'rest',q.got===null?'':' disabled')).join('')}</div>`
}
function walkFoundView(p){
const i=p.known,a=p.test.asked;
return walkHead(walkSay('found'))+`<div class="walkPeak"><b class="walkCode">${levels[i]}</b><h2>${walkSay('level'+i)}</h2><p>${walkSay('score',{a:a.filter(x=>x[1]).length,b:a.length})}</p></div>`
}
function walkForkView(p){
const free=walkFree(p.known);
return walkHead(walkSay('fork'),`<p>${walkSay('freeNote')}</p>`)+`<div class="twoTowns fork" role="radiogroup" aria-label="${walkSay('fork')}">${[['free',free,'freeFrom','zh'],['premium',p.known,'premFrom','be']].map(([way,i,key,side])=>
`<button data-do="walkWay:${way}" role="radio" aria-checked="${p.way===way}" class="town-${side}${p.way===way?' taken':p.way?' other':''}"><img alt="" src="${shots[i]}" style="object-position:${D.Mountains[i].x*100}% ${D.Mountains[i].y*70}%"><span class="townWords"><b>${walkSay(key,{x:levels[i]})}</b><small>${D.Mountains[i].peak}, ${walkMeters(i)}</small></span></button>`).join('')}</div>`
}
const walkRise=[0,24,42,61,83,100];
function walkGoalView(p){
const i=p.target,m=D.Mountains[i],part=k=>walkOpen(5)?'':walkSay(walkOpen(k)?'free':'paid');
return walkHead(walkSay('goal'))+`<div class="walkClimb"><div class="walkAim"><span class="walkMetres"><b data-count="${m.height}">${altitude(m).slice(0,-2)}</b> m</span><strong>${m.peak}</strong><p>${walkSay('goal'+i)}</p>${part(i)?`<em>${levels[i]} ${part(i)}</em>`:''}</div>
 <div class="walkScale" data-drag="goal">${walkRange('goal',walkSay('goal'),p.start,5,i,[levels[i],m.peak,walkSay('goal'+i),part(i)].filter(Boolean).join(', '))}
 <i class="rope"></i><i class="rope done" style="bottom:${walkRise[p.start]}%;height:${walkRise[i]-walkRise[p.start]}%"></i>
 ${levels.map((code,k)=>`<button data-do="walkAim:${k}" tabindex="-1" aria-hidden="true" class="${k===i?'taken':''}" style="bottom:${walkRise[k]}%"${k<p.start?' disabled':''}><span>${code}</span></button>`).join('')}
 <span class="walkFlag" style="bottom:${walkRise[i]}%"><svg viewBox="-3 -36 32 40" aria-hidden="true">${swissSummit}</svg></span></div></div>`
}
const walkSun=k=>{const t=k/5;return [7+86*t,86-74*Math.sin(t*Math.PI/2)]};
function walkMinutesView(p){
const k=Math.max(0,walkPaces.findIndex(n=>n>=p.goal)),[x,y]=walkSun(k),rounds=walkRounds(p),d=walkDays(p);
const arc='M'+Array.from({length:41},(_,i)=>walkSun(i/8).map((v,j)=>(v*[3.54,1.9][j]).toFixed(1)).join(' ')).join('L');
return walkHead(walkSay('minutes'))+`<div class="walkDay"><b>${p.goal}</b><span>${walkSay('unit')}</span></div>
 <div class="walkSunny" data-drag="minutes">${walkRange('minutes',walkSay('minutes'),0,5,k,p.goal+' '+walkSay('unit'))}<svg viewBox="0 0 354 190" preserveAspectRatio="none" aria-hidden="true"><path d="${arc}"/></svg>
 ${walkPaces.map((n,j)=>{const [a,b]=walkSun(j);return `<button data-do="walkPace:${n}" tabindex="-1" aria-hidden="true" class="${j===k?'taken':j<k?'below':''}" style="left:${a}%;top:${b}%"><span>${n}</span></button>`}).join('')}
 <span class="walkSun" style="left:${x}%;top:${y}%"></span></div>
 ${rounds?`<div class="walkGuessLine" role="status"><strong>${walkSay('arrive',{p:walkPeak(p),t:walkSpan(d)})}</strong><small>${walkSay('guess',{s:levels[p.start]})}</small></div>`:''}`
}
const walkTimes=[['morning',7,30],['noon',12,15],['evening',19,0]];
const walkClock=r=>String(r.hour).padStart(2,'0')+':'+String(r.minute).padStart(2,'0');
function walkRemindView(p){
const r=p.remind||=({hour:19,minute:0});
return walkHead(walkSay('remind'),`<p>${walkSay(p.refused?'remindNo':'remindText')}</p>`)+`<div class="walkTime"><input type="time" data-clock aria-label="${walkSay('clock')}" value="${walkClock(r)}">
 <div class="walkReasons">${walkTimes.map(([key,h,m])=>{const on=r.hour===h&&r.minute===m;return `<button data-do="walkClock:${h*60+m}" aria-pressed="${on}" class="${on?'taken':'other'}"><b>${walkMark}<span>${walkSay(key)}</span></b></button>`}).join('')}</div></div>`
}
function walkPlanView(p){
const closed=[0,1,2,3,4,5].find(k=>!walkOpen(k)),rounds=walkRounds(p),note=closed===undefined?'':walkSay(closed>p.target?'allFree':'freeNote');
if(p.hub){
const row=(step,label,value)=>`<button data-do="walkEdit:${step}"><small>${label}</small><b>${value}</b></button>`;
return walkHead(walkSay('plan'),rounds?`<p>${walkSay('arrive',{p:walkPeak(p),t:walkSpan(walkDays(p))})}</p>`:'')+`<div class="walkLines">${row('goal',walkSay('chGoal'),levels[p.target]+' '+D.Mountains[p.target].peak)}${row('minutes',walkSay('chTime'),walkSay('perDay',{n:p.goal}))}${row('level',walkSay('chLevel'),levels[p.start])}${row('why',walkSay('chWhy'),p.reason?walkSay(p.reason):walkSay('choose'))}</div>${note?`<p class="walkSmall">${note}</p>`:''}`
}
const list=Array.from({length:p.target-p.start+1},(_,k)=>p.start+k).reverse(),topics=p.reason?list.reduce((n,i)=>n+reasonUnits(i,p.reason).length,0):0;
return walkHead(walkSay('plan'),topics?`<p>${walkSay('topics',{n:topics,w:walkSay(p.reason)})}</p>`:'')+`<div class="walkRoute${list.length>4?' low':''}"><i class="walkLine" aria-hidden="true"></i><svg class="planFlag" viewBox="-3 -36 32 40" aria-hidden="true">${swissSummit}</svg><span class="planHiker" aria-hidden="true">${trailWalker()}</span>
 <ol reversed>${list.map((i,k)=>`<li class="${k?'':'goal'}" style="--k:${list.length-k}"><b>${levels[i]} ${D.Mountains[i].peak}</b>${walkRounds(p,i)?`<small>${walkSay('about',{t:walkMonth(walkDays(p,i))})}</small>`:''}</li>`).join('')}<li class="now" style="--k:0"><b>${walkSay('today')}</b><small>${walkSay('perDay',{n:p.goal})}</small></li></ol></div>${note?`<p class="walkSmall">${note}</p>`:''}`
}
function walkQuietWay_app(p){
const quiet=(a,t)=>`<button data-do="${a}" class="ghost walkAlt">${t}</button>`,name=walkSteps[p.step],verdict=t=>`<p class="walkVerdict" role="status">${t}</p>`;
if(name==='hear')return verdict(p.taste?.hear?walkSay('good'):'');
if(name==='pick')return verdict(p.taste?.pick?walkSay('means',{y:walkSay('g02')}):'');
if(name==='say'&&!p.taste?.say)return quiet('walkHush',walkSay('hush'));
if(name==='level'&&p.view==='choose'||name==='level'&&!p.view)return quiet('walkTest',walkSay('quick'));
if(name==='level'&&p.view!=='test')return quiet('walkOwn',walkSay('own'));
if(name==='remind')return quiet('walkQuiet',walkSay('remindOff'));
if(name==='plan'&&walkClosed(p))return quiet('walkGratis',walkSay('freeFrom',{x:levels[walkFree(p.start)]}));
return ''
}
function walkFoot(p){
const name=walkSteps[p.step],ready=walkAnswered(p),main=(a,t,off,cls='')=>`<button data-do="${a}" class="main${cls}"${off?' disabled':''}>${t}</button>`;
if(p.edit===p.step&&name!=='level')return main('walkNext',walkSay('apply'),!ready);
if(name==='open')return (wipedState?`<button data-do="walkUndo" class="ghost">${walkSay('undo')}</button>`:'')+main('walkNext',walkSay('begin'));
if(name==='say'&&!ready)return main('walkSaid',walkSay('said'));
if(name==='level'){
if(p.view==='test')return main('walkGuess:-1',walkSay('dunno'),p.test.q.got!==null,' calm');
if(p.view==='found')return main('walkTake',walkSay('take',{x:levels[p.known]}));
if(p.view==='fork')return main('walkNext',walkSay('next'),!p.way);
return main('walkTake',walkSay('here'))
}
if(name==='remind')return main('walkRemind',walkSay('remindOn'));
if(name==='plan'){
if(walkClosed(p))return main('premium',walkSay('premFrom',{x:levels[p.start]}));
return main('savePlan',walkSay(p.hub?'save':'go'))
}
return main('walkNext',walkSay('next'),!ready)
}
const walkTrailAt=t=>[28+346*t,54-36*t-5*Math.sin(t*Math.PI*3.2)];
const walkPart=p=>{const stops=walkStops(),n=stops.length-1,at=Math.max(0,stops.indexOf(p.step));return clamp((at+(at<n&&walkAnswered(p)&&!['tongue','level','goal','minutes','remind'].includes(walkSteps[p.step])?.5:0))/n,0,1)};
function walkTrail(p){
const stops=walkStops(),n=stops.length-1,at=Math.max(1,stops.indexOf(p.step)+1),t=walkPart(p),[x,y]=walkTrailAt(t),[a,b]=walkTrailAt(1);
const d='M'+Array.from({length:61},(_,i)=>walkTrailAt(i/60).map(v=>v.toFixed(1)).join(' ')).join('L');
return `<div class="walkTrail" role="progressbar" aria-valuemin="1" aria-valuemax="${n+1}" aria-valuenow="${at}" aria-label="${walkSay('step',{n:at,m:n+1})}"><svg viewBox="0 0 402 64" aria-hidden="true"><path d="${d}" class="under"/><path d="${d}" class="lit" pathLength="1" style="stroke-dashoffset:${1-t}"/><g transform="translate(${a} ${b}) scale(.62)">${swissSummit}</g></svg><span class="walkMe" data-at="${t}" style="left:${x}px;top:${y}px">${trailWalker()}</span></div>`
}
function walkTop(p){
const name=walkSteps[p.step],old=!walkNew();
const left=name==='open'?(typeof certWordmark==='function'?`<span class="walkBrand">${certWordmark(27)}</span>`:'<b>SwissTalk</b>'):p.hub&&!p.edit?'<span></span>':`<button data-do="prevPlan" class="round" aria-label="${walkSay('back')}">${ico('back',21)}</button>`;
const right=old?`<button data-do="leaveSetup" class="round" aria-label="${walkSay('close')}">${ico('close',19)}</button>`:p.step>0&&p.step<walkLast?`<button data-do="leaveSetup" class="walkSkip">${walkSay('skip')}</button>`:'<span></span>';
return left+right
}
const walkKey=p=>walkSteps[p.step]+(p.step===walkIs('level')?'-'+(p.view||'choose')+(p.view==='test'?p.test.q.id:''):'')+(p.hub?'-hub':'');
function walkHtml(p,dir=0){
const name=walkSteps[p.step],[src,x,y]=walkPhoto(p);
return `<section class="night walk walk-${name}${p.view&&name==='level'?' view-'+p.view:''}${p.hub?' hub':''}${p.edit?' editing':''}" lang="${walkLang()}" translate="no" style="--day:${name==='minutes'?Math.max(0,walkPaces.indexOf(p.goal))/5:0};--dir:${dir||1}">
 <div class="walkSky" data-own aria-hidden="true"><img alt="" src="${src}" style="object-position:${x}% ${y}%"></div>${name==='minutes'?`<div class="walkNoon" aria-hidden="true"><img alt="" src="${D.media['Jungfrau.jpg']}"></div>`:'<div class="walkNoon" aria-hidden="true"></div>'}
 <div class="walkVeil" aria-hidden="true"></div>
 <div class="walkTop">${walkTop(p)}</div>
 <div class="walkStage" data-key="${walkKey(p)}">${walkStage(p)}${walkQuietWay(p)}</div>
 ${walkTrail(p)}
 <div class="walkFoot">${walkFoot(p)}</div></section>`
}
function welcome(){
if(!draftPlan&&!walkNew()){draftPlan=newPlan();draftPlan.step=walkLast;draftPlan.hub=true}
return walkHtml(walkDraft())
}
function walkMorph(a,b){
if(a.nodeType!==b.nodeType||a.nodeName!==b.nodeName||a.dataset?.key!==b.dataset?.key){a.replaceWith(b);return}
if(a.nodeType===3){if(a.data!==b.data)a.data=b.data;return}
if(a.nodeType!==1||a.hasAttribute('data-own'))return;
for(const {name,value} of [...b.attributes])if(a.getAttribute(name)!==value)a.setAttribute(name,value);
for(const {name} of [...a.attributes])if(!b.hasAttribute(name))a.removeAttribute(name);
if(a.nodeName==='INPUT'){const v=b.getAttribute('value');if(v!==null&&a.value!==v)a.value=v;return}
const x=[...a.childNodes],y=[...b.childNodes];
y.forEach((n,i)=>x[i]?walkMorph(x[i],n):a.append(n));
x.slice(y.length).forEach(n=>n.remove())
}
const walkCalm=()=>matchMedia('(prefers-reduced-motion:reduce)').matches;
function walkPaint(dir=0){
const root=$('.walk'),p=draftPlan;
if(!root||place!=='willkommen'||!p){draw();return}
const box=document.createElement('div');box.innerHTML=walkHtml(p,dir);
const next=box.firstElementChild,stage=root.querySelector('.walkStage'),fresh=next.querySelector('.walkStage'),turned=stage.dataset.key!==fresh.dataset.key;
const me=root.querySelector('.walkMe'),from=+me?.dataset.at||0,metres=root.querySelector('[data-count]')?.dataset.count;
if(turned){
if(!walkCalm()){
const ghost=stage.cloneNode(true);ghost.classList.add('leaving');ghost.inert=true;ghost.setAttribute('aria-hidden','true');ghost.removeAttribute('data-key');
ghost.querySelectorAll('[data-do]').forEach(b=>b.removeAttribute('data-do'));ghost.querySelectorAll('[data-count],[data-drag],[data-clock]').forEach(b=>{b.removeAttribute('data-count');b.removeAttribute('data-drag');b.removeAttribute('data-clock')});
ghost.style.cssText=`top:${stage.offsetTop}px;height:${stage.offsetHeight}px;left:${stage.offsetLeft}px;width:${stage.offsetWidth}px`;ghost.dataset.own='';
root.querySelectorAll('.leaving').forEach(e=>e.remove());root.append(ghost);setTimeout(()=>ghost.remove(),260)
}
fresh.classList.add('arriving')
}else if(stage.classList.contains('arriving'))fresh.classList.add('arriving');
const leaving=root.querySelector('.leaving');leaving?.remove();
const sky=root.querySelector('.walkSky'),img=next.querySelector('.walkSky img'),now=sky.lastElementChild;
walkMorph(root,next);
if(leaving)root.append(leaving);
if(now?.getAttribute('src')!==img.getAttribute('src')){
if(!walkCalm())img.className='appears';sky.append(img);
setTimeout(()=>{while(sky.children.length>1)sky.firstElementChild.remove()},700)
}else now.style.cssText=img.style.cssText;
walkSteps[p.step]!=='open'&&walkHike(root.querySelector('.walkMe'),from);
const count=root.querySelector('[data-count]');if(count&&metres&&metres!==count.dataset.count)walkCount(count,+metres,+count.dataset.count);
if(turned)root.querySelector('.walkStage h1')?.focus({preventScroll:true});
$('#phone').setAttribute('lang',walkLang())
}
function walkHike(me,from){
const to=+me?.dataset.at;
if(!me||from===to||walkCalm())return;
me.classList.add('climbing');me.classList.toggle('back',to<from);
me.getAnimations().forEach(a=>a.cancel());
const run=me.animate(Array.from({length:16},(_,i)=>{const [x,y]=walkTrailAt(from+(to-from)*i/15);return {left:x+'px',top:y+'px'}}),{duration:Math.min(1500,520+2600*Math.abs(to-from)),easing:'cubic-bezier(.35,.1,.3,1)'});
run.onfinish=()=>me.classList.remove('climbing','back')
}
function walkCount(el,from,to){
if(walkCalm())return;
const t0=performance.now(),tick=now=>{
const t=Math.min(1,(now-t0)/420),v=Math.round(from+(to-from)*(1-(1-t)**3));
if(!el.isConnected||+el.dataset.count!==to)return;
el.textContent=String(v).replace(/(\d)(\d{3})$/,'$1’$2');if(t<1)requestAnimationFrame(tick)
};requestAnimationFrame(tick)
}
function walkPlay(file){
pause();const src=D.media[file];if(!src)return;
const a=audio=new Audio(src),end=()=>{if(audio===a){clearInterval(clockId);audio=null}$('.walk')?.classList.remove('sounding')};
a.onplaying=()=>{if(audio===a)$('.walk')?.classList.add('sounding')};
a.onended=a.onerror=a.onpause=end;a.play().catch(end);
clockId=setInterval(()=>{if(audio===a&&a.duration)all('.walkWave i').forEach((e,i,l)=>e.classList.toggle('lit',i/l.length<a.currentTime/a.duration))},30)
}
function walkFeel(kind){
if(/buzz\(/.test(String(cue))){cue(kind);return}
cue({select:'tap',step:'tap',wrong:'retry',success:'stage'}[kind]||kind);buzz(kind)
}
function walkTo(step,dir=1){
const p=draftPlan;clearTimeout(walkTimer);pause();
while(step>0&&step<walkLast&&!walkStops().includes(step))step+=dir;
p.step=clamp(step,0,walkLast);
if(p.step!==walkIs('level')&&p.view==='test')p.view=undefined;
walkKeep();walkPaint(dir);
if(p.step===walkIs('hear')&&dir>0&&!p.taste?.hear)walkTimer=setTimeout(()=>{if(place==='willkommen'&&draftPlan===p&&p.step===walkIs('hear'))walkPlay(p.lang+'-g01.mp3')},620)
}
function walkSet(kind='select'){walkFeel(kind);walkKeep();walkPaint()}
function walkLevelDone(p,i){
p.known=i;p.moved=true;
if(!walkOpen(i)){p.view='fork';p.way=undefined;walkFeel('step');walkKeep();walkPaint(1);return}
p.way=undefined;walkStart(p,i);walkFeel('step');walkForward(p)
}
function walkForward(p){
if(p.edit){p.edit=0;p.before=null;walkTo(walkLast,-1)}else walkTo(p.step+1)
}
function walkBack(){
const p=draftPlan;if(place!=='willkommen'||!p)return false;
if(p.step===walkIs('level')&&p.view&&p.view!=='choose'){
clearTimeout(walkTimer);p.view=p.view==='fork'&&p.test?.asked.length&&p.tested?'found':'choose';p.way=undefined;if(p.view==='choose'&&p.start>5)p.start=5;walkFeel('tap');walkKeep();walkPaint(-1);return true
}
if(p.edit){Object.assign(p,p.before,{edit:0,before:null,step:walkLast});walkFeel('tap');walkTo(walkLast,-1);return true}
if(p.hub)return false;
if(p.step>0){walkFeel('tap');walkTo(p.step-1,-1);return true}
return walkNew()
}
function entryAction(a,arg,n){
if(settingAction(a,arg,n))return true;
if(!a.startsWith('walk')||place!=='willkommen'||!draftPlan)return false;
const p=draftPlan,taste=p.taste||={};
switch(a){
case 'walkNext':
if(!walkAnswered(p))break;
if(p.step===walkIs('level')&&p.view==='fork'){walkStart(p,p.way==='premium'?p.known:walkFree(p.known))}
if(p.step===walkIs('open')||p.step===walkIs('tongue'))mem.lang=walkLang(),persist();
walkFeel('step');walkForward(p);break;
case 'walkUndo':walkRestore();break;
case 'walkTongue':mem.lang=arg;persist();startTongue();walkSet();break;
case 'walkRegion':
if(p.lang!==arg)p.taste={},p.missed=[];
p.lang=p.region=arg;buzz('select');walkKeep();walkPaint();walkPlay(arg+'-g01.mp3');break;
case 'walkHear':walkPlay(p.lang+'-'+arg+'.mp3');break;
case 'walkMean':case 'walkPick':{
const key=a==='walkMean'?'hear':'pick',yes=a==='walkMean'?'g01':'g02';
if(taste[key]||(p.missed||=[]).includes(arg))break;
if(arg!==yes){p.missed.push(arg);walkSet('wrong');break}
taste[key]=p.missed.length?'late':'first';p.missed=[];walkSet('correct');
if(key==='pick'){clearTimeout(walkTimer);walkTimer=setTimeout(()=>{if(draftPlan===p&&p.step===walkIs('pick'))walkPlay(p.lang+'-g02.mp3')},380)}
break}
case 'walkSaid':taste.say='loud';pause();walkSet('success');break;
case 'walkHush':taste.say='quiet';pause();walkFeel('step');walkForward(p);break;
case 'walkWhy':p.reason=arg;walkSet();break;
case 'walkLevel':p.start=n;p.shown=false;walkSet();break;
case 'walkReveal':p.shown=!p.shown;walkSet('tap');break;
case 'walkTake':walkLevelDone(p,p.view==='found'?p.known:p.start);break;
case 'walkOwn':p.view='choose';p.way=undefined;p.start=p.known??p.start;walkFeel('tap');walkKeep();walkPaint(-1);break;
case 'walkTest':p.view='test';p.tested=false;p.test={asked:[]};walkQuestion(p.test);walkFeel('step');walkKeep();walkPaint(1);break;
case 'walkGuess':{
const t=p.test,q=t?.q;if(p.view!=='test'||!q||q.got!==null)break;
const good=n>=0&&q.a[n]===q.id;q.got=n;t.asked.push([q.l,good]);
walkFeel(good?'correct':'select');walkKeep();walkPaint();
clearTimeout(walkTimer);walkTimer=setTimeout(()=>walkAfterGuess(p),good?620:1150);break}
case 'walkWay':p.way=arg;walkSet();break;
case 'walkAim':p.target=clamp(n,p.start,5);p.aimed=true;walkSet();break;
case 'walkPace':p.goal=n;walkSet();break;
case 'walkClock':p.remind={hour:Math.floor(n/60),minute:n%60};walkSet();break;
case 'walkRemind':walkAskReminder(p);break;
case 'walkQuiet':p.remind={...p.remind,on:false};walkFeel('tap');walkForward(p);break;
case 'walkEdit':if(p.hub){walkEdit(arg);walkFeel('step');walkTo(p.edit,1)}break;
case 'walkGratis':walkStart(p,walkFree(p.start));p.way='free';walkFeel('step');planAction('savePlan');break;
default:return false
}
return true
}
function walkEdit(name){
const p=draftPlan;
p.before={start:p.start,target:p.target,goal:p.goal,reason:p.reason,view:p.view,way:p.way,known:p.known,moved:p.moved,aimed:p.aimed};
p.step=p.edit=walkIs(name);if(name==='level')p.view='choose'
}
function walkTaste(p){
const t=p.taste||{},done=['hear','pick','say'].filter(k=>t[k]&&t[k]!=='quiet');
if(t.hear)remember({id:'g01'},t.hear==='first');
if(t.pick)remember({id:'g02'},t.pick==='first');
if(t.say==='loud')historyFor(today(),true).spoken++;
if(done.length>1)logRound({kind:introKind,points:done.length*2})
}
function walkAfterGuess(p){
if(place!=='willkommen'||draftPlan!==p||p.view!=='test'||p.test.q.got===null)return;
if(walkEnough(p.test.asked)){p.known=Math.min(5,walkKnown(p.test.asked));p.tested=true;p.view='found';walkFeel('success')}
else walkQuestion(p.test);
walkKeep();walkPaint(1)
}
async function walkAskReminder(p){
const r=p.remind={...p.remind,on:true};
try{const ok=await tellNative('remind',r);if(ok===false||ok?.granted===false)throw Error('off');p.refused=false;walkFeel('step');if(draftPlan===p&&p.step===walkIs('remind'))walkForward(p)}
catch{p.remind={...r,on:false};p.refused=true;if(draftPlan===p&&place==='willkommen')walkSet('wrong')}
}
function bindEntry(){
const phone=$('#phone');phone?.setAttribute?.('lang',walkLang());
bindSettings();
if(place==='start'&&walkNew()&&mem.walk?.way==='premium'&&walkOpen(mem.walk.start)){draftPlan={...newPlan(mem.walk.lang),...mem.walk};installPlan(draftPlan);return}
const root=place==='willkommen'&&$('.walk');if(!root)return;
let grip=null;
const choose=(name,k)=>{
const p=draftPlan;if(!p)return;
const [now,todo]={level:[p.start,'walkLevel:'+k],goal:[p.target,'walkAim:'+k],minutes:[walkPaces.indexOf(p.goal),'walkPace:'+walkPaces[k]]}[name];
if(now!==k)act(todo)
};
const at=(e,el)=>{
const r=el.getBoundingClientRect(),x=clamp((e.clientX-r.left)/r.width,0,1),y=clamp((r.bottom-e.clientY)/r.height,0,1)*100,name=el.dataset.drag;
if(name==='level')return Math.min(5,Math.floor(x*6));
if(name==='minutes')return clamp(Math.round((x*100-7)/86*5),0,5);
const near=walkRise.map((v,k)=>[Math.abs(v-y),k]).filter(([,k])=>k>=draftPlan.start).sort((a,b)=>a[0]-b[0]);return near[0][1]
};
root.addEventListener('pointerdown',e=>{const el=e.target.closest('[data-drag]');if(!el||e.target.closest('input'))return;grip={el,id:e.pointerId,x:e.clientX,y:e.clientY,on:false}});
root.addEventListener('pointermove',e=>{
if(!grip||e.pointerId!==grip.id)return;
if(!grip.on&&Math.hypot(e.clientX-grip.x,e.clientY-grip.y)<7)return;
if(!grip.on){grip.on=true;try{root.setPointerCapture(e.pointerId)}catch{}root.classList.add('dragging')}
const el=$('[data-drag]');if(el)choose(el.dataset.drag,at(e,el))
});
const drop=()=>{
if(grip?.on){root.classList.remove('dragging');document.addEventListener('click',ev=>ev.stopPropagation(),{capture:true,once:true,signal:AbortSignal.timeout(120)})}grip=null
};
root.addEventListener('pointerup',drop);root.addEventListener('pointercancel',drop);
root.addEventListener('input',e=>{
if(e.target.dataset.range)choose(e.target.dataset.range,Math.max(e.target.dataset.range==='goal'?draftPlan.start:0,+e.target.value));
});
root.addEventListener('change',e=>{
if('clock' in e.target.dataset&&/^\d\d:\d\d/.test(e.target.value)){const [hour,minute]=e.target.value.split(':').map(Number);draftPlan.remind={hour,minute};walkSet()}
});
}
function townTiles(action){
return `<div class="townTiles" role="group" aria-label="Dialekt">${[['zh','Zurich','Züri'],['be','Bern','Bärn']].map(([code,img,town])=>
`<button data-do="${action}:${code}" aria-pressed="${dialect===code}" aria-label="${code==='be'?'Berndeutsch':'Zürichdeutsch'}" class="${dialect===code?'taken':''}"><img alt="" src="${D.media[img+'.jpg']}"><span>${walkSwiss(town,'b')}${walkSwiss(findWord('g01')[code],'small')}</span></button>`).join('')}</div>`
}
function settingPlan(){
const g=book().plan;
return {start:clamp(g?.start??peak,0,5),target:Math.max(peak,clamp(g?.target??Math.min(5,peak+1),0,5)),goal:g?walkGoal(g):20,unit:'min'}
}
function settingBoard_app(){
const p=settingPlan(),m=D.Mountains[p.target],mode=currentMode()[0],r=mem.remind||{hour:19,minute:0},ten=Math.max(0,walkPaces.findIndex(n=>n>=p.goal)),closed=!walkOpen(p.target);
const flip=(action,label,on)=>`<button data-do="${action}" role="switch" aria-checked="${on}" class="flip"><b>${label}</b><span class="switch ${on?'on':''}"></span></button>`;
const sky=mem.sky||'Dusk';
return `<div class="board" data-key="board">
 ${townTiles('setRegion')}
 <section><div class="boardHead"><h3>Ziel ${levels[p.target]}</h3><span>${m.peak}, ${altitude(m)}</span></div>
 <div class="walkRow" data-set="goal" style="--at:${p.target}">${walkRange('goal','Ziel',peak,5,p.target,levels[p.target]+', '+m.peak)}${walkLevels(p.target,'setGoal',peak)}</div>
 ${closed?'<p>B1 bis C2 gehören zu Premium.</p>':''}</section>
 <section><div class="boardHead"><h3>${p.goal} Minuten am Tag</h3></div>
 <div class="dayLine" data-set="minutes" style="--at:${ten/5}">${walkRange('minutes','Minuten am Tag',0,5,ten,p.goal+' Minuten')}${walkPaces.map((n,k)=>`<button data-do="setPace:${n}" tabindex="-1" aria-hidden="true" class="${k===ten?'taken':''}"><span>${n}</span></button>`).join('')}<span class="walkSun"></span></div>
 ${hasNative()?`<div class="flipRow">${flip('setRemind','Erinnerung',!!r.on)}${r.on?`<input type="time" data-clock aria-label="Uhrzeit der Erinnerung" value="${walkClock(r)}">`:''}</div>${mem.remindRefused?'<p role="status">Mitteilungen sind in den iPhone-Einstellungen ausgeschaltet.</p>':''}`:''}</section>
 ${tongueChoice().length>1?`<section><h3>Sprache</h3><div class="tongueList" role="group" aria-label="Sprache">${tongueChoice().map(([code,own])=>`<button data-do="setTongue:${code}" lang="${code}" aria-pressed="${walkLang()===code}" class="${walkLang()===code?'taken':''}">${own}</button>`).join('')}</div>${walkSay('only')?`<p lang="${walkLang()}">${walkSay('only')}</p>`:''}</section>`:''}
 <section><h3>Darstellung</h3><div class="seg" role="group" aria-label="Darstellung">${schemes.map(([id,label])=>`<button data-do="setMode:${id}" aria-pressed="${mode===id}" class="${mode===id?'active':''}">${label}</button>`).join('')}</div>
 <div class="skies" role="group" aria-label="Hintergrund">${[['Dusk','Abendrot'],['North','Nordwand'],['Titlis','Blaue Stunde'],['Rigi','Am See'],['Saentis','Säntis'],['Peak','Alpenglühen']].map(([k,t])=>`<button data-do="setSky:${k}" aria-label="Hintergrund ${t}" aria-pressed="${sky===k}" class="${sky===k?'taken':''}"><img alt="" src="${D.media[k+'.jpg']}"></button>`).join('')}</div></section>
 <section class="flips">${flip('setSound','Effekttöne',!muted)}${hasNative()||globalThis.navigator?.vibrate?flip('setStill','Vibration',!mem.still):''}</section>
 <button data-do="premium" class="premiumWay"><img alt="" src="${D.media['Dusk.jpg']}"><b>Premium</b><small>${premiumOn()?'Aktiv, alle Wege bis '+altitude(D.Mountains[5]):'Gratis bis '+altitude(D.Mountains[1])+', mit Premium bis '+altitude(D.Mountains[5])}</small></button>
 <section class="boardLinks">${[['replan','Lernplan ansehen'],['audioInfo','Über die Stimmen'],['credits','Bildnachweise'],['privacy','Datenschutz'],['wipeAsk','Von vorn beginnen']].map(([a,t])=>btn(a,t)).join('')}</section></div>`
}
const settingsOpen=()=>!!$('#overlay .board');
function settingShow(again=false){
const old=$('#overlay .board');
if(!old||again){const y=$('#overlay .scroll')?.scrollTop||0;sheet('Einstellungen',settingBoard());$('#overlay .sheet')?.classList.add('boardSheet');if(again&&$('#overlay .scroll'))$('#overlay .scroll').scrollTop=y;bindSettings();return}
const box=document.createElement('div');box.innerHTML=settingBoard();walkMorph(old,box.firstElementChild);translatePage()
}
function settingSave(kind='select'){storeIt();draw();settingShow();walkFeel(kind)}
function settingRemind(on,hour,minute){
const r={on,hour,minute};mem.remind=r;mem.remindRefused=false;settingSave();
tellNative('remind',r).then(ok=>{if(ok===false||ok?.granted===false)throw Error('off')}).catch(()=>{if(!r.on)return;r.on=false;mem.remindRefused=true;persist();if(settingsOpen())settingShow()})
}
function settingAction(a,arg,n){
switch(a){
case 'setRegion':{
if(arg===dialect)walkPlay(arg+'-g01.mp3');
else{
const p=settingPlan(),other=mem[arg]??={};other.plan??={start:clamp(other.peak|0,0,5),target:Math.max(other.peak|0,p.target),goal:p.goal,unit:'min'};
act('region:'+arg);settingShow();walkPlay(arg+'-g01.mp3')
}
buzz('select');break}
case 'setGoal':if(n>=peak){book().plan={...settingPlan(),target:clamp(n,peak,5)};settingSave()}break;
case 'setPace':book().plan={...settingPlan(),goal:n};settingSave();break;
case 'setRemind':{const r=mem.remind||{hour:19,minute:0};settingRemind(!r.on,r.hour,r.minute);break}
case 'setTongue':mem.lang=arg;persist();startTongue();draw();settingShow(true);walkFeel('select');break;
case 'setMode':mem.mode=arg;persist();applyScheme();settingShow();walkFeel('select');break;
case 'setSky':mem.sky=arg;settingSave();break;
case 'setSound':muted=!muted;settingSave(muted?'select':'save');break;
case 'setStill':mem.still=!mem.still;settingSave();break;
case 'privacy':sheet('Datenschutz',`<div class="copy"><p>Dein Lernstand liegt nur auf diesem Gerät. SwissTalk braucht kein Konto und schickt keine Lerndaten ins Internet.</p><p>Aufnahmen deiner Stimme bleiben auf dem Gerät und werden beim Wechsel zur nächsten Aufgabe gelöscht.</p><p>Wenn du von vorn beginnst oder die Daten dieser Website löschst, ist dein Lernstand weg.</p>${hasNative()?'<p>Käufe laufen über Apple. SwissTalk sieht deine Zahlungsdaten nicht.</p>':''}</div>${primary('settings','Verstanden')}`);break;
case 'wipeAsk':{
const both=dialects.map(d=>mem[d]).filter(Boolean),sum=f=>both.reduce((t,b)=>t+f(b),0);
const rows=[[sum(b=>Object.keys(b.recall||{}).length),'Wort','Wörter'],[sum(b=>Object.keys(b.done||{}).length+(b.tours||[]).reduce((a,x)=>a+(x||0),0)),'Übung','Übungen'],[sum(b=>Object.keys(b.days||{}).length),'Lerntag','Lerntage']].filter(([n])=>n).map(([n,one,more])=>`<b>${String(n).replace(/(\d)(\d{3})$/,'$1’$2')}</b> ${n===1?one:more}`);
sheet('Von vorn beginnen?',`<div class="copy wipe">${rows.length?`<p class="wipeSum">${rows.map(x=>`<span>${x}</span>`).join('')}</p>`:''}<p>Dein Lernstand in Zürichdeutsch und Berndeutsch wird auf diesem Gerät gelöscht.</p><p>Premium und deine Darstellung bleiben.</p></div><button data-do="wipeNow" class="main danger">Lernstand löschen</button>${btn('settings','Behalten','ghost')}`);walkFeel('tap');break}
case 'wipeNow':settingWipe();break;
default:return false
}
return true
}
function settingWipe_app(){
storeIt();wipedState=JSON.stringify(mem);tellNative('startOver').catch(()=>{});
for(const key of Object.keys(mem))if(!/^(mode|mute|still|lang|sky)$|plan|premium|store|trial|buy/i.test(key))delete mem[key];
if(JSON.parse(wipedState).remind?.on)tellNative('remind',{on:false}).catch(()=>{});
useDialect('zh');peak=0;draftPlan=null;trail=[];pendingClimb=null;play=null;persist();walkFeel('step');go('willkommen',false)
}
function walkRestore(){
const old=JSON.parse(wipedState||'null');if(!old)return;
for(const key of Object.keys(mem))delete mem[key];Object.assign(mem,old);
startTongue();useDialect(mem.dialect);peak=clamp(mem.peak|0,0,5);wipedState=null;draftPlan=null;trail=[];persist();
if(mem.remind?.on)tellNative('remind',mem.remind).catch(()=>{});
walkFeel('success');go('start',false)
}
function bindSettings(){
const board=$('#overlay .board');if(!board||board.bound)return;board.bound=true;let grip=null;
const pick=(name,k)=>{const p=settingPlan();if(name==='goal'){k=Math.max(peak,k);if(k!==p.target)act('setGoal:'+k)}else if(walkPaces[k]!==p.goal)act('setPace:'+walkPaces[k])};
board.addEventListener('pointerdown',e=>{const el=e.target.closest('[data-set]');grip=el?{el,x:e.clientX,id:e.pointerId,on:false}:null});
board.addEventListener('pointermove',e=>{
if(!grip||e.pointerId!==grip.id||!grip.on&&Math.abs(e.clientX-grip.x)<7)return;
if(!grip.on){grip.on=true;try{board.setPointerCapture(e.pointerId)}catch{}}
const r=grip.el.getBoundingClientRect();pick(grip.el.dataset.set,clamp(Math.floor((e.clientX-r.left)/r.width*6),0,5))
});
const drop=()=>{if(grip?.on)document.addEventListener('click',ev=>ev.stopPropagation(),{capture:true,once:true,signal:AbortSignal.timeout(120)});grip=null};
board.addEventListener('pointerup',drop);board.addEventListener('pointercancel',drop);
board.addEventListener('input',e=>{if(e.target.dataset.range)pick(e.target.dataset.range,+e.target.value)});
board.addEventListener('change',e=>{if('clock' in e.target.dataset&&/^\d\d:\d\d/.test(e.target.value)){const [h,m]=e.target.value.split(':').map(Number);settingRemind(true,h,m)}})
}
const FREE_LEVELS=2;
let storeShop=null,storeStarted=false,storeBusy=false;
function premiumOn_app(){return hasNative()?nativePass.active===true:['month','year'].includes(mem.previewPlan)}
function levelOpen(i){return i<FREE_LEVELS||premiumOn()}
function stageOpen(idx,i=peak){return levelOpen(i)||completed(idx,i)}
const TRIAL_DAYS={year:7,month:0};
function storeOffer(plan){
const year=plan==='year',unit=year?'Jahr':'Monat',item=hasNative()?storeShop?.[plan]:{price:francs(rates[plan]),trial:TRIAL_DAYS[plan]>0,trialDays:TRIAL_DAYS[plan]};
if(!item?.price)return {plan,unit,price:'',trial:0,cost:''};
const price=item.price.replace(/ /g,'\u00a0');
return {plan,unit,price,trial:item.trial?item.trialDays:0,cost:price+' im '+unit+'.'}
}
const storeState=()=>!hasNative()?'ready':!storeShop?'loading':storeShop.state!=='ready'||!storeShop.year&&!storeShop.month?'away':storeShop.canBuy===false?'closed':'ready';
function storeTake(shop){
storeShop=shop;
if(shop.state==='ready'&&!shop[cadence])cadence=cadence==='year'?'month':'year';
pmRefresh()
}
function storeLoad(){
storeShop=null;pmRefresh();
return nativeProducts().catch(()=>null).then(r=>storeTake(r&&typeof r==='object'?r:{state:'unavailable'}))
}
const storeShown=shop=>JSON.stringify([shop?.state,shop?.canBuy!==false,...['year','month'].map(k=>[shop?.[k]?.price,shop?.[k]?.trial&&shop[k].trialDays])]);
function storeAgain(){
if(storeBusy)return;
nativeProducts().then(r=>{if(!storeBusy&&r?.state==='ready'&&storeShown(r)!==storeShown(storeShop))storeTake(r)}).catch(()=>{})
}
function storeStart(){
if(storeStarted||!hasNative())return;
storeStarted=true;
document.addEventListener('visibilitychange',()=>{if(!document.hidden&&!storeBusy){nativeEntitlement().catch(()=>{});storeAgain()}});
onNativePremium(()=>{if(!premiumOn())storeAgain()});
storeLoad()
}
function bindStore(){storeStart();pmBind();bindCerts()}
const storeSays={pending:'Der Kauf wartet noch auf eine Freigabe.',unavailable:'Der App Store antwortet gerade nicht. Versuch es später nochmals.',failed:'Der Kauf hat nicht geklappt. Versuch es nochmals.'};
function storeOpened(){if(walkNew()&&trail.at(-1)==='willkommen')go(trail.pop(),false);else go('premium',place!=='premium')}
async function storeBuy_app(plan,then){
const done=()=>{dismiss();cue('premium');if(then)then();else storeOpened()};
if(!hasNative()){mem.previewPlan=plan;persist();done();note('Vorschau. Es wird nichts abgebucht.');return}
if(storeBusy)return;
if(!storeOffer(plan).price){storeLoad();return}
storeBusy=true;pmRefresh();
const answer=await nativeBuy(plan).catch(()=>({state:'failed'}));
storeBusy=false;
if(answer?.active===true&&['active','trial'].includes(answer.state)){done();return}
pmRefresh();
if(answer?.state!=='cancelled')note(storeSays[answer?.state]||storeSays.failed)
}
async function storeRestore(){
if(!hasNative()){sheet('Kauf wiederherstellen',`<p>In der App holst du hier ein Abo zurück, das du mit deinem Apple Account gekauft hast. In dieser Vorschau gibt es keinen Kauf.</p>${primary('dismiss','Verstanden')}`);return}
if(storeBusy)return;
storeBusy=true;pmRefresh();
const answer=await nativeRestore().catch(()=>({state:'failed'}));
storeBusy=false;
if(answer?.active===true){dismiss();cue('save');buzz('success');storeOpened();note('Dein Abo ist zurück.');return}
pmRefresh();
if(answer?.state==='cancelled')return;
note(answer?.state==='none'?'Zu deinem Apple Account läuft kein Abo.':storeSays.unavailable)
}
function storeManage(){
nativeManage().then(r=>{if(r?.state==='unavailable')storeCancel();else dismiss()},storeCancel)
}
const storeDate=iso=>{const d=new Date(iso);return iso&&Number.isFinite(+d)?d.toLocaleDateString('de-CH',{day:'numeric',month:'long',year:'numeric'}):''};
async function managePremium(){
if(!hasNative()){
const o=storeOffer(mem.previewPlan||cadence);
sheet('Dein Abo',`<p>Ein ${o.unit}, ${o.price}</p><p>Das ist eine Vorschau. Es läuft kein echtes Abo.</p>${primary('endPremium','Vorschau beenden')}${btn('dismiss','Zurück','ghost')}`);return
}
const s=await nativeEntitlement().catch(()=>nativePass);
if(!s.active){draw();return}
const o=storeOffer(s.plan),end=storeDate(s.until),free=storeDate(s.trialEnds);
const line=s.state==='trial'?(s.renews?`Gratis bis ${free||end}.${o.price?` Danach ${o.price} im ${o.unit}.`:''}`:`Gratis bis ${free||end}. Danach endet Premium.`):end?(s.renews?'Verlängert sich am '+end+'.':'Läuft bis '+end+' und endet dann.'):'';
sheet('Dein Abo',`<p>${s.plan==='month'?'Ein Monat':'Ein Jahr'}${o.price?', '+o.price:''}</p>${line?`<p>${line}</p>`:''}${primary('storeManage','Ändern oder kündigen')}${btn('dismiss','Zurück','ghost')}`)
}
const storeLink=(kind,label)=>typeof legalLink==='function'?legalLink(kind,label):'';
function storeCancel(){
sheet('So kündigst du',`<p>Öffne auf dem iPhone die Einstellungen. Tippe oben auf deinen Namen, dann auf «Abonnements» und auf SwissTalk.</p><p>Premium läuft bis zum Ende der bezahlten Zeit. Deine Höhenmeter, Wörter und Ergebnisse bleiben.</p>${primary('dismiss','Verstanden')}`)
}
function storeTerms(){
const offers=['year','month'].map(storeOffer).filter(o=>o.price),prices=offers.map(o=>o.price+' im '+o.unit),free=offers.filter(o=>o.trial);
sheet('Bedingungen',`${prices.length?`<p>SwissTalk Premium kostet ${prices.join(' oder ')}.${free.length?` ${free.length<offers.length?'Beim Abo für ein '+free[0].unit+' sind d':'D'}ie ersten ${free[0].trial} Tage ${free.length<offers.length?'':'sind '}gratis.`:''}</p>`:''}<p>Das Abo verlängert sich, bis du kündigst. Kündige mindestens 24 Stunden vor dem Ende, sonst bucht Apple die nächste Zeit über deinen Apple Account ab.</p>
 <p>${storeLink('terms','Alle Bedingungen')||'<a href="https://www.apple.com/legal/internet-services/itunes/dev/stdeula/" target="_blank" rel="noopener noreferrer">Nutzungsbedingungen von Apple</a>'}</p>${primary('dismiss','Verstanden')}${btn('storeCancel','So kündigst du','ghost')}`)
}
function storePrivacy(){
sheet('Datenschutz',`<p>Dein Lernstand liegt auf diesem Gerät. SwissTalk braucht kein Konto. Deine Sprachaufnahmen werden beim Verlassen der Übung gelöscht.</p><p>Den Kauf wickelt Apple ab. SwissTalk sieht deine Zahlungsdaten nicht.</p><p>${storeLink('privacy','Ganze Erklärung')}</p>${primary('dismiss','Verstanden')}`)
}
function storeAction(a){
const f={storeRestore,storeCancel,storeTerms,storePrivacy,storeManage,storeRetry:storeLoad}[a];
if(!f)return false;
f();return true
}
const tongueOrder=['de','en','fr','it','pt','sq','es'],tongueVoices={de:'de-DE',en:'en-GB',fr:'fr-FR',it:'it-IT',pt:'pt-PT',sq:'sq-AL',es:'es-ES'};
const tongueToken=/\b[ABC][12]\b|\d+(?:[’'.,:]\d+)*/g,tongueNumber='(\\d+(?:[’\'.,:]\\d+)*)';
let tongue='de',tongueRows=new Map(),tongueOpen=[],tongueKnown=new Map(),tongueWatch=null,tongueLost=null;
function tongueLoad(lang){
const at=tongueOrder.indexOf(lang);tongueRows=new Map();tongueOpen=[];tongueKnown.clear();
if(at<1)return;
for(const line of (D.Interface||'').split('\n')){
const cells=line.split('\t'),key=cells[0];if(!key||cells.length<2)continue;
const form=cells[1]==='='?key:cells[at];if(!form)continue;
if(!key.includes('{}')){tongueRows.set(key,form);continue}
const kinds=key.match(/#|@|\{\}/g),re=key.split(/(#|@|\{\})/).map(s=>s==='#'?tongueNumber:s==='@'?'([ABC][12])':s==='{}'?'(.+?)':s.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')).join('');
tongueOpen.push([RegExp('^'+re+'$','s'),kinds,form,key.replace(/#|@|\{\}/g,'').length])
}
tongueOpen.sort((a,b)=>b[3]-a[3])
}
function tongueFill(form,found){
if(form.includes('¦')){const n=found['#']?.[0];form=form.split('¦')[n==='1'||tongue==='fr'&&n==='0'?0:1]}
const next={};
return form.replace(/(#|@|\{\^?\})(\d?)/g,(_,kind,n)=>found[kind]?.[n?n-1:(next[kind]=(next[kind]??-1)+1)]??'')
}
function tongueFind(core,loose){
const exact=tongueRows.get(core);if(exact!==undefined)return exact;
const found={'#':[],'@':[]},shape=core.replace(tongueToken,m=>{const kind=/^[ABC]/.test(m)?'@':'#';found[kind].push(m);return kind});
if(shape!==core){const form=tongueRows.get(shape);if(form!==undefined)return tongueFill(form,found)}
if(!/\p{L}/u.test(shape.replace(/(?<!\p{L})(CHF|km|m)(?!\p{L})/gu,'')))return core;
for(const [re,kinds,form] of tongueOpen){
const m=core.match(re);if(!m)continue;
const got={'#':[],'@':[],'{}':[]};kinds.forEach((kind,i)=>got[kind].push(kind==='{}'?inTongue(m[i+1]):m[i+1]));
got['{^}']=m.slice(1).filter((_,i)=>kinds[i]==='{}').map((x,i)=>tongueRows.get(x+'^')??got['{}'][i]);
return tongueFill(form,got)
}
for(const [cut,all] of [[/( · |　+| \/ )/,false],[/(?<=[.!?…]»?)( )/,true],...loose?[[/(, )/,false]]:[]]){
const bits=core.split(cut);if(bits.length<3)continue;
const done=bits.map((b,i)=>i%2||!b?b:tongueFind(b,loose));
if(all?done.every(x=>x!==null):done.some((x,i)=>i%2===0&&x!==null&&x!==bits[i]))return done.map((x,i)=>x??bits[i]).join('')
}
return null
}
const tongueDates=new Set(),dateTongue={de:'de-CH',en:'en-GB',fr:'fr-CH',it:'it-CH',pt:'pt-PT',es:'es-ES'};
const albanian={long:['janar','shkurt','mars','prill','maj','qershor','korrik','gusht','shtator','tetor','nëntor','dhjetor'],weekday:['e diel','e hënë','e martë','e mërkurë','e enjte','e premte','e shtunë']};
function dateText(date,options){
let text;
if(tongue==='sq'){
const utc=options.timeZone==='UTC',get=n=>date[(utc?'getUTC':'get')+n](),month=albanian.long[get('Month')];
text=[options.weekday&&albanian.weekday[get('Day')]+',',options.day&&get('Date'),options.month&&(options.month==='narrow'?month[0].toUpperCase():options.month==='short'?month.slice(0,3):month),options.year&&get('FullYear')].filter(Boolean).join(' ')
}else text=date.toLocaleDateString(dateTongue[tongue],options);
if(tongue!=='de')tongueDates.add(text);
return text
}
function inTongue(text,loose=false){
if(tongue==='de'||typeof text!=='string'||tongueDates.has(text)||!/\p{L}/u.test(text))return text;
const mark=loose?'\n'+text:text;let out=tongueKnown.get(mark);if(out!==undefined)return out;
const [,before,core,after]=text.match(/^(\s*)([\s\S]*?)(\s*)$/),hit=tongueFind(core.replace(/\s+/g,' '),loose);
out=hit===null?text:before+hit+after;
if(hit===null)tongueLost?.set(core,loose);
if(tongueKnown.size>5000)tongueKnown.clear();
tongueKnown.set(mark,out);return out
}
const tongueKeep='[lang="gsw-CH"],[translate="no"],script,style,textarea',tongueLabels=['aria-label','placeholder','title','alt'];
const tongueSeen=new WeakMap();
function tongueText(node){
const text=node.data,seen=tongueSeen.get(node);if(seen&&seen[1]===text&&seen[2]===tongue)return;
const from=seen&&seen[1]===text?seen[0]:text,to=inTongue(from);
tongueSeen.set(node,[from,to,tongue]);if(to!==text)node.data=to
}
function tongueLabel(el){
const all=tongueSeen.get(el)||{};
for(const name of tongueLabels){
const text=el.getAttribute(name),seen=all[name];if(!text||seen&&seen[1]===text&&seen[2]===tongue)continue;
const from=seen&&seen[1]===text?seen[0]:text,to=inTongue(from,true);
all[name]=[from,to,tongue];if(to!==text)el.setAttribute(name,to)
}
if(el.lang==='de-CH'||el.dataset.tongue){el.dataset.tongue='1';el.lang=tongue==='de'?'de-CH':tongue}
tongueSeen.set(el,all)
}
const tongueMarks=tongueLabels.map(n=>'['+n+']').join(',')+',[lang="de-CH"],[data-tongue]';
function tongueWalk(root){
if(root.nodeType===3){if(!root.parentElement?.closest(tongueKeep))tongueText(root);return}
if(root.nodeType!==1||root.closest('[translate="no"]'))return;
if(root.matches(tongueMarks))tongueLabel(root);
for(const el of root.querySelectorAll(tongueMarks))if(!el.closest('[translate="no"]'))tongueLabel(el);
if(root.closest(tongueKeep))return;
const walk=document.createTreeWalker(root,5,n=>n.nodeType===1?n.matches(tongueKeep)?2:3:1);
for(let n=walk.nextNode();n;n=walk.nextNode())tongueText(n)
}
function translatePage(){
if(!tongueWatch)return;
tongueWalk(document.body);tongueWatch.takeRecords()
}
function watchTongue(){
document.documentElement.lang=tongue==='de'?'de-CH':tongue;
if(tongue==='de'||tongueWatch||!globalThis.MutationObserver)return;
tongueWatch=new MutationObserver(list=>{
for(const m of list){
if(m.type==='attributes'){if(!m.target.closest('[translate="no"]'))tongueLabel(m.target)}
else if(m.type==='characterData')tongueWalk(m.target);
else for(const n of m.addedNodes)if(n.isConnected)tongueWalk(n)
}
tongueWatch.takeRecords()
});
tongueWatch.observe(document.body,{subtree:true,childList:true,characterData:true,attributes:true,attributeFilter:tongueLabels})
}
let coursePlaces=null;
function allPlaces(){
if(coursePlaces)return coursePlaces;
const list=[],add=(o,field,key,part=0)=>{if(typeof o?.[field]==='string')list.push([o,field,o[field],key,part])};
const word=c=>{c.ger=c.de;add(c,'de',c.id);if(c.example?.de){c.example.ger=c.example.de;add(c.example,'de',c.id,1)}};
coreWords.forEach(word);
everyStage.flat().forEach(u=>{if(u.core)add(u,'topic','scene-'+u.ch,0);else{u.cards.forEach(word);add(u,'topic',u.id+'.topic');add(u,'task',u.id+'.task');u.cards.forEach(c=>add(c,'topic',u.id+'.topic'))}});
(D.Everyday||[]).forEach(u=>{add(u,'topic',u.id+'.topic');add(u,'task',u.id+'.task')});
D.Scenes.forEach((s,i)=>s.de.forEach((_,k)=>add(s.de,k,'scene-'+i,k)));
D.Speaking.forEach((s,i)=>s.turns.forEach((t,k)=>add(t.directions,'de','speak-'+i,k)));
D.Encounters.forEach((e,i)=>['goal','tip','name'].forEach(f=>add(e,f,'talk-'+i+'.'+f)));
(D.Adventures||[]).forEach(s=>{
['title','person','goal'].forEach(f=>add(s,f,s.id+'.'+f));
for(const [k,n] of Object.entries(s.nodes)){add(n.line,'de',s.id+'.'+k+'.line');(n.choices||[]).forEach((c,i)=>{add(c.say,'de',s.id+'.'+k+'.'+i+'.say');add(c,'tip',s.id+'.'+k+'.'+i+'.tip')})}
});
const test=D.Assessment;
if(test){
test.skills.forEach((_,k)=>add(test.skills,k,'test.skill.'+k));
for(const [code,s] of Object.entries(test.stages)){
add(s,'topic','test.'+code+'.topic');s.details.forEach((_,k)=>add(s.details,k,'test.'+code+'.detail.'+k));
s.items.forEach(q=>{add(q,'task',q.id+'.task');add(q,'reason',q.id+'.reason');q.options.forEach((_,k)=>add(q.options,k,q.id+'.'+k))})
}
}
return coursePlaces=list
}
function german(c){return c.ger||c.de}
function useTongue(lang){
const next=tongueOrder.includes(lang)?lang:'de';if(next===tongue)return;
const words=next==='de'?null:JSON.parse(D.Meanings?.[next]||'{}');
if(words){
D.Scenes.forEach((s,i)=>words['scene-'+i]??=s[next]);
D.Speaking.forEach((s,i)=>words['speak-'+i]??=s.turns.map(t=>t.directions[next]))
}
for(const [o,field,de,key,part] of allPlaces()){const w=words?.[key];o[field]=(Array.isArray(w)?w[part]:part?null:w)||de}
tongue=next;tongueLoad(next);dictBanks={};cardNotes.clear();watchTongue()
}
function startTongue(){useTongue(walkLang())}
const tongueAction=()=>false;

let scaleFactor=1;
function adjustForKeyboard(){
const v=window.visualViewport,box=$('#case'),field=document.activeElement;
const keyboard=Math.max((window.safeEdges?.bottom||0)+52,window.keyboardInset||0,innerHeight-(v?.height||innerHeight));
const editing=field?.matches('input:not([type=range],[type=checkbox],[type=radio],[type=time]),textarea');
box.classList.toggle('software',!!editing&&keyboard>155);
box.classList.toggle('editing',!!editing);
box.style.setProperty('--keyboard',(editing?keyboard/scaleFactor:0)+'px');
if(editing)requestAnimationFrame(()=>field.scrollIntoView({block:'nearest'}))
}
const webDrin=parent!==window;
const webSag=typ=>{if(webDrin)parent.postMessage({probe:typ},location.origin)};
document.documentElement.classList.toggle('drin',webDrin);
function webNeu(m){m.dialect='zh';m.onboarded=true;m.zh={...m.zh,plan:{start:0,target:1,goal:10,unit:'min'}}}
function getSaved(){const m=getSaved_app();if(!m.dialect)webNeu(m);return m}
walkTongues.splice(1);
function walkStops(){return walkStops_app().filter(i=>i!==walkIs('tongue'))}
function webEinfuehrung(){dismiss();draftPlan={...newPlan(),step:0};go('willkommen')}
function settingBoard(){
return settingBoard_app().replace(/<section><h3>Sprache<\/h3>[\s\S]*?<\/section>/,'').replace('<section class="boardLinks">','<section class="boardLinks">'+btn('webEinfuehrung','Einführung ansehen'))
}
function settingWipe(){
settingWipe_app();wipedState=draftPlan=null;delete mem.walk;webNeu(mem);trail=[];persist();go('start',false);note('Du startest wieder ganz unten.')
}
function premiumOn(){return false}
const webTest=typeof anmelden==='undefined'?'':anmelden.testen('../','website-app'),webStore=D.store&&!(typeof anmelden!=='undefined'&&anmelden.geraet==='Android')?D.store:'',webNoch=D.store||webTest?'Bald für Android':'Bald im App Store';
if(webTest||D.store&&!webStore){const a=document.querySelector('#leiste :is(a:not(#zurueck),button)'),b=document.createElement('button');b.type='button';b.dataset.do='webBald';b.textContent=webNoch;a?.replaceWith(b)}
const webKnopf=()=>webStore?`<a class="pmGo" href="${esc(webStore)}" target="_blank" rel="noopener">Im App Store laden</a>`:btn('webBald',webNoch,'pmGo');
function webBald(){
if(webStore){open(webStore,'_blank','noopener');return}
webMelden('A1 und A2 kannst du hier schon ganz spielen. In der App geht es weiter bis C2.','Weiterspielen')
}
let webEtappe=false,webGefragt=false;
function webMelden(text,weg){
const feld=webTest||document.querySelector('#melden')?.innerHTML;webGefragt=true;
sheet(webNoch,`<p>${text}</p>`+(feld?`<div class="webMelden">${feld}</div>${btn('dismiss',weg,'ghost')}`:primary('dismiss',weg)));
const box=$('#overlay .webMelden');if(!box||webTest)return;
anmelden.binde(box.querySelector('form'),()=>({quelle:'website-app'}),()=>{
mem.webDabei=true;persist();$('#overlay .ghost').textContent='Weiterspielen';box.previousElementSibling.remove();
box.innerHTML='<p class="dabei" lang="gsw" tabindex="-1">Du bisch debii.</p><p role="status">'+anmelden.dann+'</p>'+anmelden.folgen;box.firstChild.focus({preventScroll:true})
})
}
function queueMoment(m){if(m?.type==='stage')webEtappe=true;queueMoment_app(m)}
function webFrage(){
const darf=()=>webEtappe&&!webGefragt&&!mem.webDabei&&!webStore&&document.querySelector('#melden')&&place==='start'&&!$('#overlay').childElementCount;
if(darf())setTimeout(()=>{if(darf())webMelden('In der App geht es weiter bis C2.','Später')},1600)
}
function storeBuy(){webBald()}
function pmBuy(){const o=storeOffer(cadence);return `${webKnopf()}<p class="pmTerms">${o.trial?o.trial+' Tage gratis, dann ':''}<b>${o.cost}</b> <span>Verlängert sich automatisch, jederzeit kündbar.</span></p>`}
function pmStart(id){
const hier=peak;peak=id==='szenen'?0:Math.min(hier,FREE_LEVELS-1);
try{
if(id!=='wocheplan')return pmStart_app(id);
const theme=wkThemes[peak*4];return pmTaste[id]={lang:dialect,peak:hier,n:0,pick:null,right:0,theme,qs:wkQuestions(theme,0)}
}finally{peak=hier}
}
const webNurOffen=new Set(['mitreden','frei','studio','nachsprechen']);
function go(page,push=true){go_app(webNurOffen.has(page)&&!levelOpen(peak)?'premium':page,push);if(page==='start')webFrage()}
function stagePhrase(u){return levelOpen(u.levelIndex)?stagePhrase_app(u):u.topic}
function levelsSheet(n,step){if(levelOpen(peak))levelsSheet_app(n,step);else go('premium')}
function practiceNode(idx,node=null){if(levelOpen(peak))practiceNode_app(idx,node);else go('premium')}
function gateWords(level){return cat[level].slice(0,3).map(u=>({[dialect]:u.topic,de:u.cards.length+' Wörter'}))}
function certHead(i){return levelOpen(i)?certHead_app(i):`<h1>Zertifikat ${levels[i]}</h1><p>${esc(certData().stages[levels[i]].topic)}. 20 Fragen, gratis in der App.</p>`}
function certActions(i){
return levelOpen(i)?certActions_app(i):`${webKnopf()}<div class="pmLinks">${btn('certView:'+i,'Muster ansehen')}${btn('certInfo','So zählt der Test')}</div>${certHonest}`
}
function certStart(i){if(levelOpen(i))certStart_app(i);else go('premium')}
function certResume(i){if(levelOpen(i))certResume_app(i);else go('premium')}
function dictContent(){
const text=dictContent_app();if(!dictQuery.trim()||dictSaved||dictHits.open.length||!text.includes('>Kein Treffer<'))return text;
const zu=dictBank(dictLang()).filter(o=>!levelReady(grade(o.c))&&(dictLevel<0||grade(o.c)===dictLevel)).length;if(!zu)return text;
return `<div class="dictNone"><h2 role="status">${dictLevel<0?'Kein Treffer in A1 und A2':num(zu)+' Einträge auf Stufe '+levels[dictLevel]}</h2>${dictLevel<0?`<p>Mit Premium suchst du in ${num(zu)} Einträgen mehr.</p>`:''}${primary('premium','Mit Premium nachschlagen')}</div>`
}
function walkQuietWay(p){return walkSteps[p.step]==='level'&&(p.view||'choose')==='choose'?'':walkQuietWay_app(p)}
function walkLevelView(p){
const text=walkLevelView_app(p),u=cat[p.start];
return levelOpen(p.start)?text:text.replace(/<button data-do="walkReveal"[\s\S]*?<\/button>/,`<p class="walkQuote"><em>${esc(u[0].topic)}</em><small>und ${u.length-1} weitere Etappen</small></p>`)
}
function size(){
const flaeche=$('#showcase'),w=flaeche.clientWidth,h=flaeche.clientHeight,box=$('#case');if(!w||!h)return;
const breit=!webDrin&&w>h*.72,frei=breit&&h>560?16:0,hoch=h-frei*2,z=scaleFactor=breit?Math.min(1.25,hoch/874):Math.min(w/402,h/620),kurz=hoch/z<828;
box.classList.toggle('short',kurz);box.classList.toggle('flach',hoch/z<700);box.classList.toggle('frei',!!frei);box.style.height=hoch/z+'px';box.style.top=frei+'px';box.style.left=Math.max(0,(w-402*z)/2)+'px';
box.style.setProperty('--zoom',z);box.style.setProperty('--top',(!webDrin?12:kurz?28:55)+'px');box.style.setProperty('--bottom',(kurz?12:26)+'px');
adjustForKeyboard()
}
function act(value){
const [a,arg]=value.split(':');
if(a==='webBald'){webBald();return}
if(a==='webEinfuehrung'){webEinfuehrung();return}
if(a==='dialogLevel'&&!levelOpen(Number(arg))){dismiss();go('premium');return}
act_app(value)
}
function back(){
if(webDrin&&place==='start'&&!trail.length&&!$('#overlay').childElementCount){webSag('raus');return}
back_app()
}
async function webMikro(){
let da=!!(navigator.mediaDevices?.getUserMedia&&window.MediaRecorder);
if(da)try{da=(await navigator.mediaDevices.enumerateDevices()).some(g=>g.kind==='audioinput')}catch{}
document.documentElement.classList.toggle('ohneMikro',!da)
}
function webStart(){
for(const typ of ['focusin','focusout'])document.addEventListener(typ,()=>requestAnimationFrame(adjustForKeyboard));
visualViewport?.addEventListener('resize',adjustForKeyboard);
addEventListener('message',e=>{if(e.origin!==location.origin||e.data!=='halt')return;const nahm=recording();stopMedia();if(nahm)draw()});
globalThis.speechSynthesis?.getVoices();
webMikro();navigator.mediaDevices?.addEventListener?.('devicechange',webMikro);
document.querySelector('#zurueck')?.addEventListener('click',e=>{if(history.length>1&&document.referrer.startsWith(location.origin)){e.preventDefault();history.back()}});
if(!webDrin)return;
const bilder=all('#screen img').filter(b=>b.getBoundingClientRect().width);
Promise.race([Promise.allSettled(bilder.map(b=>b.decode())),new Promise(ok=>setTimeout(ok,2500))]).then(()=>{
for(const a of document.getAnimations())if(a.effect.getComputedTiming().endTime<1e5)a.finish();
requestAnimationFrame(()=>webSag('bereit'))
})
}

boot();
webStart();
})();
