import type { Locale } from "@/lib/locales";

type AviDockContent = {
  heading: string; intro: string; contact: string; explore: string;
  platform: string; workflowHeading: string; workflowIntro: string;
  titles: string[]; texts: string[]; simulatorLabel: string;
  simulatorHeading: string; simulatorText: string; simulatorNote: string;
  contactHeading: string; contactText: string;
};

export const AVIDOCK_CONTENT = {
  no: {
    heading: "Din DJI Dock. Én plattform.",
    intro: "Styring av DJI Dock fra AviSafe. Planlegg, gjennomfør og evaluer operasjonene i én plattform – fra den første planen til erfaringene etter flyging.",
    contact: "Ta kontakt", explore: "Utforsk AviDock", platform: "Alt samlet i AviSafe",
    workflowHeading: "Fra plan til erfaring", workflowIntro: "En sammenhengende arbeidsflyt for teamet, dronen og oppdraget.",
    titles: ["Planlegg", "Gjennomfør", "Evaluer"],
    texts: ["Samle planleggingen i AviSafe og gi teamet et felles utgangspunkt før oppdraget.", "Styr DJI Dock fra samme plattform som dere bruker til å planlegge operasjonene.", "Se tilbake på gjennomføringen og ta med erfaringene inn i neste oppdrag."],
    simulatorLabel: "AviDock simulator", simulatorHeading: "Tren før det gjelder.",
    simulatorText: "AviDock-simulatoren lar deg trene opp pilotene i forkant. Gjør teamet kjent med arbeidsflyten og øv på gjennomføringen før den virkelige operasjonen.",
    simulatorNote: "Forberedelse er en del av oppdraget.",
    contactHeading: "La oss snakke om dine dock-operasjoner.", contactText: "Vil du vite mer om AviDock og mulighetene for ditt team? Ta kontakt for en prat om styring, arbeidsflyt og simulatortrening.",
  },
  en: {
    heading: "Your DJI Dock. One platform.", intro: "Control DJI Dock from AviSafe. Plan, carry out and evaluate operations in one platform – from the first plan to the lessons after each flight.",
    contact: "Get in touch", explore: "Explore AviDock", platform: "Everything together in AviSafe",
    workflowHeading: "From planning to learning", workflowIntro: "One connected workflow for the team, the drone and the mission.",
    titles: ["Plan", "Operate", "Evaluate"], texts: ["Bring planning together in AviSafe and give the team a shared starting point before the mission.", "Control DJI Dock from the same platform you use to plan your operations.", "Review the operation and bring what you learn into the next mission."],
    simulatorLabel: "AviDock simulator", simulatorHeading: "Train before it matters.", simulatorText: "The AviDock simulator lets you train your pilots in advance. Familiarise the team with the workflow and practise execution before the real operation.", simulatorNote: "Preparation is part of the mission.",
    contactHeading: "Let's talk about your dock operations.", contactText: "Want to learn more about AviDock and the possibilities for your team? Get in touch to discuss control, workflows and simulator training.",
  },
  nl: {
    heading: "Jouw DJI Dock. Eén platform.", intro: "Bestuur DJI Dock vanuit AviSafe. Plan, voer uit en evalueer operaties op één platform – van het eerste plan tot de inzichten na elke vlucht.",
    contact: "Neem contact op", explore: "Ontdek AviDock", platform: "Alles samen in AviSafe",
    workflowHeading: "Van planning naar inzicht", workflowIntro: "Eén samenhangende werkwijze voor het team, de drone en de missie.",
    titles: ["Plan", "Voer uit", "Evalueer"], texts: ["Breng de planning samen in AviSafe en geef het team een gezamenlijk vertrekpunt voor de missie.", "Bestuur DJI Dock vanuit hetzelfde platform waarmee je de operaties plant.", "Kijk terug op de uitvoering en neem de ervaringen mee naar de volgende missie."],
    simulatorLabel: "AviDock-simulator", simulatorHeading: "Train voordat het erop aankomt.", simulatorText: "Met de AviDock-simulator kun je piloten vooraf trainen. Maak het team vertrouwd met de werkwijze en oefen de uitvoering vóór de echte operatie.", simulatorNote: "Voorbereiding is onderdeel van de missie.",
    contactHeading: "Laten we praten over jouw dock-operaties.", contactText: "Meer weten over AviDock en de mogelijkheden voor jouw team? Neem contact op voor een gesprek over besturing, werkwijzen en simulatortraining.",
  },
  de: {
    heading: "Ihre DJI Dock. Eine Plattform.", intro: "Steuern Sie DJI Dock über AviSafe. Planen, durchführen und auswerten auf einer Plattform – vom ersten Plan bis zu den Erkenntnissen nach dem Flug.",
    contact: "Kontakt aufnehmen", explore: "AviDock entdecken", platform: "Alles vereint in AviSafe",
    workflowHeading: "Von der Planung zur Erfahrung", workflowIntro: "Ein durchgängiger Arbeitsablauf für das Team, die Drohne und den Einsatz.",
    titles: ["Planen", "Durchführen", "Auswerten"], texts: ["Bündeln Sie die Planung in AviSafe und schaffen Sie eine gemeinsame Grundlage für das Team vor dem Einsatz.", "Steuern Sie DJI Dock über dieselbe Plattform, auf der Sie Ihre Einsätze planen.", "Blicken Sie auf die Durchführung zurück und nehmen Sie die Erfahrungen in den nächsten Einsatz mit."],
    simulatorLabel: "AviDock-Simulator", simulatorHeading: "Trainieren, bevor es darauf ankommt.", simulatorText: "Mit dem AviDock-Simulator können Sie Ihre Piloten im Voraus schulen. Machen Sie das Team mit dem Arbeitsablauf vertraut und üben Sie die Durchführung vor dem echten Einsatz.", simulatorNote: "Vorbereitung ist Teil des Einsatzes.",
    contactHeading: "Sprechen wir über Ihre Dock-Einsätze.", contactText: "Möchten Sie mehr über AviDock und die Möglichkeiten für Ihr Team erfahren? Kontaktieren Sie uns für ein Gespräch über Steuerung, Arbeitsabläufe und Simulatortraining.",
  },
  da: {
    heading: "Din DJI Dock. Én platform.", intro: "Styring af DJI Dock fra AviSafe. Planlæg, gennemfør og evaluér operationerne på én platform – fra den første plan til erfaringerne efter flyvningen.",
    contact: "Kontakt os", explore: "Udforsk AviDock", platform: "Alt samlet i AviSafe",
    workflowHeading: "Fra plan til erfaring", workflowIntro: "En sammenhængende arbejdsgang for teamet, dronen og missionen.",
    titles: ["Planlæg", "Gennemfør", "Evaluér"], texts: ["Saml planlægningen i AviSafe og giv teamet et fælles udgangspunkt før missionen.", "Styr DJI Dock fra den samme platform, som I bruger til at planlægge operationerne.", "Se tilbage på gennemførelsen og tag erfaringerne med til næste mission."],
    simulatorLabel: "AviDock-simulator", simulatorHeading: "Træn, før det gælder.", simulatorText: "AviDock-simulatoren lader dig træne piloterne på forhånd. Gør teamet fortroligt med arbejdsgangen og øv gennemførelsen før den virkelige operation.", simulatorNote: "Forberedelse er en del af missionen.",
    contactHeading: "Lad os tale om dine dock-operationer.", contactText: "Vil du vide mere om AviDock og mulighederne for dit team? Kontakt os for en snak om styring, arbejdsgange og simulatortræning.",
  },
  sv: {
    heading: "Din DJI Dock. En plattform.", intro: "Styr DJI Dock från AviSafe. Planera, genomför och utvärdera operationerna i en plattform – från den första planen till erfarenheterna efter flygningen.",
    contact: "Kontakta oss", explore: "Utforska AviDock", platform: "Allt samlat i AviSafe",
    workflowHeading: "Från plan till erfarenhet", workflowIntro: "Ett sammanhängande arbetsflöde för teamet, drönaren och uppdraget.",
    titles: ["Planera", "Genomför", "Utvärdera"], texts: ["Samla planeringen i AviSafe och ge teamet en gemensam utgångspunkt före uppdraget.", "Styr DJI Dock från samma plattform som ni använder för att planera operationerna.", "Se tillbaka på genomförandet och ta med erfarenheterna till nästa uppdrag."],
    simulatorLabel: "AviDock-simulator", simulatorHeading: "Träna innan det gäller.", simulatorText: "AviDock-simulatorn låter dig utbilda piloterna i förväg. Gör teamet bekant med arbetsflödet och öva på genomförandet före den verkliga operationen.", simulatorNote: "Förberedelse är en del av uppdraget.",
    contactHeading: "Låt oss prata om dina dock-operationer.", contactText: "Vill du veta mer om AviDock och möjligheterna för ditt team? Kontakta oss för ett samtal om styrning, arbetsflöden och simulatorträning.",
  },
  fi: {
    heading: "DJI Dockisi. Yksi alusta.", intro: "Ohjaa DJI Dockia AviSafesta. Suunnittele, toteuta ja arvioi operaatiot yhdellä alustalla – ensimmäisestä suunnitelmasta lennon jälkeisiin oppeihin.",
    contact: "Ota yhteyttä", explore: "Tutustu AviDockiin", platform: "Kaikki yhdessä AviSafessa",
    workflowHeading: "Suunnitelmasta kokemukseen", workflowIntro: "Yhtenäinen työnkulku tiimille, dronelle ja tehtävälle.",
    titles: ["Suunnittele", "Toteuta", "Arvioi"], texts: ["Kokoa suunnittelu AviSafeen ja anna tiimille yhteinen lähtökohta ennen tehtävää.", "Ohjaa DJI Dockia samalla alustalla, jolla suunnittelet operaatiot.", "Arvioi toteutusta ja hyödynnä kokemuksia seuraavassa tehtävässä."],
    simulatorLabel: "AviDock-simulaattori", simulatorHeading: "Harjoittele ennen tositoimia.", simulatorText: "AviDock-simulaattorilla voit kouluttaa lentäjät etukäteen. Tutustuta tiimi työnkulkuun ja harjoitelkaa toteutusta ennen varsinaista operaatiota.", simulatorNote: "Valmistautuminen on osa tehtävää.",
    contactHeading: "Keskustellaan dock-operaatioistasi.", contactText: "Haluatko tietää lisää AviDockista ja tiimisi mahdollisuuksista? Ota yhteyttä ja keskustellaan ohjauksesta, työnkuluista ja simulaattoriharjoittelusta.",
  },
  pl: {
    heading: "Twój DJI Dock. Jedna platforma.", intro: "Steruj DJI Dock z AviSafe. Planuj, realizuj i oceniaj operacje na jednej platformie – od pierwszego planu po wnioski po locie.",
    contact: "Skontaktuj się", explore: "Poznaj AviDock", platform: "Wszystko razem w AviSafe",
    workflowHeading: "Od planu do doświadczenia", workflowIntro: "Jeden spójny proces dla zespołu, drona i misji.",
    titles: ["Planuj", "Realizuj", "Oceniaj"], texts: ["Zbierz planowanie w AviSafe i zapewnij zespołowi wspólny punkt wyjścia przed misją.", "Steruj DJI Dock z tej samej platformy, na której planujesz operacje.", "Przeanalizuj realizację i wykorzystaj doświadczenia podczas kolejnej misji."],
    simulatorLabel: "Symulator AviDock", simulatorHeading: "Trenuj przed prawdziwą misją.", simulatorText: "Symulator AviDock pozwala wcześniej przeszkolić pilotów. Zapoznaj zespół z procesem pracy i przećwicz realizację przed rzeczywistą operacją.", simulatorNote: "Przygotowanie jest częścią misji.",
    contactHeading: "Porozmawiajmy o Twoich operacjach dock.", contactText: "Chcesz dowiedzieć się więcej o AviDock i możliwościach dla Twojego zespołu? Skontaktuj się, aby porozmawiać o sterowaniu, procesach pracy i szkoleniu na symulatorze.",
  },
} satisfies Record<Locale, AviDockContent>;