const {useState, useMemo} = React;
const LOGO = "images/logo-akte.png";
const SEED = {"products": [{"id": "P001", "nom": "FROMAGE BLANC 2,8%MG  - ALSACE LAIT", "categorie": "BOF", "fournisseur": "POMONA PASSION FROID", "prixHT": 0.25277, "tva": 0.055, "prixUtile": 2.5277, "mode": "poids", "allergenes": ["Lait"]}, {"id": "P002", "nom": "BEURRE DOUX TARTINABLE 40%MG  - TARTIMALIN", "categorie": "BOF", "fournisseur": "PRO A PRO BOF FRAIS SURG", "prixHT": 7.26549, "tva": 0.055, "prixUtile": 7.26549, "mode": "poids", "allergenes": ["Lait"]}, {"id": "P003", "nom": "BUCHETTE DE CHEVRE 22%MG  - MELUSINE", "categorie": "BOF", "fournisseur": "PRO A PRO BOF FRAIS SURG", "prixHT": 1.87929, "tva": 0.055, "prixUtile": 10.4405, "mode": "poids", "allergenes": ["Lait"]}, {"id": "P004", "nom": "BUCHETTE LAIT MELANGE 28%MG  - MELUSINE", "categorie": "BOF", "fournisseur": "PRO A PRO BOF FRAIS SURG", "prixHT": 1.5386, "tva": 0.055, "prixUtile": 8.54778, "mode": "poids", "allergenes": ["Lait"]}, {"id": "P005", "nom": "COPEAUX PARMESAN 28,4%MG AOP - METRO CHEF", "categorie": "BOF", "fournisseur": "PRO A PRO BOF FRAIS SURG", "prixHT": 8.48977, "tva": 0.055, "prixUtile": 16.97954, "mode": "poids", "allergenes": ["Lait"]}, {"id": "P006", "nom": "CREME CUISSON LIAISON 12%MG  - METRO CHEF", "categorie": "BOF", "fournisseur": "PRO A PRO BOF FRAIS SURG", "prixHT": 2.65958, "tva": 0.055, "prixUtile": 2.65958, "mode": "poids", "allergenes": ["Lait"]}, {"id": "P007", "nom": "CREME DE LAIT SUCREE S/PRESSION  - DEBIC", "categorie": "BOF", "fournisseur": "PRO A PRO BOF FRAIS SURG", "prixHT": 6.31925, "tva": 0.055, "prixUtile": 9.0275, "mode": "poids", "allergenes": ["Lait"]}, {"id": "P008", "nom": "DES DE GOUDA 31% MG  - TIPPAGRAL", "categorie": "BOF", "fournisseur": "PRO A PRO BOF FRAIS SURG", "prixHT": 8.2425, "tva": 0.055, "prixUtile": 8.2425, "mode": "poids", "allergenes": ["Lait"]}, {"id": "P009", "nom": "EMMENTAL RAPE 29%MG  - ERMITAGE", "categorie": "BOF", "fournisseur": "PRO A PRO BOF FRAIS SURG", "prixHT": 5.43675, "tva": 0.055, "prixUtile": 5.43675, "mode": "poids", "allergenes": ["Lait"]}, {"id": "P010", "nom": "FROMAGE BLANC 2,8%MG  - ALSACE LAIT", "categorie": "BOF", "fournisseur": "PRO A PRO BOF FRAIS SURG", "prixHT": 1.96721, "tva": 0.055, "prixUtile": 1.96721, "mode": "poids", "allergenes": ["Lait"]}, {"id": "P011", "nom": "FROMAGE BLANC 2,8%MG  - MAMIE NOVA", "categorie": "BOF", "fournisseur": "PRO A PRO BOF FRAIS SURG", "prixHT": 0.2143, "tva": 0.055, "prixUtile": 2.143, "mode": "poids", "allergenes": ["Lait"]}, {"id": "P012", "nom": "FROMAGE BLANC FRUIT 2,4%MG  - MAMIE NOVA", "categorie": "BOF", "fournisseur": "PRO A PRO BOF FRAIS SURG", "prixHT": 0.24068, "tva": 0.055, "prixUtile": 2.4068, "mode": "poids", "allergenes": ["Lait"]}, {"id": "P013", "nom": "LAIT 1/2 ECREME UHT  - LACTEL", "categorie": "BOF", "fournisseur": "PRO A PRO BOF FRAIS SURG", "prixHT": 0.89129, "tva": 0.055, "prixUtile": 0.89129, "mode": "poids", "allergenes": ["Lait"]}, {"id": "P014", "nom": "MOZZARELLA CERISE 19%MG  - AMBROSI", "categorie": "BOF", "fournisseur": "PRO A PRO BOF FRAIS SURG", "prixHT": 9.88001, "tva": 0.055, "prixUtile": 9.88001, "mode": "poids", "allergenes": ["Lait"]}, {"id": "P015", "nom": "MOZZARELLA COSSETTE CUBETTI 25%MG  - GALBANI", "categorie": "BOF", "fournisseur": "PRO A PRO BOF FRAIS SURG", "prixHT": 7.1435, "tva": 0.055, "prixUtile": 7.1435, "mode": "poids", "allergenes": ["Lait"]}, {"id": "P016", "nom": "MOZZARELLA RAPE 25%MG GROS BRINS  - GALBANI", "categorie": "BOF", "fournisseur": "PRO A PRO BOF FRAIS SURG", "prixHT": 7.28637, "tva": 0.055, "prixUtile": 7.28637, "mode": "poids", "allergenes": ["Lait"]}, {"id": "P017", "nom": "OEUF DUR ECALE 43/53G CAGE - COCOTINE", "categorie": "BOF", "fournisseur": "PRO A PRO BOF FRAIS SURG", "prixHT": 0.24727, "tva": 0.055, "prixUtile": 4.66547, "mode": "poids", "allergenes": ["Oeufs"]}, {"id": "P018", "nom": "OEUF ENTIER LIQUIDE CAGE - ATLANTIC OVO", "categorie": "BOF", "fournisseur": "PRO A PRO BOF FRAIS SURG", "prixHT": 3.71462, "tva": 0.055, "prixUtile": 3.71462, "mode": "poids", "allergenes": ["Oeufs"]}, {"id": "P019", "nom": "OEUF ENTIER LIQUIDE CAGE - COCOTINE", "categorie": "BOF", "fournisseur": "PRO A PRO BOF FRAIS SURG", "prixHT": 3.61571, "tva": 0.055, "prixUtile": 3.61571, "mode": "poids", "allergenes": ["Oeufs"]}, {"id": "P020", "nom": "OEUF ENTIER LIQUIDE OEUFS DE FRANCE - COCOTINE", "categorie": "BOF", "fournisseur": "PRO A PRO BOF FRAIS SURG", "prixHT": 3.90145, "tva": 0.055, "prixUtile": 3.90145, "mode": "poids", "allergenes": ["Oeufs"]}, {"id": "P021", "nom": "ROQUEFORT BARAGNAUDE 31%MG AOP - VERNIERES", "categorie": "BOF", "fournisseur": "PRO A PRO BOF FRAIS SURG", "prixHT": 19.5512, "tva": 0.055, "prixUtile": 19.5512, "mode": "poids", "allergenes": ["Lait"]}, {"id": "P022", "nom": "ST NECTAIRE FERMIER LAIT CRU 25%MG AOP - LA MAISON DU FROMAGE", "categorie": "BOF", "fournisseur": "PRO A PRO BOF FRAIS SURG", "prixHT": 10.3306, "tva": 0.055, "prixUtile": 10.3306, "mode": "poids", "allergenes": ["Lait"]}, {"id": "P023", "nom": "TRANCHE FROMAGE FONDU CHEDDAR 26%MG  - METRO CHEF", "categorie": "BOF", "fournisseur": "PRO A PRO BOF FRAIS SURG", "prixHT": 7.5831, "tva": 0.055, "prixUtile": 7.5831, "mode": "poids", "allergenes": ["Lait"]}, {"id": "P024", "nom": "YAOURT AROMATISE  - YOPLAIT", "categorie": "BOF", "fournisseur": "PRO A PRO BOF FRAIS SURG", "prixHT": 0.17474, "tva": 0.055, "prixUtile": 1.39792, "mode": "poids", "allergenes": ["Lait"]}, {"id": "P025", "nom": "CHOCOLAT BIBAL 34%  - CPSDT", "categorie": "BOISSONS", "fournisseur": "CAFES BIBAL", "prixHT": 10.0035, "tva": 0.055, "prixUtile": 10.0035, "mode": "poids", "allergenes": ["Lait"]}, {"id": "P026", "nom": "LAIT ENTIER CONCENTRE LATTIZ  - DLLAT", "categorie": "BOISSONS", "fournisseur": "CAFES BIBAL", "prixHT": 40.8564, "tva": 0.055, "prixUtile": 10.2141, "mode": "poids", "allergenes": ["Lait"]}, {"id": "P027", "nom": "SIROP MONIN CARAMEL  - DSIMOCAR", "categorie": "BOISSONS", "fournisseur": "CAFES BIBAL", "prixHT": 8.68725, "tva": 0.055, "prixUtile": 12.41036, "mode": "poids", "allergenes": []}, {"id": "P028", "nom": "SIROP MONIN NOISETTE  - DSIMONOI", "categorie": "BOISSONS", "fournisseur": "CAFES BIBAL", "prixHT": 8.68725, "tva": 0.055, "prixUtile": 12.41036, "mode": "poids", "allergenes": ["Fruits a coque"]}, {"id": "P029", "nom": "SIROP MONIN SPECULOS  - DSIMOSPE", "categorie": "BOISSONS", "fournisseur": "CAFES BIBAL", "prixHT": 8.68725, "tva": 0.055, "prixUtile": 12.41036, "mode": "poids", "allergenes": []}, {"id": "P030", "nom": "SIROP MONIN VANILLE  - DSIMOVAN", "categorie": "BOISSONS", "fournisseur": "CAFES BIBAL", "prixHT": 8.68725, "tva": 0.055, "prixUtile": 12.41036, "mode": "poids", "allergenes": []}, {"id": "P031", "nom": "THE KUSMI QUATRE FRUITS ROUGES AB - TKFR", "categorie": "BOISSONS", "fournisseur": "CAFES BIBAL", "prixHT": 0.41151, "tva": 0.055, "prixUtile": 0.41151, "mode": "piece", "allergenes": []}, {"id": "P032", "nom": "THE KUSMI ROOIBOS VANILLE AB - TKROOV", "categorie": "BOISSONS", "fournisseur": "CAFES BIBAL", "prixHT": 0.41151, "tva": 0.055, "prixUtile": 0.41151, "mode": "piece", "allergenes": []}, {"id": "P033", "nom": "THE KUSMI VERT MENTHE AB - TKVME", "categorie": "BOISSONS", "fournisseur": "CAFES BIBAL", "prixHT": 0.41151, "tva": 0.055, "prixUtile": 0.41151, "mode": "piece", "allergenes": []}, {"id": "P034", "nom": "BOISSON FRUIT TROPICAL  - OASIS", "categorie": "BOISSONS", "fournisseur": "PRO A PRO EPICERIE", "prixHT": 0.63327, "tva": 0.055, "prixUtile": 1.919, "mode": "poids", "allergenes": []}, {"id": "P035", "nom": "BOISSON ICE TEA PECHE  - OASIS", "categorie": "BOISSONS", "fournisseur": "PRO A PRO EPICERIE", "prixHT": 0.6055, "tva": 0.055, "prixUtile": 1.83485, "mode": "poids", "allergenes": []}, {"id": "P036", "nom": "BOISSON POMME CASSIS FRAMBOISE  - OASIS", "categorie": "BOISSONS", "fournisseur": "PRO A PRO EPICERIE", "prixHT": 0.72771, "tva": 0.055, "prixUtile": 2.20518, "mode": "poids", "allergenes": []}, {"id": "P037", "nom": "COCA COLA CHERRY SODA  - COCA COLA", "categorie": "BOISSONS", "fournisseur": "PRO A PRO EPICERIE", "prixHT": 0.87769, "tva": 0.055, "prixUtile": 2.65967, "mode": "poids", "allergenes": []}, {"id": "P038", "nom": "COCA COLA SODA  - COCA COLA", "categorie": "BOISSONS", "fournisseur": "PRO A PRO EPICERIE", "prixHT": 0.85769, "tva": 0.055, "prixUtile": 2.59906, "mode": "poids", "allergenes": []}, {"id": "P039", "nom": "COCA COLA ZERO SODA  - COCA COLA", "categorie": "BOISSONS", "fournisseur": "PRO A PRO EPICERIE", "prixHT": 0.76104, "tva": 0.055, "prixUtile": 2.30618, "mode": "poids", "allergenes": []}, {"id": "P040", "nom": "EAU DE SOURCE CRISTALINE  - CRISTALINE", "categorie": "BOISSONS", "fournisseur": "PRO A PRO EPICERIE", "prixHT": 0.16665, "tva": 0.055, "prixUtile": 0.3333, "mode": "poids", "allergenes": []}, {"id": "P041", "nom": "EAU DE SOURCE CRISTALINE CITRON  - CRISTALINE", "categorie": "BOISSONS", "fournisseur": "PRO A PRO EPICERIE", "prixHT": 0.39774, "tva": 0.055, "prixUtile": 0.79548, "mode": "poids", "allergenes": []}, {"id": "P042", "nom": "EAU DE SOURCE CRISTALINE FRAISE  - CRISTALINE", "categorie": "BOISSONS", "fournisseur": "PRO A PRO EPICERIE", "prixHT": 0.63882, "tva": 0.055, "prixUtile": 1.27764, "mode": "poids", "allergenes": []}, {"id": "P043", "nom": "EAU MINERALE SAN PELLEGRINO  - SAN PELLEGRINO", "categorie": "BOISSONS", "fournisseur": "PRO A PRO EPICERIE", "prixHT": 0.58883, "tva": 0.055, "prixUtile": 1.17766, "mode": "poids", "allergenes": []}, {"id": "P044", "nom": "JUS ACE ABC  - GRANINI", "categorie": "BOISSONS", "fournisseur": "PRO A PRO EPICERIE", "prixHT": 0.97768, "tva": 0.055, "prixUtile": 3.91072, "mode": "poids", "allergenes": []}, {"id": "P045", "nom": "JUS D'ORANGE ABC  - GRANINI", "categorie": "BOISSONS", "fournisseur": "PRO A PRO EPICERIE", "prixHT": 0.93324, "tva": 0.055, "prixUtile": 3.73296, "mode": "poids", "allergenes": []}, {"id": "P046", "nom": "ORANGINA  - ORANGINA", "categorie": "BOISSONS", "fournisseur": "PRO A PRO EPICERIE", "prixHT": 0.68438, "tva": 0.055, "prixUtile": 2.07388, "mode": "poids", "allergenes": []}, {"id": "P047", "nom": "SCHWEPPES AGRUM'  - SCHWEPPES", "categorie": "BOISSONS", "fournisseur": "PRO A PRO EPICERIE", "prixHT": 0.63882, "tva": 0.055, "prixUtile": 1.93582, "mode": "poids", "allergenes": []}, {"id": "P048", "nom": "SPRITE SODA  - SPRITE", "categorie": "BOISSONS", "fournisseur": "PRO A PRO EPICERIE", "prixHT": 0.73659, "tva": 0.055, "prixUtile": 2.23209, "mode": "poids", "allergenes": []}, {"id": "P049", "nom": "PAIN DE MIE COMPLET  - HARRY'S", "categorie": "BOULANGERIE_PATISSERIE", "fournisseur": "PRO A PRO EPICERIE", "prixHT": 2.18867, "tva": 0.055, "prixUtile": 3.64778, "mode": "poids", "allergenes": ["Gluten"]}, {"id": "P050", "nom": "CAPSULE FAP CAFE CREMA  - KCCRE216", "categorie": "CAFE", "fournisseur": "CAFES BIBAL", "prixHT": 0.3099, "tva": 0.055, "prixUtile": 0.3099, "mode": "piece", "allergenes": []}, {"id": "P051", "nom": "BOULGOUR  - VIVIEN PAILLE", "categorie": "EPICERIE", "fournisseur": "PRO A PRO EPICERIE", "prixHT": 1.64428, "tva": 0.055, "prixUtile": 1.64428, "mode": "poids", "allergenes": []}, {"id": "P052", "nom": "CHAMPIGNON DE PARIS HOTEL  - LES JARDINS D'ADRIEN", "categorie": "EPICERIE", "fournisseur": "PRO A PRO EPICERIE", "prixHT": 1.98869, "tva": 0.055, "prixUtile": 1.98869, "mode": "piece", "allergenes": []}, {"id": "P053", "nom": "CHIPS NATURE INDIVIDUEL  - FRIT RAVICH", "categorie": "EPICERIE", "fournisseur": "PRO A PRO EPICERIE", "prixHT": 0.27775, "tva": 0.055, "prixUtile": 9.25833, "mode": "poids", "allergenes": []}, {"id": "P054", "nom": "CHIPS NATURE INDIVIDUEL SEL DE GUERANDE  - BRETS", "categorie": "EPICERIE", "fournisseur": "PRO A PRO EPICERIE", "prixHT": 0.35885, "tva": 0.055, "prixUtile": 11.96167, "mode": "poids", "allergenes": []}, {"id": "P055", "nom": "COEUR DE PALMIER  - LES JARDINS D'ADRIEN", "categorie": "EPICERIE", "fournisseur": "PRO A PRO EPICERIE", "prixHT": 3.4441, "tva": 0.055, "prixUtile": 3.4441, "mode": "piece", "allergenes": []}, {"id": "P056", "nom": "COMPOTE POMME ALLEGEE  - LES VERGERS D'ADRIEN", "categorie": "EPICERIE", "fournisseur": "PRO A PRO EPICERIE", "prixHT": 5.4439, "tva": 0.055, "prixUtile": 5.4439, "mode": "piece", "allergenes": []}, {"id": "P057", "nom": "CORNICHON 60-79  -", "categorie": "EPICERIE", "fournisseur": "PRO A PRO EPICERIE", "prixHT": 1.8787, "tva": 0.055, "prixUtile": 1.8787, "mode": "piece", "allergenes": []}, {"id": "P058", "nom": "CROUTON ROND AIL  - PASQUIER", "categorie": "EPICERIE", "fournisseur": "PRO A PRO EPICERIE", "prixHT": 2.31977, "tva": 0.055, "prixUtile": 4.63954, "mode": "poids", "allergenes": ["Gluten"]}, {"id": "P059", "nom": "FARINE DE BLE T55  - BLANCHE COLOMBE", "categorie": "EPICERIE", "fournisseur": "PRO A PRO EPICERIE", "prixHT": 0.67993, "tva": 0.055, "prixUtile": 0.67993, "mode": "poids", "allergenes": ["Gluten"]}, {"id": "P060", "nom": "GINGEMBRE MOULU  - SAISSE", "categorie": "EPICERIE", "fournisseur": "PRO A PRO EPICERIE", "prixHT": 4.09848, "tva": 0.055, "prixUtile": 13.6616, "mode": "poids", "allergenes": []}, {"id": "P061", "nom": "HARICOT ROUGE  - MAINGOURD", "categorie": "EPICERIE", "fournisseur": "PRO A PRO EPICERIE", "prixHT": 1.55207, "tva": 0.055, "prixUtile": 1.55207, "mode": "piece", "allergenes": []}, {"id": "P062", "nom": "HUILE D'OLIVE EXTRA VIERGE  -", "categorie": "EPICERIE", "fournisseur": "PRO A PRO EPICERIE", "prixHT": 6.10828, "tva": 0.055, "prixUtile": 6.10828, "mode": "poids", "allergenes": []}, {"id": "P063", "nom": "HUILE DE COLZA  - ARO", "categorie": "EPICERIE", "fournisseur": "PRO A PRO EPICERIE", "prixHT": 1.82226, "tva": 0.055, "prixUtile": 1.82226, "mode": "poids", "allergenes": []}, {"id": "P064", "nom": "HUILE DE SESAME  - HUILERIE GID", "categorie": "EPICERIE", "fournisseur": "PRO A PRO EPICERIE", "prixHT": 7.02596, "tva": 0.055, "prixUtile": 14.05192, "mode": "poids", "allergenes": ["Sesame"]}, {"id": "P065", "nom": "KETCHUP DOSETTE  - COLONA", "categorie": "EPICERIE", "fournisseur": "PRO A PRO EPICERIE", "prixHT": 15.2318, "tva": 0.055, "prixUtile": 1523.18, "mode": "poids", "allergenes": []}, {"id": "P066", "nom": "LENTILLE PREPAREE  - LES JARDINS D'ADRIEN", "categorie": "EPICERIE", "fournisseur": "PRO A PRO EPICERIE", "prixHT": 3.87739, "tva": 0.055, "prixUtile": 3.87739, "mode": "piece", "allergenes": []}, {"id": "P067", "nom": "MAIS DOUX  - LES JARDINS D'ADRIEN", "categorie": "EPICERIE", "fournisseur": "PRO A PRO EPICERIE", "prixHT": 1.53318, "tva": 0.055, "prixUtile": 1.53318, "mode": "piece", "allergenes": []}, {"id": "P068", "nom": "MAYONNAISE ALLEGEE DISTRIBUTEUR  - LESIEUR", "categorie": "EPICERIE", "fournisseur": "PRO A PRO EPICERIE", "prixHT": 21.8723, "tva": 0.055, "prixUtile": 4.37446, "mode": "poids", "allergenes": ["Oeufs"]}, {"id": "P069", "nom": "MAYONNAISE ALLEGEE SEAU  - COLONA", "categorie": "EPICERIE", "fournisseur": "PRO A PRO EPICERIE", "prixHT": 10.8756, "tva": 0.055, "prixUtile": 2.17512, "mode": "poids", "allergenes": ["Oeufs"]}, {"id": "P070", "nom": "MAYONNAISE DOSETTE  - COLONA", "categorie": "EPICERIE", "fournisseur": "PRO A PRO EPICERIE", "prixHT": 20.1702, "tva": 0.055, "prixUtile": 2017.02, "mode": "poids", "allergenes": ["Oeufs"]}, {"id": "P071", "nom": "MELANGE 4 EPICES  - LA RONDE DES EPICES", "categorie": "EPICERIE", "fournisseur": "PRO A PRO EPICERIE", "prixHT": 11.6655, "tva": 0.055, "prixUtile": 11.6655, "mode": "poids", "allergenes": []}, {"id": "P072", "nom": "MIEL TOUTES FLEURS LIQUIDE  -", "categorie": "EPICERIE", "fournisseur": "PRO A PRO EPICERIE", "prixHT": 5.54389, "tva": 0.055, "prixUtile": 5.54389, "mode": "poids", "allergenes": []}, {"id": "P073", "nom": "MISE EN PLACE PESTO VERT  - KNORR", "categorie": "EPICERIE", "fournisseur": "PRO A PRO EPICERIE", "prixHT": 10.4312, "tva": 0.055, "prixUtile": 30.68, "mode": "poids", "allergenes": []}, {"id": "P074", "nom": "MOUTARDE ANCIENNE SEAU  - DIJONA", "categorie": "EPICERIE", "fournisseur": "PRO A PRO EPICERIE", "prixHT": 2.61085, "tva": 0.055, "prixUtile": 2.61085, "mode": "poids", "allergenes": ["Moutarde"]}, {"id": "P075", "nom": "OIGNON FRIT  - METRO CHEF", "categorie": "EPICERIE", "fournisseur": "PRO A PRO EPICERIE", "prixHT": 4.9995, "tva": 0.055, "prixUtile": 4.9995, "mode": "poids", "allergenes": ["Gluten"]}, {"id": "P076", "nom": "OLIVE NOIRE DENOYAUTE 30-33  - LES JARDINS D'ADRIEN", "categorie": "EPICERIE", "fournisseur": "PRO A PRO EPICERIE", "prixHT": 2.06646, "tva": 0.055, "prixUtile": 2.06646, "mode": "piece", "allergenes": []}, {"id": "P077", "nom": "OLIVE VERTE DENOYAUTE 30-33  - LES JARDINS D'ADRIEN", "categorie": "EPICERIE", "fournisseur": "PRO A PRO EPICERIE", "prixHT": 1.97758, "tva": 0.055, "prixUtile": 1.97758, "mode": "piece", "allergenes": []}, {"id": "P078", "nom": "PAIN HOT DOG  - LA BOULANGERE", "categorie": "EPICERIE", "fournisseur": "PRO A PRO EPICERIE", "prixHT": 1.3332, "tva": 0.055, "prixUtile": 21.3312, "mode": "poids", "allergenes": ["Gluten"]}, {"id": "P079", "nom": "PENNE RIGATE QS  - LUSTUCRU", "categorie": "EPICERIE", "fournisseur": "PRO A PRO EPICERIE", "prixHT": 1.31098, "tva": 0.055, "prixUtile": 1.31098, "mode": "poids", "allergenes": []}, {"id": "P080", "nom": "PENNE RIGATE QS AB - LUSTUCRU", "categorie": "EPICERIE", "fournisseur": "PRO A PRO EPICERIE", "prixHT": 2.46642, "tva": 0.055, "prixUtile": 2.46642, "mode": "poids", "allergenes": []}, {"id": "P081", "nom": "POIS CHICHE  - MAINGOURD", "categorie": "EPICERIE", "fournisseur": "PRO A PRO EPICERIE", "prixHT": 1.2221, "tva": 0.055, "prixUtile": 1.2221, "mode": "piece", "allergenes": []}, {"id": "P082", "nom": "QUINOA BLANC AB - VIVIEN PAILLE", "categorie": "EPICERIE", "fournisseur": "PRO A PRO EPICERIE", "prixHT": 5.14393, "tva": 0.055, "prixUtile": 5.14393, "mode": "poids", "allergenes": []}, {"id": "P083", "nom": "SAUCE BIGBURGER  - COLONA", "categorie": "EPICERIE", "fournisseur": "PRO A PRO EPICERIE", "prixHT": 4.06737, "tva": 0.055, "prixUtile": 4.5193, "mode": "poids", "allergenes": []}, {"id": "P084", "nom": "SAUCE CAESAR  - COLONA", "categorie": "EPICERIE", "fournisseur": "PRO A PRO EPICERIE", "prixHT": 3.8885, "tva": 0.055, "prixUtile": 4.32056, "mode": "poids", "allergenes": []}, {"id": "P085", "nom": "SAUCE PITA SPECIAL KEBAB  - COLONA", "categorie": "EPICERIE", "fournisseur": "PRO A PRO EPICERIE", "prixHT": 4.28846, "tva": 0.055, "prixUtile": 4.76496, "mode": "poids", "allergenes": []}, {"id": "P086", "nom": "SEL FIN DOSETTE  - LA CASE AUX EPICES", "categorie": "EPICERIE", "fournisseur": "PRO A PRO EPICERIE", "prixHT": 4.7773, "tva": 0.055, "prixUtile": 5971.625, "mode": "poids", "allergenes": []}, {"id": "P087", "nom": "SEMOULE DE COUSCOUS MOYENNE  - MALIKA", "categorie": "EPICERIE", "fournisseur": "PRO A PRO EPICERIE", "prixHT": 1.111, "tva": 0.055, "prixUtile": 1.111, "mode": "poids", "allergenes": ["Gluten", "Mollusques"]}, {"id": "P088", "nom": "SUCRE POUDRE BUCHETTE  - SAINT LOUIS", "categorie": "EPICERIE", "fournisseur": "PRO A PRO EPICERIE", "prixHT": 5.08838, "tva": 0.055, "prixUtile": 1272.095, "mode": "poids", "allergenes": []}, {"id": "P089", "nom": "TABASCO  - TABASCO", "categorie": "EPICERIE", "fournisseur": "PRO A PRO EPICERIE", "prixHT": 2.7775, "tva": 0.055, "prixUtile": 46.29167, "mode": "poids", "allergenes": []}, {"id": "P090", "nom": "THON LISTAO MORCEAUX NATURE  - SAINT ELME", "categorie": "EPICERIE", "fournisseur": "PRO A PRO EPICERIE", "prixHT": 3.8885, "tva": 0.055, "prixUtile": 6.48083, "mode": "poids", "allergenes": ["Poisson"]}, {"id": "P091", "nom": "TOMATE PELEE CONCASSEE  - LES JARDINS D'ADRIEN", "categorie": "EPICERIE", "fournisseur": "PRO A PRO EPICERIE", "prixHT": 1.17766, "tva": 0.055, "prixUtile": 1.17766, "mode": "piece", "allergenes": []}, {"id": "P092", "nom": "TORTI QS  - LUSTUCRU", "categorie": "EPICERIE", "fournisseur": "PRO A PRO EPICERIE", "prixHT": 1.31098, "tva": 0.055, "prixUtile": 1.31098, "mode": "poids", "allergenes": []}, {"id": "P093", "nom": "VINAIGRE DE CIDRE  - BEAUFOR/DESBOIS", "categorie": "EPICERIE", "fournisseur": "PRO A PRO EPICERIE", "prixHT": 2.47086, "tva": 0.055, "prixUtile": 2.47086, "mode": "poids", "allergenes": []}, {"id": "P094", "nom": "CAISSETTE PLISEE RONDE PAPIER BLANC  - 440035", "categorie": "HYGIENE", "fournisseur": "FIRST DIPAL", "prixHT": 17.5482, "tva": 0.2, "prixUtile": 17.5482, "mode": "piece", "allergenes": []}, {"id": "P095", "nom": "CAISSETTE PLISEE RONDE PAPIER BLANC  - 440054", "categorie": "HYGIENE", "fournisseur": "FIRST DIPAL", "prixHT": 17.5082, "tva": 0.2, "prixUtile": 17.5082, "mode": "piece", "allergenes": []}, {"id": "P096", "nom": "COUPE A DESSERT TRANSPARENTE PET 27CL  - 8240009", "categorie": "HYGIENE", "fournisseur": "FIRST DIPAL", "prixHT": 54.4046, "tva": 0.2, "prixUtile": 54.4046, "mode": "piece", "allergenes": []}, {"id": "P097", "nom": "COUVERCLE SALADIER DOME 18CM  - 9655411/C2", "categorie": "HYGIENE", "fournisseur": "FIRST DIPAL", "prixHT": 62.3238, "tva": 0.2, "prixUtile": 62.3238, "mode": "piece", "allergenes": []}, {"id": "P098", "nom": "COUVERCLE TRANSL. COUPE A DESSERT RECYCLABLE - 8084009", "categorie": "HYGIENE", "fournisseur": "FIRST DIPAL", "prixHT": 25.5574, "tva": 0.2, "prixUtile": 25.5574, "mode": "piece", "allergenes": []}, {"id": "P099", "nom": "COUVERCLE TRANSPARENT PET ANTI-BUEE DIAM 186MM POUR SALADIER 1120/1300ML  - 1454190CVOV", "categorie": "HYGIENE", "fournisseur": "FIRST DIPAL", "prixHT": 36.4664, "tva": 0.2, "prixUtile": 36.4664, "mode": "piece", "allergenes": []}, {"id": "P100", "nom": "GOBELET PET 40CL DIAM 98MM  - 8243025/C4", "categorie": "HYGIENE", "fournisseur": "FIRST DIPAL", "prixHT": 97.8902, "tva": 0.2, "prixUtile": 97.8902, "mode": "piece", "allergenes": []}, {"id": "P101", "nom": "SALADIER CRISTAL 1000ML 162X56MM  - 9825675/C2", "categorie": "HYGIENE", "fournisseur": "FIRST DIPAL", "prixHT": 77.2923, "tva": 0.2, "prixUtile": 77.2923, "mode": "piece", "allergenes": []}, {"id": "P102", "nom": "SALADIER CRISTAL 750ML 180X70MM  - 9825677/C2", "categorie": "HYGIENE", "fournisseur": "FIRST DIPAL", "prixHT": 76.1524, "tva": 0.2, "prixUtile": 76.1524, "mode": "piece", "allergenes": []}, {"id": "P103", "nom": "ALISTEYR DESINFECTANT DE CONTACT  - EYREIN", "categorie": "HYGIENE", "fournisseur": "IGUAL", "prixHT": 3.94002, "tva": 0.2, "prixUtile": 5.25336, "mode": "poids", "allergenes": []}, {"id": "P104", "nom": "BOITE A PATES CARTON 780ML BLANC 8X7X10,5CM  - GARCIA DE POU", "categorie": "HYGIENE", "fournisseur": "IGUAL", "prixHT": 116.68, "tva": 0.2, "prixUtile": 116.68, "mode": "piece", "allergenes": []}, {"id": "P105", "nom": "EPONGE ABRASIVE VERTE GM EXTRA  -", "categorie": "HYGIENE", "fournisseur": "IGUAL", "prixHT": 7.40002, "tva": 0.2, "prixUtile": 7.40002, "mode": "piece", "allergenes": []}, {"id": "P106", "nom": "EPONGE ABRASIVE VERTE GM STANDARD  - NICOLS", "categorie": "HYGIENE", "fournisseur": "IGUAL", "prixHT": 4.64002, "tva": 0.2, "prixUtile": 4.64002, "mode": "piece", "allergenes": []}, {"id": "P107", "nom": "GANT NITRILE S/POUDRE NOIR T7  -", "categorie": "HYGIENE", "fournisseur": "IGUAL", "prixHT": 3.78005, "tva": 0.2, "prixUtile": 3.78005, "mode": "piece", "allergenes": []}, {"id": "P108", "nom": "INGENIUS VITRES ET MIROIRS BLEU  - EYREIN", "categorie": "HYGIENE", "fournisseur": "IGUAL", "prixHT": 16.16, "tva": 0.2, "prixUtile": 3.232, "mode": "poids", "allergenes": []}, {"id": "P109", "nom": "NETTOYANT SOL DESINFECTANT VERT INGENIUS  -", "categorie": "HYGIENE", "fournisseur": "IGUAL", "prixHT": 22.62, "tva": 0.2, "prixUtile": 4.524, "mode": "poids", "allergenes": []}, {"id": "P110", "nom": "PLONGE CITRON VERT SYSTCO  -", "categorie": "HYGIENE", "fournisseur": "IGUAL", "prixHT": 17.65, "tva": 0.2, "prixUtile": 3.53, "mode": "poids", "allergenes": []}, {"id": "P111", "nom": "CUILLERE DESSERT BOIS 110MM  - SERVIPACK", "categorie": "HYGIENE", "fournisseur": "PRO A PRO EPICERIE", "prixHT": 1.4443, "tva": 0.2, "prixUtile": 1.4443, "mode": "piece", "allergenes": []}, {"id": "P112", "nom": "ESSUIE MAIN RLX DEVIDAGE CENTRAL 2 PLIS  - GLOBAL HYGIENE", "categorie": "HYGIENE", "fournisseur": "PRO A PRO EPICERIE", "prixHT": 1.61984, "tva": 0.2, "prixUtile": 1.61984, "mode": "piece", "allergenes": []}, {"id": "P113", "nom": "GANT LATEX POUDRE T6-7  - JET", "categorie": "HYGIENE", "fournisseur": "PRO A PRO EPICERIE", "prixHT": 3.56631, "tva": 0.2, "prixUtile": 3.56631, "mode": "piece", "allergenes": []}, {"id": "P114", "nom": "GANT NITRILE S/POUDRE NOIR TL  - JET", "categorie": "HYGIENE", "fournisseur": "PRO A PRO EPICERIE", "prixHT": 3.04414, "tva": 0.2, "prixUtile": 3.04414, "mode": "piece", "allergenes": []}, {"id": "P115", "nom": "GANT NITRILE S/POUDRE NOIR TM  - JET", "categorie": "HYGIENE", "fournisseur": "PRO A PRO EPICERIE", "prixHT": 3.04414, "tva": 0.2, "prixUtile": 3.04414, "mode": "piece", "allergenes": []}, {"id": "P116", "nom": "GOBELET CARTON BRUN 24CL  - SERVIPACK", "categorie": "HYGIENE", "fournisseur": "PRO A PRO EPICERIE", "prixHT": 1.80537, "tva": 0.2, "prixUtile": 1.80537, "mode": "piece", "allergenes": []}, {"id": "P117", "nom": "GOBELET CARTON KRAFT 18CL  - ALPHA FORM", "categorie": "HYGIENE", "fournisseur": "PRO A PRO EPICERIE", "prixHT": 1.3943, "tva": 0.2, "prixUtile": 1.3943, "mode": "piece", "allergenes": []}, {"id": "P118", "nom": "KIT COUVERTS BOIS 3PC  - SERVIPACK", "categorie": "HYGIENE", "fournisseur": "PRO A PRO EPICERIE", "prixHT": 8.26584, "tva": 0.2, "prixUtile": 8.26584, "mode": "piece", "allergenes": []}, {"id": "P119", "nom": "MOULE A CAKE ALU 1010CC  - PLUS PACK", "categorie": "HYGIENE", "fournisseur": "PRO A PRO EPICERIE", "prixHT": 17.1383, "tva": 0.2, "prixUtile": 17.1383, "mode": "piece", "allergenes": []}, {"id": "P120", "nom": "SAC CABAS KRAFT 26X29X14 BRUN  - MB PACK", "categorie": "HYGIENE", "fournisseur": "PRO A PRO EPICERIE", "prixHT": 29.8526, "tva": 0.2, "prixUtile": 29.8526, "mode": "piece", "allergenes": []}, {"id": "P121", "nom": "SAC POUBELLE 130L NOIR 45 MICROMETRE  - SCHWEITZER", "categorie": "HYGIENE", "fournisseur": "PRO A PRO EPICERIE", "prixHT": 16.7761, "tva": 0.2, "prixUtile": 16.7761, "mode": "piece", "allergenes": []}, {"id": "P122", "nom": "SERVIETTE 2 PLIS 30X30 BLC ECU FSC - CGMP", "categorie": "HYGIENE", "fournisseur": "PRO A PRO EPICERIE", "prixHT": 33.7188, "tva": 0.2, "prixUtile": 33.7188, "mode": "piece", "allergenes": []}, {"id": "P123", "nom": "AIGUILLETTE DE POULET PANE CORNFLAKES  - METRO CHEF", "categorie": "SURGELES", "fournisseur": "PRO A PRO BOF FRAIS SURG", "prixHT": 7.82488, "tva": 0.055, "prixUtile": 7.82488, "mode": "poids", "allergenes": []}, {"id": "P124", "nom": "AIL MORCEAUX  -", "categorie": "SURGELES", "fournisseur": "PRO A PRO BOF FRAIS SURG", "prixHT": 2.9673, "tva": 0.055, "prixUtile": 2.9673, "mode": "poids", "allergenes": []}, {"id": "P125", "nom": "AVOCAT DES  - METRO CHEF", "categorie": "SURGELES", "fournisseur": "PRO A PRO BOF FRAIS SURG", "prixHT": 4.9455, "tva": 0.055, "prixUtile": 4.9455, "mode": "poids", "allergenes": []}, {"id": "P126", "nom": "BEIGNET CHOCOLAT NOISETTE  - PASQUIER", "categorie": "SURGELES", "fournisseur": "PRO A PRO BOF FRAIS SURG", "prixHT": 0.28025, "tva": 0.055, "prixUtile": 3.73667, "mode": "poids", "allergenes": ["Lait", "Fruits a coque"]}, {"id": "P127", "nom": "BROWNIE NOIX DE PECAN  -", "categorie": "SURGELES", "fournisseur": "PRO A PRO BOF FRAIS SURG", "prixHT": 0.67808, "tva": 0.055, "prixUtile": 8.476, "mode": "poids", "allergenes": ["Fruits a coque"]}, {"id": "P128", "nom": "COOKIE PEPITES DE CHOCOLAT  - AMERICAN DESSERTS ST MICHEL", "categorie": "SURGELES", "fournisseur": "PRO A PRO BOF FRAIS SURG", "prixHT": 0.52752, "tva": 0.055, "prixUtile": 6.594, "mode": "poids", "allergenes": ["Lait"]}, {"id": "P129", "nom": "COULIS DE FRUITS EXOTIQUES  - FRUITS ROUGES & CO", "categorie": "SURGELES", "fournisseur": "PRO A PRO BOF FRAIS SURG", "prixHT": 3.33437, "tva": 0.055, "prixUtile": 6.66874, "mode": "poids", "allergenes": []}, {"id": "P130", "nom": "COULIS DE FRUITS ROUGES  - FRUITS ROUGES & CO", "categorie": "SURGELES", "fournisseur": "PRO A PRO BOF FRAIS SURG", "prixHT": 3.28601, "tva": 0.055, "prixUtile": 6.57202, "mode": "poids", "allergenes": []}, {"id": "P131", "nom": "CROISSANT PUR BEURRE PAC  -", "categorie": "SURGELES", "fournisseur": "PRO A PRO BOF FRAIS SURG", "prixHT": 0.29453, "tva": 0.055, "prixUtile": 4.90883, "mode": "poids", "allergenes": ["Lait"]}, {"id": "P132", "nom": "DONUT CHOCOLAT  -", "categorie": "SURGELES", "fournisseur": "PRO A PRO BOF FRAIS SURG", "prixHT": 0.39674, "tva": 0.055, "prixUtile": 7.21345, "mode": "poids", "allergenes": ["Lait"]}, {"id": "P133", "nom": "DONUT SUCRE  -", "categorie": "SURGELES", "fournisseur": "PRO A PRO BOF FRAIS SURG", "prixHT": 0.3319, "tva": 0.055, "prixUtile": 6.77347, "mode": "poids", "allergenes": []}, {"id": "P134", "nom": "ECLAIR CHOCOLAT  - PASQUIER", "categorie": "SURGELES", "fournisseur": "PRO A PRO BOF FRAIS SURG", "prixHT": 0.31651, "tva": 0.055, "prixUtile": 7.03356, "mode": "poids", "allergenes": ["Lait"]}, {"id": "P135", "nom": "ECLAIR VANILLE  - PASQUIER", "categorie": "SURGELES", "fournisseur": "PRO A PRO BOF FRAIS SURG", "prixHT": 0.31651, "tva": 0.055, "prixUtile": 7.03356, "mode": "poids", "allergenes": []}, {"id": "P136", "nom": "EGRENE DE BOEUF 15%MG  -", "categorie": "SURGELES", "fournisseur": "PRO A PRO BOF FRAIS SURG", "prixHT": 11.8692, "tva": 0.055, "prixUtile": 11.8692, "mode": "poids", "allergenes": ["Oeufs"]}, {"id": "P137", "nom": "FILET DE POULET PANE FRIT  -", "categorie": "SURGELES", "fournisseur": "PRO A PRO BOF FRAIS SURG", "prixHT": 8.78101, "tva": 0.055, "prixUtile": 8.78101, "mode": "poids", "allergenes": []}, {"id": "P138", "nom": "HARICOT VERT EXTRA FIN CEE2 -", "categorie": "SURGELES", "fournisseur": "PRO A PRO BOF FRAIS SURG", "prixHT": 1.59355, "tva": 0.055, "prixUtile": 1.59355, "mode": "poids", "allergenes": []}, {"id": "P139", "nom": "OIGNON EMINCE  - METRO CHEF", "categorie": "SURGELES", "fournisseur": "PRO A PRO BOF FRAIS SURG", "prixHT": 1.30781, "tva": 0.055, "prixUtile": 1.30781, "mode": "poids", "allergenes": []}, {"id": "P140", "nom": "PAIN CHOC VIENNOIS  -", "categorie": "SURGELES", "fournisseur": "PRO A PRO BOF FRAIS SURG", "prixHT": 0.29673, "tva": 0.055, "prixUtile": 3.9564, "mode": "poids", "allergenes": ["Gluten"]}, {"id": "P141", "nom": "PANINI PRECUIT  -", "categorie": "SURGELES", "fournisseur": "PRO A PRO BOF FRAIS SURG", "prixHT": 0.26706, "tva": 0.055, "prixUtile": 2.32226, "mode": "poids", "allergenes": []}, {"id": "P142", "nom": "POIVRON ROUGE VERT LANIERE  - METRO CHEF", "categorie": "SURGELES", "fournisseur": "PRO A PRO BOF FRAIS SURG", "prixHT": 2.27493, "tva": 0.055, "prixUtile": 2.27493, "mode": "poids", "allergenes": []}, {"id": "P143", "nom": "POMME ROSTI  -", "categorie": "SURGELES", "fournisseur": "PRO A PRO BOF FRAIS SURG", "prixHT": 2.28592, "tva": 0.055, "prixUtile": 2.28592, "mode": "poids", "allergenes": []}, {"id": "P144", "nom": "PUREE DE HARICOT VERT EXPRESS CEE2 - D'AUCY", "categorie": "SURGELES", "fournisseur": "PRO A PRO BOF FRAIS SURG", "prixHT": 2.28592, "tva": 0.055, "prixUtile": 2.28592, "mode": "poids", "allergenes": []}, {"id": "P145", "nom": "TARTE CITRON MERINGUEE A L'ANCIENNE  - METRO CHEF", "categorie": "SURGELES", "fournisseur": "PRO A PRO BOF FRAIS SURG", "prixHT": 7.68201, "tva": 0.055, "prixUtile": 7.68201, "mode": "poids", "allergenes": ["Gluten"]}, {"id": "P146", "nom": "TARTE CITRON MERINGUEE PRED X 10P  - BONCOLAC", "categorie": "SURGELES", "fournisseur": "PRO A PRO BOF FRAIS SURG", "prixHT": 6.42915, "tva": 0.055, "prixUtile": 6.42915, "mode": "poids", "allergenes": ["Gluten"]}, {"id": "P147", "nom": "TARTE CITRON PRED X 10P  -", "categorie": "SURGELES", "fournisseur": "PRO A PRO BOF FRAIS SURG", "prixHT": 3.78056, "tva": 0.055, "prixUtile": 5.04075, "mode": "poids", "allergenes": ["Gluten"]}, {"id": "P148", "nom": "TARTELETTE TATIN  - PASQUIER", "categorie": "SURGELES", "fournisseur": "PRO A PRO BOF FRAIS SURG", "prixHT": 1.06823, "tva": 0.055, "prixUtile": 8.90192, "mode": "poids", "allergenes": ["Gluten"]}, {"id": "P149", "nom": "PAIN", "categorie": "BOF", "fournisseur": "Ange", "prixHT": 0.49, "tva": 0.1, "prixUtile": 0.49, "mode": "piece", "allergenes": ["Gluten"]}, {"id": "P150", "nom": "JAMBON CUIT STANDARD DD TRANCHE - ARO", "categorie": "FRAIS", "fournisseur": "PRO A PRO", "prixHT": 0.0, "tva": 0.1, "prixUtile": 5.54, "mode": "poids", "allergenes": []}, {"id": "P151", "nom": "AIG.PLT PAN.MULTI.UE 20/90G 1K", "categorie": "SURGELE", "fournisseur": "PRO A PRO", "prixHT": 11.478, "tva": 0.055, "prixUtile": 11.478, "mode": "poids", "allergenes": ["Gluten"]}, {"id": "P152", "nom": "AIGUI.PLT PANÉ CORNFLAKES 1K - METRO CHEF", "categorie": "SURGELE", "fournisseur": "PRO A PRO", "prixHT": 10.498, "tva": 0.055, "prixUtile": 10.498, "mode": "poids", "allergenes": ["Gluten"]}, {"id": "P153", "nom": "BUN'S NAT.SÉSAME TR.LS 56G X48 - JACQUET", "categorie": "BOULANGERIE", "fournisseur": "PRO A PRO", "prixHT": 0.35465, "tva": 0.055, "prixUtile": 6.33304, "mode": "poids", "allergenes": ["Gluten", "Sesame"]}, {"id": "P154", "nom": "PAIN BUN BRIOCHÉ TRAN.77G X45", "categorie": "BOULANGERIE", "fournisseur": "PRO A PRO", "prixHT": 0.57184, "tva": 0.055, "prixUtile": 7.42649, "mode": "poids", "allergenes": ["Gluten"]}, {"id": "P155", "nom": "PET.PAIN BURGER BRILL.50G X48 - HARRY'S", "categorie": "BOULANGERIE", "fournisseur": "PRO A PRO", "prixHT": 0.33823, "tva": 0.055, "prixUtile": 6.7646, "mode": "poids", "allergenes": ["Gluten"]}, {"id": "P156", "nom": "SAUCE ANDALOUSE 900ML - COLONA", "categorie": "EPICERIE", "fournisseur": "PRO A PRO", "prixHT": 7.087, "tva": 0.055, "prixUtile": 7.87444, "mode": "poids", "allergenes": []}, {"id": "P157", "nom": "SAUCE BRAZIL 900ML - COLONA", "categorie": "EPICERIE", "fournisseur": "PRO A PRO", "prixHT": 7.528, "tva": 0.055, "prixUtile": 8.36444, "mode": "poids", "allergenes": []}, {"id": "P158", "nom": "SAUCE CURRY 900ML - COLONA", "categorie": "EPICERIE", "fournisseur": "PRO A PRO", "prixHT": 7.095, "tva": 0.055, "prixUtile": 7.88333, "mode": "poids", "allergenes": []}, {"id": "P159", "nom": "SAUCE POIVRE RAVIGORE 900ML - COLONA", "categorie": "EPICERIE", "fournisseur": "PRO A PRO", "prixHT": 6.668, "tva": 0.055, "prixUtile": 7.40889, "mode": "poids", "allergenes": []}, {"id": "P160", "nom": "SAUCE CHEEZY EASY 900ML - COLONA", "categorie": "EPICERIE", "fournisseur": "PRO A PRO", "prixHT": 7.618, "tva": 0.055, "prixUtile": 8.46444, "mode": "poids", "allergenes": []}, {"id": "P161", "nom": "SAUCE BIGBURGER 900ML - COLONA", "categorie": "EPICERIE", "fournisseur": "PRO A PRO", "prixHT": 4.07, "tva": 0.055, "prixUtile": 4.52222, "mode": "poids", "allergenes": []}, {"id": "P162", "nom": "SAUCE BOURGYBURGER 900ML - COLONA", "categorie": "EPICERIE", "fournisseur": "PRO A PRO", "prixHT": 6.539, "tva": 0.055, "prixUtile": 7.26556, "mode": "poids", "allergenes": []}, {"id": "P163", "nom": "SAUCE ALGÉRIENNE 900ML - COLONA", "categorie": "EPICERIE", "fournisseur": "PRO A PRO", "prixHT": 6.421, "tva": 0.055, "prixUtile": 7.13444, "mode": "poids", "allergenes": []}, {"id": "P164", "nom": "SCE PITTA SPÉCIAL KEBAB 900ML - COLONA", "categorie": "EPICERIE", "fournisseur": "PRO A PRO", "prixHT": 4.289, "tva": 0.055, "prixUtile": 4.76556, "mode": "poids", "allergenes": []}, {"id": "P165", "nom": "SAUCE HAMBURGER 900ML - COLONA", "categorie": "EPICERIE", "fournisseur": "PRO A PRO", "prixHT": 6.716, "tva": 0.055, "prixUtile": 7.46222, "mode": "poids", "allergenes": []}, {"id": "P166", "nom": "SAUCE SMOKEY BARBECUE 900 ML - COLONA", "categorie": "EPICERIE", "fournisseur": "PRO A PRO", "prixHT": 3.356, "tva": 0.055, "prixUtile": 3.72889, "mode": "poids", "allergenes": []}, {"id": "P167", "nom": "FRITES STEAK HOUSE 9/18 -2,5K - METRO CHEF", "categorie": "SURGELE", "fournisseur": "PRO A PRO", "prixHT": 6.343, "tva": 0.055, "prixUtile": 2.5372, "mode": "poids", "allergenes": []}, {"id": "P168", "nom": "FRITE ALLUMETTES 6/6 MM 2,5K - METRO CHEF", "categorie": "SURGELE", "fournisseur": "PRO A PRO", "prixHT": 4.258, "tva": 0.055, "prixUtile": 1.7032, "mode": "poids", "allergenes": []}, {"id": "P169", "nom": "FRITES 9/9 CE² 2,5K - MC CAIN", "categorie": "SURGELE", "fournisseur": "PRO A PRO", "prixHT": 11.063, "tva": 0.055, "prixUtile": 4.4252, "mode": "poids", "allergenes": []}, {"id": "P170", "nom": "POTATO DIPPERS 2,5K - LAMB WESTON", "categorie": "SURGELE", "fournisseur": "PRO A PRO", "prixHT": 6.731, "tva": 0.055, "prixUtile": 2.6924, "mode": "poids", "allergenes": []}, {"id": "P171", "nom": "BARQ.BATEAU KRAFT 375ML X250 - CAISSIPACK", "categorie": "EMBALLAGE", "fournisseur": "PRO A PRO", "prixHT": 0.05696, "tva": 0.2, "prixUtile": 0.05696, "mode": "piece", "allergenes": []}, {"id": "P172", "nom": "BARQ.BATEAU KRAFT 300ML X250 - CAISSIPACK", "categorie": "EMBALLAGE", "fournisseur": "PRO A PRO", "prixHT": 0.05268, "tva": 0.2, "prixUtile": 0.05268, "mode": "piece", "allergenes": []}, {"id": "P173", "nom": "BARQ.BATEAU KRAFT 200ML X250 - CAISSIPACK", "categorie": "EMBALLAGE", "fournisseur": "PRO A PRO", "prixHT": 0.04302, "tva": 0.2, "prixUtile": 0.04302, "mode": "piece", "allergenes": []}, {"id": "P174", "nom": "CANTAL JEUNE AOP 30% 30G X24 - VIE DE CHÂTE", "categorie": "BOF", "fournisseur": "PRO A PRO", "prixHT": 0.64154, "tva": 0.055, "prixUtile": 21.38467, "mode": "poids", "allergenes": ["Lait"]}, {"id": "P175", "nom": "EMMENTAL FRANÇAIS 29% 30G X24 - VIE DE CHÂTE", "categorie": "BOF", "fournisseur": "PRO A PRO", "prixHT": 0.54867, "tva": 0.055, "prixUtile": 18.289, "mode": "poids", "allergenes": ["Lait"]}, {"id": "P176", "nom": "COMTÉ AOP LTC 34% BURG.15G X32 - ENTREMONT PR", "categorie": "BOF", "fournisseur": "PRO A PRO", "prixHT": 0.27363, "tva": 0.055, "prixUtile": 18.242, "mode": "poids", "allergenes": ["Lait"]}, {"id": "P177", "nom": "BURGER GRAI.PAV.SARRA.85G X30 - HARRY'S", "categorie": "BOULANGERIE", "fournisseur": "PRO A PRO", "prixHT": 0.71197, "tva": 0.055, "prixUtile": 8.37612, "mode": "poids", "allergenes": ["Gluten"]}, {"id": "P178", "nom": "TENDER DE POULET PANE CUIT HALAL - LA CARTE D'HUBERT", "categorie": "SURGELE", "fournisseur": "COUP DE PATES", "prixHT": 9.89, "tva": 0.055, "prixUtile": 3.956, "mode": "poids", "allergenes": ["Gluten"]}, {"id": "P179", "nom": "CHEDDAR TRANCHE - LA CARTE SNACKING", "categorie": "SURGELE", "fournisseur": "COUP DE PATES", "prixHT": 14.63, "tva": 0.055, "prixUtile": 14.63, "mode": "poids", "allergenes": ["Lait"]}, {"id": "P180", "nom": "TRANCHE FROMAGE FONDU CHEDDAR 26%MG - METRO CHEF", "categorie": "BOF", "fournisseur": "PRO A PRO", "prixHT": 6.9, "tva": 0.055, "prixUtile": 6.9, "mode": "poids", "allergenes": ["Lait"]}, {"id": "P181", "nom": "STEAK HACHE DE BOEUF 15%MG", "categorie": "BOF", "fournisseur": "PRO A PRO", "prixHT": 11.54, "tva": 0.055, "prixUtile": 11.54, "mode": "poids", "allergenes": []}, {"id": "P182", "nom": "PDT FRITE 10X10", "categorie": "FRAIS", "fournisseur": "AGRIVIVA", "prixHT": 2.75, "tva": 0.055, "prixUtile": 2.75, "mode": "poids", "allergenes": []}, {"id": "P183", "nom": "COCA COLA SODA - COCA COLA", "categorie": "BOISSONS", "fournisseur": "PRO A PRO EPICERIE", "prixHT": 2.52, "tva": 0.055, "prixUtile": 2.016, "mode": "poids", "allergenes": []}, {"id": "P184", "nom": "PAIN HOT DOG BRIOCHE CUIT - COUP DE PATES", "categorie": "SURGELES", "fournisseur": "COUP DE PATES", "prixHT": 0.57, "tva": 0.055, "prixUtile": 0.57, "mode": "piece", "allergenes": []}, {"id": "P185", "nom": "SAUCISSE DE STRASBOURG - FASSIER", "categorie": "FRAIS", "fournisseur": "PRO A PRO BOF FRAIS SURG", "prixHT": 5.71, "tva": 0.055, "prixUtile": 5.71, "mode": "poids", "allergenes": []}, {"id": "P186", "nom": "SAUCISSE DE FRANCFORT", "categorie": "FRAIS", "fournisseur": "POMONA PASSION FROID CC", "prixHT": 5.78, "tva": 0.055, "prixUtile": 5.78, "mode": "poids", "allergenes": []}, {"id": "P187", "nom": "SAUCISSE DE TOULOUSE VPF - FIPSO", "categorie": "FRAIS", "fournisseur": "PRO A PRO BOF FRAIS SURG", "prixHT": 6.51, "tva": 0.055, "prixUtile": 3.255, "mode": "poids", "allergenes": []}, {"id": "P188", "nom": "SAUCISSE HOT-DOG CUIT 18CM HALAL - LA CARTE D'HUBERT", "categorie": "SURGELE", "fournisseur": "COUP DE PATES", "prixHT": 9.05, "tva": 0.055, "prixUtile": 1.81, "mode": "poids", "allergenes": []}, {"id": "P189", "nom": "DIVERS - produit à saisir manuellement", "categorie": "DIVERS", "fournisseur": "", "prixHT": 0.0, "tva": 0.055, "prixUtile": 0.0, "mode": "poids", "allergenes": []}, {"id": "P190", "nom": "RIZ BASMATI CUIT", "categorie": "SURGELES", "fournisseur": "PRO A PRO BOF FRAIS SURG", "prixHT": 2.58, "tva": 0.055, "prixUtile": 2.58, "mode": "poids", "allergenes": []}, {"id": "P191", "nom": "SAUCE AIGRE-DOUCE", "categorie": "", "fournisseur": "", "prixHT": 4.5, "tva": 0.055, "prixUtile": 4.5, "mode": "poids", "allergenes": []}, {"id": "P192", "nom": "CURRY POUDRE - DUCROS", "categorie": "SAUCES HUILES EPICES", "fournisseur": "PRO A PRO EPICERIE", "prixHT": 5.84, "tva": 0.055, "prixUtile": 13.27273, "mode": "poids", "allergenes": []}, {"id": "P193", "nom": "PUREE DE MANGUE", "categorie": "FRAIS - 4EME/5EME GAMME", "fournisseur": "POMONA TERRE AZUR", "prixHT": 10.89, "tva": 0.055, "prixUtile": 10.89, "mode": "poids", "allergenes": []}, {"id": "P194", "nom": "BEURRE AIL PERSIL ROULEAU", "categorie": "SURGELES - HERBES ASSAISONNEMENTS", "fournisseur": "PRO A PRO BOF FRAIS SURG", "prixHT": 3.56, "tva": 0.055, "prixUtile": 14.24, "mode": "poids", "allergenes": []}, {"id": "P195", "nom": "CIBOULETTE", "categorie": "SURGELES - HERBES ASSAISONNEMENTS", "fournisseur": "PRO A PRO BOF FRAIS SURG", "prixHT": 9.18, "tva": 0.055, "prixUtile": 4.59, "mode": "poids", "allergenes": []}, {"id": "P196", "nom": "JUS DE CITRON LE COMPTOIR EN CUISINE", "categorie": "FONDS/SAUCES/JUS", "fournisseur": "PRO A PRO", "prixHT": 1.51, "tva": 0.055, "prixUtile": 1.51, "mode": "poids", "allergenes": []}, {"id": "P197", "nom": "PAPRIKA FUME DUCROS", "categorie": "EPICES", "fournisseur": "PRO A PRO", "prixHT": 5.16, "tva": 0.055, "prixUtile": 22.43478, "mode": "poids", "allergenes": []}, {"id": "P198", "nom": "KETCHUP BIDON LOUIS MARTIN", "categorie": "SAUCES", "fournisseur": "PRO A PRO", "prixHT": 8.33, "tva": 0.055, "prixUtile": 1.666, "mode": "poids", "allergenes": []}, {"id": "P199", "nom": "SAUCE SPICY MAISON", "categorie": "SAUCES MAISON", "fournisseur": "FAIT MAISON", "prixHT": 2.88, "tva": 0.055, "prixUtile": 2.86567, "mode": "poids", "allergenes": []}, {"id": "P200", "nom": "SAUCE AIL MAISON", "categorie": "SAUCES MAISON", "fournisseur": "FAIT MAISON", "prixHT": 2.49, "tva": 0.055, "prixUtile": 2.37143, "mode": "poids", "allergenes": []}, {"id": "P201", "nom": "SAUCE SWEET MANGO CURRY MAISON", "categorie": "SAUCES MAISON", "fournisseur": "FAIT MAISON", "prixHT": 5.09, "tva": 0.055, "prixUtile": 5.19388, "mode": "poids", "allergenes": []}, {"id": "P202", "nom": "TOMME DES PYRENEES TRANCHE 29%MG BARQUETTE IGP - LA VIE DE CHATEAU", "categorie": "FROMAGES PORTION", "fournisseur": "PRO A PRO BOF FRAIS", "prixHT": 0.42, "tva": 0.055, "prixUtile": 14.0, "mode": "poids", "allergenes": ["Lait"]}, {"id": "P203", "nom": "LARD FUME TRANCHE", "categorie": "CHARCUTERIE", "fournisseur": "À COMPLÉTER", "prixHT": 10.5, "tva": 0.055, "prixUtile": 10.5, "mode": "poids", "allergenes": []}, {"id": "P204", "nom": "MOZZARELLA 20%MG - LOCATELLI", "categorie": "FROMAGES COUPE", "fournisseur": "PRO A PRO BOF FRAIS SURG", "prixHT": 9.01, "tva": 0.055, "prixUtile": 9.01, "mode": "poids", "allergenes": ["Lait"]}, {"id": "P205", "nom": "TOMATE", "categorie": "LEGUMES", "fournisseur": "POMONA TERRE AZUR", "prixHT": 1.9, "tva": 0.055, "prixUtile": 1.9, "mode": "poids", "allergenes": []}, {"id": "P206", "nom": "LAITUE COUPEE AB", "categorie": "FRAIS - 4EME/5EME GAMME", "fournisseur": "AGRIVIVA", "prixHT": 5.68, "tva": 0.055, "prixUtile": 5.68, "mode": "poids", "allergenes": []}], "recipes": [{"id": "R01", "nom": "Menu Smash Burger", "portions": 1, "typeVente": "Sur place", "tempsPrepMin": 0, "coutEmballage": 0.15, "tauxPertes": 0.05, "prixTTCsouhaite": 8.9, "categorie": "Burger", "famille": "Plat", "ingredients": [{"produitId": "P154", "qte": 77}, {"produitId": "P181", "qte": 80}, {"produitId": "P161", "qte": 30}, {"produitId": "P180", "qte": 24}, {"produitId": "P139", "qte": 15}, {"produitId": "P182", "qte": 130}], "regimes": []}, {"id": "R02", "nom": "Frites", "portions": 1, "typeVente": "Sur place", "tempsPrepMin": 0, "coutEmballage": 0.15, "tauxPertes": 0.05, "prixTTCsouhaite": 2.5, "categorie": "", "famille": "", "ingredients": [{"produitId": "P182", "qte": 130}], "regimes": []}, {"id": "R03", "nom": "Menu 5 Tenders", "portions": 1, "typeVente": "Sur place", "tempsPrepMin": 0, "coutEmballage": 0.45, "tauxPertes": 0.05, "prixTTCsouhaite": 10.5, "categorie": "", "famille": "", "ingredients": [{"produitId": "P178", "qte": 305}, {"produitId": "P038", "qte": 1}, {"produitId": "P182", "qte": 130}], "regimes": []}, {"id": "R04", "nom": "Menu 20 Tenders", "portions": 1, "typeVente": "Sur place", "tempsPrepMin": 0, "coutEmballage": 0.45, "tauxPertes": 0.05, "prixTTCsouhaite": 36, "categorie": "", "famille": "", "ingredients": [{"produitId": "P178", "qte": 1220}, {"produitId": "P182", "qte": 520}, {"produitId": "P183", "qte": 1}], "regimes": []}, {"id": "R05", "nom": "Menu Hot dog / Frites", "portions": 1, "typeVente": "Sur place", "tempsPrepMin": 0, "coutEmballage": 0.15, "tauxPertes": 0.05, "prixTTCsouhaite": 6, "categorie": "", "famille": "", "ingredients": [{"produitId": "P184", "qte": 1}, {"produitId": "P188", "qte": 67}, {"produitId": "P023", "qte": 6}, {"produitId": "P189", "qte": 20}, {"produitId": "P075", "qte": 10}, {"produitId": "P182", "qte": 130}], "regimes": []}, {"id": "R06", "nom": "Tasty Crousty", "portions": 1, "typeVente": "Sur place", "tempsPrepMin": 0, "coutEmballage": 0.45, "tauxPertes": 0.05, "prixTTCsouhaite": 8, "categorie": "", "famille": "", "ingredients": [{"produitId": "P178", "qte": 100}, {"produitId": "P190", "qte": 200}, {"produitId": "P075", "qte": 10}, {"produitId": "P191", "qte": 20}, {"produitId": "P201", "qte": 40}], "regimes": []}, {"id": "R07", "nom": "Mountain Burger", "portions": 1, "typeVente": "Sur place", "tempsPrepMin": 0, "coutEmballage": 0.15, "tauxPertes": 0.05, "prixTTCsouhaite": 9.9, "categorie": "", "famille": "", "ingredients": [{"produitId": "P154", "qte": 77}, {"produitId": "P181", "qte": 80}, {"produitId": "P202", "qte": 30}, {"produitId": "P203", "qte": 35}, {"produitId": "P139", "qte": 50}, {"produitId": "P200", "qte": 30}], "regimes": []}, {"id": "R08", "nom": "Italian Smash", "portions": 1, "typeVente": "Sur place", "tempsPrepMin": 0, "coutEmballage": 0.15, "tauxPertes": 0.05, "prixTTCsouhaite": 10, "categorie": "", "famille": "", "ingredients": [{"produitId": "P154", "qte": 77}, {"produitId": "P181", "qte": 80}, {"produitId": "P204", "qte": 50}, {"produitId": "P205", "qte": 40}, {"produitId": "P206", "qte": 20}, {"produitId": "P005", "qte": 15}], "regimes": []}], "params": {"tvaSurPlace": 0.1, "tvaEmporter": 0.055, "tvaAlcool": 0.2, "tvaAutre": 0.2, "tauxPertesDefaut": 0.05, "coutHoraireMO": 25, "coefficientCible": 3.5, "seuilExcellent": 0.28, "seuilAmeliorer": 0.35, "coutEmballageDefaut": 0.15}};
const JOURS = ["Lundi","Mardi","Mercredi","Jeudi","Vendredi","Samedi","Dimanche"];

/* ============ Icônes (identiques à v1) ============ */
const Icon = ({d, size=18, ...p}) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"
    strokeLinecap="round" strokeLinejoin="round" {...p}><path d={d}/></svg>
);
const IconMulti = ({paths, size=18, ...p}) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"
    strokeLinecap="round" strokeLinejoin="round" {...p}>{paths.map((d,i)=><path key={i} d={d}/>)}</svg>
);
const Icons = {
  dashboard: p => <IconMulti paths={["M3 13h8V3H3v10Z","M13 21h8V11h-8v10Z","M13 3h8v6h-8V3Z","M3 17h8v4H3v-4Z"]} {...p}/>,
  book: p => <IconMulti paths={["M4 19.5A2.5 2.5 0 0 1 6.5 17H20","M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2Z"]} {...p}/>,
  database: p => <IconMulti paths={["M12 3c4.4 0 8 1.1 8 2.5S16.4 8 12 8s-8-1.1-8-2.5S7.6 3 12 3Z","M4 5.5V12c0 1.4 3.6 2.5 8 2.5s8-1.1 8-2.5V5.5","M4 12v6.5C4 20 7.6 21 12 21s8-1 8-2.5V12"]} {...p}/>,
  box: p => <IconMulti paths={["m3.3 7 8.7 5 8.7-5","M12 22V12","M20 16.5V7.4a1.8 1.8 0 0 0-.9-1.6l-6.2-3.5a1.8 1.8 0 0 0-1.8 0L4.9 5.8A1.8 1.8 0 0 0 4 7.4v9.1a1.8 1.8 0 0 0 .9 1.6l6.2 3.5a1.8 1.8 0 0 0 1.8 0l6.2-3.5a1.8 1.8 0 0 0 .9-1.6Z"]} {...p}/>,
  cart: p => <IconMulti paths={["M3 3h2l2.6 13.2a2 2 0 0 0 2 1.6h8.8a2 2 0 0 0 2-1.6L22 7H6"]} {...p}/>,
  flame: p => <Icon d="M8.5 14.5A2.5 2.5 0 0 0 11 17a2.5 2.5 0 0 0 2.5-2.5c0-1.4-1.1-2-1.5-3.3-.6 1-1.5 1.6-1.5 3.3ZM12 3c-1 3-3 4.5-3 8a5 5 0 0 0 10 0c0-3.5-2-5-3-8 0 1.5-.5 2.5-1.5 3.5C13.5 5.5 13 4 12 3Z" {...p}/>,
  calendar: p => <IconMulti paths={["M8 2v4","M16 2v4","M3.5 8h17","M4 4h16a1 1 0 0 1 1 1v15a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1Z"]} {...p}/>,
  list: p => <IconMulti paths={["M8 6h13","M8 12h13","M8 18h13","M3 6h.01","M3 12h.01","M3 18h.01"]} {...p}/>,
  alert: p => <IconMulti paths={["m12 2 10 18H2Z","M12 9v4","M12 16.5h.01"]} {...p}/>,
  leaf: p => <IconMulti paths={["M11 20A7 7 0 0 1 4 13c0-6 8-11 15-11 0 8-2 16-8 18-1 .3-3.5.5-6 0Z","M4 20 15 9"]} {...p}/>,
  shield: p => <IconMulti paths={["M12 2 4 5v6c0 5 3.4 8.7 8 10 4.6-1.3 8-5 8-10V5l-8-3Z","m9 12 2 2 4-4"]} {...p}/>,
  gear: p => <IconMulti paths={["M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z","M19.4 12a7.4 7.4 0 0 0-.1-1.3l2-1.6-2-3.4-2.4 1a7.3 7.3 0 0 0-2.2-1.3L14.3 3H9.7l-.4 2.4a7.3 7.3 0 0 0-2.2 1.3l-2.4-1-2 3.4 2 1.6a7.4 7.4 0 0 0 0 2.6l-2 1.6 2 3.4 2.4-1a7.3 7.3 0 0 0 2.2 1.3l.4 2.4h4.6l.4-2.4a7.3 7.3 0 0 0 2.2-1.3l2.4 1 2-3.4-2-1.6c.1-.4.1-.9.1-1.3Z"]} {...p}/>,
  users: p => <IconMulti paths={["M17 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2","M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8Z","M23 21v-2a4 4 0 0 0-3-3.87","M16 3.13a4 4 0 0 1 0 7.75"]} {...p}/>,
  bar: p => <IconMulti paths={["M4 20V10","M12 20V4","M20 20v-7"]} {...p}/>,
  search: p => <IconMulti paths={["M11 19a8 8 0 1 0 0-16 8 8 0 0 0 0 16Z","m21 21-4.3-4.3"]} {...p}/>,
  bell: p => <IconMulti paths={["M18 8a6 6 0 1 0-12 0c0 7-3 9-3 9h18s-3-2-3-9","M13.7 21a2 2 0 0 1-3.4 0"]} {...p}/>,
  plus: p => <IconMulti paths={["M12 5v14","M5 12h14"]} {...p}/>,
  chevronDown: p => <Icon d="m6 9 6 6 6-6" {...p}/>,
  trendUp: p => <IconMulti paths={["M23 6l-9.5 9.5-5-5L1 18","M17 6h6v6"]} {...p}/>,
  trendDown: p => <IconMulti paths={["M23 18l-9.5-9.5-5 5L1 6","M17 18h6v-6"]} {...p}/>,
  edit: p => <IconMulti paths={["M12 20h9","M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z"]} {...p}/>,
  trash: p => <IconMulti paths={["M3 6h18","M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2","M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6","M10 11v6","M14 11v6"]} {...p}/>,
  print: p => <IconMulti paths={["M6 9V2h12v7","M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2","M6 14h12v8H6Z"]} {...p}/>,
  copy: p => <IconMulti paths={["M9 9h11v11H9Z","M5 15H4a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v1"]} {...p}/>,
  burger: p => <IconMulti paths={["M4 9c0-3 3.6-5 8-5s8 2 8 5H4Z","M3 12h18","M3.5 15h17a1 1 0 0 1 1 1.2C21 18.3 18 20 12 20s-9-1.7-9.5-3.8A1 1 0 0 1 3.5 15Z","M6 12v0","M18 12v0"]} {...p}/>,
  scale: p => <IconMulti paths={["M12 3v18","M7 7 4 13a3 3 0 0 0 6 0Z","M20 7l-3 6a3 3 0 0 0 6 0Z","M5 7h14","M9 3h6"]} {...p}/>,
  sparkles: p => <IconMulti paths={["m12 3 1.5 4.5L18 9l-4.5 1.5L12 15l-1.5-4.5L6 9l4.5-1.5Z","M19 15l.8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8Z"]} {...p}/>,
  send: p => <IconMulti paths={["m22 2-11 11","M22 2 15 22l-4-9-9-4Z"]} {...p}/>,
  refresh: p => <IconMulti paths={["M21 12a9 9 0 1 1-3-6.7","M21 3v6h-6"]} {...p}/>,
};

/* ============ Utilitaires & moteur de coût (identique v1) ============ */
const eur = (n) => (isFinite(n) ? n.toFixed(2).replace(".", ",") : "—") + " €";
const pct = (n) => (isFinite(n) ? (n*100).toFixed(1).replace(".", ",") : "—") + "%";
const uid = (prefix) => prefix + Math.random().toString(36).slice(2,8);

function computeCost(recipe, products, params, overrides){
  const o = overrides || {};
  const portions = o.portions ?? recipe.portions ?? 1;
  const typeVente = o.typeVente ?? recipe.typeVente ?? "Sur place";
  const prixTTCsouhaite = o.prixTTCsouhaite !== undefined ? o.prixTTCsouhaite : recipe.prixTTCsouhaite;
  const tauxPertes = o.tauxPertes ?? recipe.tauxPertes ?? params.tauxPertesDefaut;
  const coutEmballage = o.coutEmballage ?? recipe.coutEmballage ?? params.coutEmballageDefaut;
  const tempsPrepMin = o.tempsPrepMin ?? recipe.tempsPrepMin ?? 0;
  const scale = portions / (recipe.portions || 1);
  const lines = recipe.ingredients.map(ing => {
    const p = products.find(pp => pp.id === ing.produitId);
    const qty = ing.qte * scale;
    let cost = 0;
    if (p) cost = p.mode === "piece" ? qty * p.prixHT : qty * (p.prixUtile/1000);
    return {...ing, qty, cost, produit:p};
  });
  const totalBrut = lines.reduce((s,l)=>s+l.cost,0);
  const totalAvecPertes = tauxPertes < 1 ? totalBrut/(1-tauxPertes) : totalBrut;
  const coutMatierePortion = totalAvecPertes / portions;
  const coutMOtotal = (tempsPrepMin/60) * params.coutHoraireMO;
  const coutMOportion = coutMOtotal / portions;
  const coutRevientPortion = coutMatierePortion + coutMOportion + coutEmballage;
  const tva = typeVente === "Sur place" ? params.tvaSurPlace
    : typeVente === "A emporter" ? params.tvaEmporter
    : typeVente === "Boisson alcoolisee" ? params.tvaAlcool
    : params.tvaAutre;
  const prixHTviaCoef = coutMatierePortion * params.coefficientCible;
  const prixHTretenu = (prixTTCsouhaite !== null && prixTTCsouhaite !== undefined && prixTTCsouhaite !== "")
    ? prixTTCsouhaite / (1+tva) : prixHTviaCoef;
  const prixTTCretenu = prixHTretenu * (1+tva);
  const foodCost = prixHTretenu ? coutMatierePortion / prixHTretenu : 0;
  const margeBrute = prixHTretenu - coutMatierePortion;
  const margeBrutePct = prixHTretenu ? margeBrute / prixHTretenu : 0;
  const margeNette = prixHTretenu - coutRevientPortion;
  const margeNettePct = prixHTretenu ? margeNette / prixHTretenu : 0;
  const coefReel = coutMatierePortion ? prixHTretenu / coutMatierePortion : 0;
  const indicateur = foodCost <= params.seuilExcellent ? "excellent" : foodCost <= params.seuilAmeliorer ? "ameliorer" : "nonrentable";
  return {lines, totalBrut, totalAvecPertes, coutMatierePortion, coutMOtotal, coutMOportion,
    coutRevientPortion, tva, prixHTviaCoef, prixHTretenu, prixTTCretenu, foodCost,
    margeBrute, margeBrutePct, margeNette, margeNettePct, coefReel, indicateur, portions};
}

function StatusBadge({indicateur}){
  const map = {
    excellent:{cls:"badge-excellent", label:"Excellent"},
    ameliorer:{cls:"badge-ameliorer", label:"À améliorer"},
    nonrentable:{cls:"badge-nonrentable", label:"Non rentable"},
  };
  const m = map[indicateur] || map.ameliorer;
  return <span className={"badge-status "+m.cls}><span style={{width:6,height:6,borderRadius:"50%",background:"currentColor"}}></span>{m.label}</span>;
}
const PHOTO_GRADIENTS = { "Burger": "linear-gradient(135deg,#E6006E,#FF7A00)", "Frites": "linear-gradient(135deg,#FF7A00,#FFA64D)", "default": "linear-gradient(135deg,#8CC63F,#4F9D2E)" };
function photoGradient(categorie){ return PHOTO_GRADIENTS[categorie] || PHOTO_GRADIENTS.default; }

/* ============ Module 5 lite : recettes partageant des ingrédients ============ */
function sharedIngredientRecipes(recipe, recipes){
  const ids = new Set(recipe.ingredients.map(i=>i.produitId));
  return recipes.filter(r => r.id !== recipe.id).map(r => {
    const overlap = r.ingredients.filter(i=>ids.has(i.produitId)).length;
    return {r, overlap};
  }).filter(x=>x.overlap>0).sort((a,b)=>b.overlap-a.overlap);
}

/* ============ Navigation (inchangée) ============ */
const NAV = [
  {group:"Gestion", items:[
    {id:"dashboard", label:"Dashboard", icon:"dashboard"},
    {id:"recettes", label:"Recettes", icon:"book"},
    {id:"mercuriale", label:"Mercuriale", icon:"database"},
    {id:"stocks", label:"Stocks", icon:"box"},
    {id:"achats", label:"Achats", icon:"cart"},
  ]},
  {group:"Opérations", items:[
    {id:"production", label:"Production", icon:"flame"},
    {id:"planning", label:"Planning", icon:"calendar"},
    {id:"menus", label:"Menus", icon:"list"},
  ]},
  {group:"Qualité", items:[
    {id:"allergenes", label:"Allergènes & Nutrition", icon:"leaf"},
    {id:"haccp", label:"Fiches HACCP", icon:"shield"},
  ]},
  {group:"Pilotage", items:[
    {id:"statistiques", label:"Statistiques", icon:"bar"},
    {id:"utilisateurs", label:"Utilisateurs", icon:"users"},
    {id:"parametres", label:"Paramètres", icon:"gear"},
  ]},
];
const PAGE_META = {
  dashboard:{title:"Dashboard", sub:"Vue d'ensemble de votre activité"},
  recettes:{title:"Recettes", sub:"Fiches techniques, coûts et rentabilité"},
  mercuriale:{title:"Mercuriale", sub:"206 références fournisseurs"},
  stocks:{title:"Stocks", sub:"Inventaire et niveaux d'alerte"},
  achats:{title:"Achats", sub:"Liste consolidée générée depuis le planning actif"},
  production:{title:"Production", sub:"Fiche de production générée depuis le planning"},
  planning:{title:"Planning", sub:"Moteur intelligent de planification des repas"},
  menus:{title:"Menus", sub:"Compositions et formules"},
  allergenes:{title:"Allergènes & Nutrition", sub:"Conformité et valeurs nutritionnelles"},
  haccp:{title:"Fiches HACCP", sub:"Traçabilité et sécurité alimentaire"},
  statistiques:{title:"Statistiques", sub:"Analyse détaillée de la performance"},
  utilisateurs:{title:"Utilisateurs", sub:"Équipe et permissions"},
  parametres:{title:"Paramètres", sub:"TVA, pertes, main d'œuvre, objectifs"},
  fiche:{title:"Fiche recette", sub:""},
};

/* ============================================================
   APP
============================================================ */
function App(){
  const [view, setView] = useState("dashboard");
  const [products, setProducts] = useState(SEED.products);
  const [recipes, setRecipes] = useState(SEED.recipes);
  const [params, setParams] = useState(SEED.params);
  const [activeRecipeId, setActiveRecipeId] = useState(null);
  const [plan, setPlan] = useState({
    nbConvives: 50, nbJours: 5, nbRepasParJour: 1, coutCibleParRepas: 3.8,
    objectif: "cout", regimeFiltre: "Tous", days: [],
  });
  const [etablissements, setEtablissements] = useState([
    {id:"E1", nom:"Food Truck — Paris 15e", adresse:"12 rue de la Convention", cp:"75015", ville:"Paris", pays:"France", tva:"FR12 345678901", devise:"EUR", langue:"Français", fuseau:"Europe/Paris"},
  ]);
  const [activeSiteId, setActiveSiteId] = useState("E1");
  const [equipe, setEquipe] = useState([
    {id:"U1", nom:"Grégoire", email:"gregoire@akte-solutions.fr", role:"Administrateur", siteId:"E1", statut:"Actif"},
    {id:"U2", nom:"Camille Roy", email:"camille.roy@akte-solutions.fr", role:"Chef de cuisine", siteId:"E1", statut:"Actif"},
    {id:"U3", nom:"Yanis Belkacem", email:"yanis.b@akte-solutions.fr", role:"Second de cuisine", siteId:"E1", statut:"Invité"},
  ]);

  const goToRecipe = (id) => { setActiveRecipeId(id); setView("fiche"); };
  const meta = PAGE_META[view] || {};

  return (
    <React.Fragment>
      <aside className="sidebar">
        <div className="sidebar-brand">
          <img src={LOGO} alt="AKTE" />
          <div><div className="name">AKTE Studio</div><div className="tag">Culinary OS · V4</div></div>
        </div>
        <div className="site-switch" onClick={()=>setView("utilisateurs")} style={{cursor:"pointer"}}>
          <span style={{display:"flex",alignItems:"center"}}><span className="dot"></span>{(etablissements.find(e=>e.id===activeSiteId)||{}).nom || "Établissement"}</span>
          <Icons.chevronDown size={14} />
        </div>
        <div className="searchbox"><Icons.search size={14} /><span>Recherche rapide...</span><kbd>⌘K</kbd></div>
        <div style={{flex:1, overflowY:"auto", paddingBottom:10}}>
          {NAV.map(g => (
            <div className="nav-group" key={g.group}>
              <div className="nav-group-label">{g.group}</div>
              {g.items.map(it => {
                const IconComp = Icons[it.icon];
                return (
                  <button key={it.id} className={"nav-item"+(view===it.id || (it.id==="recettes" && view==="fiche") ? " active":"")}
                    onClick={()=>setView(it.id)}><IconComp size={17} />{it.label}</button>
                );
              })}
            </div>
          ))}
        </div>
        <div className="sidebar-footer">
          <div className="avatar">GR</div>
          <div><div className="who">Grégoire</div><div className="role">Responsable food truck</div></div>
        </div>
      </aside>

      <div className="main-col">
        <div className="topbar">
          <div><h1>{meta.title}</h1>{meta.sub && <div className="sub">{meta.sub}</div>}</div>
          <div className="topbar-actions">
            <button className="icon-btn"><Icons.bell size={16} /></button>
            <button className="btn btn-primary btn-sm"><Icons.plus size={14}/>Nouveau</button>
          </div>
        </div>
        <div className="content">
          {view === "dashboard" && <Dashboard products={products} recipes={recipes} params={params} plan={plan} onOpenRecipe={goToRecipe} onGoPlanning={()=>setView("planning")} />}
          {view === "recettes" && <Recettes recipes={recipes} setRecipes={setRecipes} products={products} params={params} onOpenRecipe={goToRecipe} />}
          {view === "mercuriale" && <Mercuriale products={products} setProducts={setProducts} />}
          {view === "parametres" && <Parametres params={params} setParams={setParams} />}
          {view === "planning" && <Planning plan={plan} setPlan={setPlan} recipes={recipes} products={products} params={params} onOpenRecipe={goToRecipe} />}
          {view === "achats" && <Achats plan={plan} recipes={recipes} products={products} onGoPlanning={()=>setView("planning")} />}
          {view === "production" && <Production plan={plan} recipes={recipes} products={products} params={params} onGoPlanning={()=>setView("planning")} onOpenRecipe={goToRecipe} />}
          {view === "utilisateurs" && <Utilisateurs plan={plan} recipes={recipes} params={params}
            etablissements={etablissements} setEtablissements={setEtablissements} activeSiteId={activeSiteId} setActiveSiteId={setActiveSiteId}
            equipe={equipe} setEquipe={setEquipe} />}
          {view === "fiche" && activeRecipeId &&
            <FicheRecette recipe={recipes.find(r=>r.id===activeRecipeId)} recipes={recipes} products={products} params={params} onBack={()=>setView("recettes")} onOpenRecipe={goToRecipe} />
          }
          {["stocks","menus","allergenes","haccp","statistiques"].includes(view) && <ModulePreview moduleId={view} />}
        </div>
        <footer className="appfooter no-print">AKTE Studio V4 · Dashboard, Recettes, Mercuriale, Paramètres (avec Espace API & Intégrations), Planning, Achats, Production et Utilisateurs sont fonctionnels sur données réelles (démo front-end, sans backend réel). Les autres modules restent en aperçu de design.</footer>
      </div>
    </React.Fragment>
  );
}

/* ============================================================
   DASHBOARD (v1 + carte Planning actif)
============================================================ */
function MiniBars({values, color}){
  const max = Math.max(...values, 1);
  return (
    <div style={{display:"flex", alignItems:"flex-end", gap:4, height:40}}>
      {values.map((v,i) => (<div key={i} style={{width:7, borderRadius:3, background:color, height:Math.max(4,(v/max)*40), opacity:0.35+0.65*(i/values.length)}}></div>))}
    </div>
  );
}
function Dashboard({products, recipes, params, plan, onOpenRecipe, onGoPlanning}){
  const computed = useMemo(() => recipes.map(r => ({r, c: computeCost(r, products, params, {})})), [recipes, products, params]);
  const n = computed.length;
  const avgFoodCost = n ? computed.reduce((s,x)=>s+x.c.foodCost,0)/n : 0;
  const avgMargeBrute = n ? computed.reduce((s,x)=>s+x.c.margeBrutePct,0)/n : 0;
  const avgCoutMatiere = n ? computed.reduce((s,x)=>s+x.c.coutMatierePortion,0)/n : 0;
  const caEstime = computed.reduce((s,x)=>s+x.c.prixTTCretenu,0) * 12;
  const excellents = computed.filter(x=>x.c.indicateur==="excellent").length;
  const ameliorer = computed.filter(x=>x.c.indicateur==="ameliorer").length;
  const nonrentable = computed.filter(x=>x.c.indicateur==="nonrentable").length;
  const topMarge = [...computed].sort((a,b)=>b.c.margeBrutePct-a.c.margeBrutePct).slice(0,5);
  const alerteFoodCost = computed.filter(x=>x.c.foodCost > params.seuilAmeliorer);

  const kpis = [
    {label:"CA estimé / semaine", value:eur(caEstime), delta:"+4,2%", up:true, icon:"trendUp", color:"var(--pink)"},
    {label:"Coût matière moyen", value:eur(avgCoutMatiere), delta:"-1,8%", up:true, icon:"scale", color:"var(--orange)"},
    {label:"Food cost moyen", value:pct(avgFoodCost), delta: avgFoodCost<=params.seuilAmeliorer ? "Sous seuil":"Au-dessus du seuil", up: avgFoodCost<=params.seuilAmeliorer, icon:"bar", color:"var(--green)"},
    {label:"Marge brute moyenne", value:pct(avgMargeBrute), delta:"+2,1%", up:true, icon:"trendUp", color:"var(--pink)"},
  ];

  const planBudgetTotal = plan.coutCibleParRepas * plan.nbConvives * plan.nbJours * plan.nbRepasParJour;
  const planReelTotal = useMemo(() => {
    let total = 0;
    plan.days.forEach(d => d.slots.forEach(rid => {
      const r = recipes.find(x=>x.id===rid); if(!r) return;
      const c = computeCost(r, products, params, {portions: plan.nbConvives});
      total += c.totalAvecPertes;
    }));
    return total;
  }, [plan, recipes, products, params]);
  const hasPlan = plan.days.some(d=>d.slots.length>0);

  return (
    <div>
      <div className="grid kpi-grid">
        {kpis.map((k,i) => (
          <div className="card kpi-card" key={i}>
            <div className="kpi-top">
              <div><div className="kpi-label">{k.label}</div><div className="kpi-value">{k.value}</div></div>
              <div className="kpi-icon" style={{background:k.color+"1A", color:k.color}}>{React.createElement(Icons[k.icon], {size:18})}</div>
            </div>
            <span className={"kpi-delta "+(k.up?"up":"down")}>{k.up ? <Icons.trendUp size={11}/> : <Icons.trendDown size={11}/>}{k.delta}</span>
          </div>
        ))}
      </div>

      <div className="grid" style={{gridTemplateColumns:"1.4fr 1fr", alignItems:"start"}}>
        <div className="panel">
          <div className="section-head" style={{marginTop:0}}><h2>Recettes les plus rentables</h2></div>
          {topMarge.map(({r,c}) => (
            <div key={r.id} onClick={()=>onOpenRecipe(r.id)} style={{display:"flex", alignItems:"center", gap:14, padding:"12px 4px", borderBottom:"1px solid var(--line)", cursor:"pointer"}}>
              <div style={{width:40, height:40, borderRadius:11, background:photoGradient(r.categorie), flexShrink:0, display:"flex", alignItems:"center", justifyContent:"center", color:"#fff"}}><Icons.burger size={18} /></div>
              <div style={{flex:1, minWidth:0}}><div style={{fontWeight:700, fontSize:13.5}}>{r.nom}</div><div style={{fontSize:11.5, color:"var(--text-faint)"}}>{r.categorie} · Food cost {pct(c.foodCost)}</div></div>
              <MiniBars values={[3,5,4,6,7,5,8]} color="var(--pink)" />
              <div style={{width:70, textAlign:"right", fontWeight:800, fontFamily:"Manrope", fontSize:14, color:"#5C8A22"}}>{pct(c.margeBrutePct)}</div>
            </div>
          ))}
        </div>

        <div>
          <div className="panel">
            <div className="section-head" style={{marginTop:0}}><h2>Planning actif</h2></div>
            {!hasPlan ? (
              <div>
                <p style={{fontSize:12.5, color:"var(--text-soft)", marginBottom:12}}>Aucun planning généré pour l'instant. Construisez un planning hebdomadaire à partir d'un budget et d'un nombre de convives.</p>
                <button className="btn btn-primary btn-sm" onClick={onGoPlanning}><Icons.calendar size={14}/>Ouvrir Planning</button>
              </div>
            ) : (
              <div>
                <div style={{display:"flex", justifyContent:"space-between", fontSize:12.5, marginBottom:6}}>
                  <span style={{fontWeight:600}}>Budget cible : {eur(planBudgetTotal)}</span>
                  <span style={{fontWeight:800}}>{eur(planReelTotal)}</span>
                </div>
                <div className="progress-track"><div className="progress-fill" style={{width:Math.min(100,(planReelTotal/(planBudgetTotal||1))*100)+"%", background: planReelTotal<=planBudgetTotal ? "var(--green)" : "var(--pink)"}}></div></div>
                <p style={{fontSize:11.5, color:"var(--text-faint)", marginTop:8}}>{plan.nbConvives} convives · {plan.nbJours} jour(s) · objectif « {plan.objectif==="cout"?"Limiter les coûts":plan.objectif==="gaspillage"?"Limiter le gaspillage":"Diversifier"} »</p>
              </div>
            )}
          </div>

          <div className="panel">
            <div className="section-head" style={{marginTop:0}}><h2>Répartition rentabilité</h2></div>
            <div style={{display:"flex", flexDirection:"column", gap:12}}>
              {[{label:"Excellent", n:excellents, color:"var(--green)"},{label:"À améliorer", n:ameliorer, color:"var(--orange)"},{label:"Non rentable", n:nonrentable, color:"var(--pink)"}].map(x => (
                <div key={x.label}>
                  <div style={{display:"flex", justifyContent:"space-between", fontSize:12.5, marginBottom:5}}><span style={{fontWeight:600}}>{x.label}</span><span style={{fontWeight:800}}>{x.n}</span></div>
                  <div style={{height:8, borderRadius:5, background:"var(--bg)", overflow:"hidden"}}><div style={{height:"100%", width:(n?x.n/n*100:0)+"%", background:x.color, borderRadius:5}}></div></div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {alerteFoodCost.length > 0 && (
        <div className="panel">
          <div className="section-head" style={{marginTop:0}}><h2>Alertes</h2></div>
          {alerteFoodCost.map(({r,c}) => (
            <div key={r.id} style={{display:"flex", alignItems:"center", gap:10, padding:"9px 0", borderBottom:"1px solid var(--line)"}}>
              <Icons.alert size={15} style={{color:"var(--orange)", flexShrink:0}} />
              <div style={{fontSize:12.5}}><strong>{r.nom}</strong> — food cost {pct(c.foodCost)}, au-dessus du seuil cible.</div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

/* ============================================================
   PARAMÈTRES (inchangé)
============================================================ */
function Parametres({params, setParams}){
  const set = (k,v) => setParams({...params, [k]: v});
  const Field = ({label, value, onChange, step="0.1"}) => (<div><label>{label}</label><input type="number" step={step} value={value} onChange={onChange} /></div>);
  const [tab, setTab] = useState("general");
  return (
    <div>
      <div className="tabs-row no-print">
        <button className={"tab-btn"+(tab==="general"?" active":"")} onClick={()=>setTab("general")}>Général</button>
        <button className={"tab-btn"+(tab==="api"?" active":"")} onClick={()=>setTab("api")}>API &amp; Intégrations</button>
      </div>

      {tab==="general" && (
      <div>
      <div className="panel"><div className="section-head" style={{marginTop:0}}><h2>TVA</h2></div>
        <div className="form-grid">
          <Field label="TVA sur place (%)" value={params.tvaSurPlace*100} onChange={e=>set("tvaSurPlace",(parseFloat(e.target.value)||0)/100)} />
          <Field label="TVA à emporter (%)" value={params.tvaEmporter*100} onChange={e=>set("tvaEmporter",(parseFloat(e.target.value)||0)/100)} />
          <Field label="TVA boissons alcoolisées (%)" value={params.tvaAlcool*100} onChange={e=>set("tvaAlcool",(parseFloat(e.target.value)||0)/100)} />
          <Field label="TVA autre (%)" value={params.tvaAutre*100} onChange={e=>set("tvaAutre",(parseFloat(e.target.value)||0)/100)} />
        </div>
      </div>
      <div className="panel"><div className="section-head" style={{marginTop:0}}><h2>Pertes &amp; main d'œuvre</h2></div>
        <div className="form-grid">
          <Field label="Taux de pertes par défaut (%)" value={params.tauxPertesDefaut*100} onChange={e=>set("tauxPertesDefaut",(parseFloat(e.target.value)||0)/100)} />
          <Field label="Coût horaire chargé (€/h)" step="0.5" value={params.coutHoraireMO} onChange={e=>set("coutHoraireMO", parseFloat(e.target.value)||0)} />
        </div>
      </div>
      <div className="panel"><div className="section-head" style={{marginTop:0}}><h2>Objectifs de rentabilité</h2></div>
        <div className="form-grid">
          <Field label="Coefficient multiplicateur cible" value={params.coefficientCible} onChange={e=>set("coefficientCible", parseFloat(e.target.value)||0)} />
          <Field label="Seuil Excellent (≤ %)" step="0.5" value={params.seuilExcellent*100} onChange={e=>set("seuilExcellent",(parseFloat(e.target.value)||0)/100)} />
          <Field label="Seuil À améliorer (≤ %)" step="0.5" value={params.seuilAmeliorer*100} onChange={e=>set("seuilAmeliorer",(parseFloat(e.target.value)||0)/100)} />
          <Field label="Coût emballage par défaut (€)" step="0.01" value={params.coutEmballageDefaut} onChange={e=>set("coutEmballageDefaut", parseFloat(e.target.value)||0)} />
        </div>
      </div>
      </div>
      )}

      {tab==="api" && <EspaceAPI />}
    </div>
  );
}

/* ============================================================
   ESPACE API — Administration > Paramètres > API & Intégrations
   (interface uniquement — aucun appel réseau réel, aucune clé secrète
   n'est jamais conservée côté navigateur ; voir akte-erp-api/ pour le
   vrai backend à connecter)
============================================================ */
const API_LOG_SEED = [
  {service:"email:resend", action:"send", resultat:"succes", date:"Aujourd'hui 09:14"},
  {service:"webhook", action:"stock.seuil_bas", resultat:"succes", date:"Aujourd'hui 08:02"},
  {service:"email:resend", action:"send", resultat:"erreur", erreur:"401 Unauthorized — clé invalide", date:"Hier 18:41"},
  {service:"ia:anthropic", action:"suggestion_menu", resultat:"succes", date:"Hier 12:03"},
];
function EspaceAPI(){
  const [tab, setTab] = useState("connexions");
  const [connections, setConnections] = useState([
    {id:"C1", nom:"Email transactionnel", fournisseur:"Resend", statut:"active", cle:"re_live_••••••••3f2a"},
    {id:"C2", nom:"Email transactionnel (secours)", fournisseur:"Brevo", statut:"inactive", cle:""},
    {id:"C3", nom:"Assistant IA AKTE", fournisseur:"Anthropic", statut:"inactive", cle:""},
  ]);
  const [webhooks, setWebhooks] = useState([
    {id:"W1", evenement:"stock.seuil_bas", url:"https://hooks.monerp.fr/akte/stock", statut:"active"},
    {id:"W2", evenement:"recette.validee", url:"https://hooks.monerp.fr/akte/recette", statut:"active"},
  ]);
  const [showKeyModal, setShowKeyModal] = useState(null);
  const [keyDraft, setKeyDraft] = useState("");
  const [showWebhookModal, setShowWebhookModal] = useState(false);
  const [webhookDraft, setWebhookDraft] = useState({evenement:"stock.seuil_bas", url:""});

  const toggleStatut = (id) => setConnections(connections.map(c=>c.id===id?{...c, statut: c.statut==="active"?"inactive":(c.cle?"active":"inactive")}:c));
  const saveKey = () => {
    setConnections(connections.map(c=>c.id===showKeyModal ? {...c, cle: keyDraft ? "••••••••"+keyDraft.slice(-4) : c.cle, statut: keyDraft?"active":c.statut} : c));
    setShowKeyModal(null); setKeyDraft("");
  };
  const saveWebhook = () => {
    if (!webhookDraft.url) return;
    setWebhooks([...webhooks, {...webhookDraft, id:uid("W"), statut:"active"}]);
    setShowWebhookModal(false); setWebhookDraft({evenement:"stock.seuil_bas", url:""});
  };
  const removeWebhook = (id) => setWebhooks(webhooks.filter(w=>w.id!==id));

  const EVENEMENTS = ["stock.seuil_bas","recette.validee","utilisateur.cree","production.terminee","budget.depasse"];

  return (
    <div>
      <div className="panel" style={{background:"rgba(230,0,110,0.04)", borderColor:"rgba(230,0,110,0.25)"}}>
        <p style={{fontSize:12.5, margin:0, color:"var(--text-soft)"}}><strong style={{color:"var(--pink)"}}>Aperçu d'administration.</strong> Cet écran configure l'apparence et le comportement attendu de l'Espace API. Les clés API ne doivent jamais être stockées ni transiter côté navigateur en production — elles doivent être saisies ici puis envoyées à <code>PUT /api/integrations/connections/:service</code> sur un vrai backend, qui les chiffre et les garde côté serveur (voir le dossier <code>akte-erp-api/</code>).</p>
      </div>

      <div className="tabs-row no-print">
        <button className={"tab-btn"+(tab==="connexions"?" active":"")} onClick={()=>setTab("connexions")}>Connexions</button>
        <button className={"tab-btn"+(tab==="logs"?" active":"")} onClick={()=>setTab("logs")}>Historique &amp; logs</button>
        <button className={"tab-btn"+(tab==="webhooks"?" active":"")} onClick={()=>setTab("webhooks")}>Webhooks</button>
        <button className={"tab-btn"+(tab==="docs"?" active":"")} onClick={()=>setTab("docs")}>Documentation</button>
      </div>

      {tab==="connexions" && (
        <div>
          <div className="grid kpi-grid">
            <div className="card kpi-card"><div className="kpi-label">Connexions actives</div><div className="kpi-value">{connections.filter(c=>c.statut==="active").length}</div></div>
            <div className="card kpi-card"><div className="kpi-label">Connexions configurées</div><div className="kpi-value">{connections.length}</div></div>
            <div className="card kpi-card"><div className="kpi-label">Appels (7 derniers jours)</div><div className="kpi-value">{API_LOG_SEED.length}</div></div>
            <div className="card kpi-card"><div className="kpi-label">Webhooks actifs</div><div className="kpi-value">{webhooks.filter(w=>w.statut==="active").length}</div></div>
          </div>
          <div className="table-wrap">
            <table>
              <thead><tr><th>Service</th><th>Fournisseur</th><th>Clé API</th><th>Statut</th><th></th></tr></thead>
              <tbody>
                {connections.map(c => (
                  <tr key={c.id}>
                    <td className="cell-strong">{c.nom}</td>
                    <td><span className="tag tag-gray">{c.fournisseur}</span></td>
                    <td className="mono" style={{fontFamily:"monospace", color:"var(--text-soft)"}}>{c.cle || "Non configurée"}</td>
                    <td><span className={"tag "+(c.statut==="active"?"tag-green":"tag-orange")}>{c.statut==="active"?"Active":"Inactive"}</span></td>
                    <td className="row-actions">
                      <button className="btn btn-ghost btn-sm" onClick={()=>{setShowKeyModal(c.id); setKeyDraft("");}}>Configurer</button>
                      <button className="icon-btn" onClick={()=>toggleStatut(c.id)} title="Activer/désactiver"><Icons.refresh size={13}/></button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {tab==="logs" && (
        <div className="table-wrap">
          <table>
            <thead><tr><th>Date</th><th>Service</th><th>Action</th><th>Résultat</th><th>Détail</th></tr></thead>
            <tbody>
              {API_LOG_SEED.map((l,i) => (
                <tr key={i}>
                  <td style={{color:"var(--text-faint)"}}>{l.date}</td>
                  <td className="cell-strong">{l.service}</td>
                  <td>{l.action}</td>
                  <td><span className={"tag "+(l.resultat==="succes"?"tag-green":"tag-pink")}>{l.resultat==="succes"?"Succès":"Erreur"}</span></td>
                  <td style={{fontSize:12, color:"var(--text-faint)"}}>{l.erreur || "—"}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {tab==="webhooks" && (
        <div>
          <div className="filter-bar">
            <span style={{fontSize:13, fontWeight:700}}>{webhooks.length} webhook(s)</span>
            <button className="btn btn-primary btn-sm" style={{marginLeft:"auto"}} onClick={()=>setShowWebhookModal(true)}><Icons.plus size={14}/>Nouveau webhook</button>
          </div>
          <div className="table-wrap">
            <table>
              <thead><tr><th>Événement</th><th>URL</th><th>Statut</th><th></th></tr></thead>
              <tbody>
                {webhooks.map(w => (
                  <tr key={w.id}>
                    <td><span className="tag tag-pink">{w.evenement}</span></td>
                    <td style={{fontFamily:"monospace", fontSize:12}}>{w.url}</td>
                    <td><span className="tag tag-green">Active</span></td>
                    <td className="row-actions"><button className="icon-btn" onClick={()=>removeWebhook(w.id)}><Icons.trash size={13}/></button></td>
                  </tr>
                ))}
                {webhooks.length===0 && <tr><td colSpan="4" style={{textAlign:"center", color:"var(--text-faint)", padding:20}}>Aucun webhook configuré.</td></tr>}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {tab==="docs" && (
        <div className="panel">
          <div className="section-head" style={{marginTop:0}}><h2>Documentation technique interne</h2></div>
          <p className="helptext" style={{marginTop:0}}>Routes exposées par l'API Gateway (voir <code>akte-erp-api/</code> pour le code source complet).</p>
          <div className="table-wrap">
            <table>
              <thead><tr><th>Route</th><th>Description</th></tr></thead>
              <tbody>
                {[
                  ["/api/auth","Inscription, connexion, vérification e-mail, mot de passe oublié"],
                  ["/api/users","Gestion des utilisateurs et des rôles"],
                  ["/api/companies","Entreprise courante"],
                  ["/api/sites","Établissements (multi-sites)"],
                  ["/api/recipes","Recettes et fiches techniques"],
                  ["/api/suppliers","Mercuriale fournisseurs"],
                  ["/api/stocks","Inventaire et seuils d'alerte"],
                  ["/api/notifications","File de notifications par utilisateur"],
                  ["/api/integrations","Connexions API, logs, clés, webhooks (cet écran)"],
                ].map(([route,desc]) => (
                  <tr key={route}><td className="cell-strong" style={{fontFamily:"monospace"}}>{route}</td><td>{desc}</td></tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {showKeyModal && (
        <div className="modal-backdrop" onClick={()=>setShowKeyModal(null)}>
          <div className="modal" style={{maxWidth:460}} onClick={e=>e.stopPropagation()}>
            <h2>Configurer la clé API</h2>
            <div className="field-full"><label>Clé API</label><input type="password" value={keyDraft} onChange={e=>setKeyDraft(e.target.value)} placeholder="sk_live_..." /></div>
            <p className="helptext">Enregistrée en clair uniquement dans cette démo front-end (état de session). En production, elle serait chiffrée et stockée côté serveur, jamais dans le navigateur.</p>
            <div className="modal-actions"><button className="btn btn-ghost" onClick={()=>setShowKeyModal(null)}>Annuler</button><button className="btn btn-primary" onClick={saveKey}>Enregistrer</button></div>
          </div>
        </div>
      )}

      {showWebhookModal && (
        <div className="modal-backdrop" onClick={()=>setShowWebhookModal(false)}>
          <div className="modal" style={{maxWidth:460}} onClick={e=>e.stopPropagation()}>
            <h2>Nouveau webhook</h2>
            <div className="form-grid">
              <div className="field-full"><label>Événement</label><select value={webhookDraft.evenement} onChange={e=>setWebhookDraft({...webhookDraft, evenement:e.target.value})}>{EVENEMENTS.map(ev=><option key={ev}>{ev}</option>)}</select></div>
              <div className="field-full"><label>URL de destination</label><input value={webhookDraft.url} onChange={e=>setWebhookDraft({...webhookDraft, url:e.target.value})} placeholder="https://..." /></div>
            </div>
            <div className="modal-actions"><button className="btn btn-ghost" onClick={()=>setShowWebhookModal(false)}>Annuler</button><button className="btn btn-primary" onClick={saveWebhook} disabled={!webhookDraft.url}>Créer</button></div>
          </div>
        </div>
      )}
    </div>
  );
}

/* ============================================================
   MERCURIALE (inchangé)
============================================================ */
function Mercuriale({products, setProducts}){
  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState(null);
  const [filterCat, setFilterCat] = useState("Toutes");
  const [search, setSearch] = useState("");
  const categories = ["Toutes", ...Array.from(new Set(products.map(p=>p.categorie).filter(Boolean))).sort()];
  const emptyForm = {nom:"", categorie:"Épicerie", fournisseur:"", prixHT:"", tva:0.055, prixUtile:"", mode:"poids", allergenes:""};
  const [form, setForm] = useState(emptyForm);
  const openNew = () => { setForm(emptyForm); setEditing(null); setShowForm(true); };
  const openEdit = (p) => { setForm({...p, allergenes:p.allergenes.join(", ")}); setEditing(p.id); setShowForm(true); };
  const save = () => {
    const payload = {...form, prixHT:parseFloat(form.prixHT)||0, prixUtile:parseFloat(form.prixUtile)||parseFloat(form.prixHT)||0, tva:parseFloat(form.tva)||0, allergenes:form.allergenes ? form.allergenes.split(",").map(s=>s.trim()).filter(Boolean) : []};
    if (editing) setProducts(products.map(p=>p.id===editing ? {...payload, id:editing} : p));
    else setProducts([...products, {...payload, id:uid("P")}]);
    setShowForm(false);
  };
  const remove = (id) => setProducts(products.filter(p=>p.id!==id));
  const filtered = products.filter(p => (filterCat==="Toutes"||p.categorie===filterCat) && (search.trim()===""|| p.nom.toLowerCase().includes(search.trim().toLowerCase()) || p.fournisseur.toLowerCase().includes(search.trim().toLowerCase())));
  return (
    <div>
      <div className="filter-bar">
        <div className="search-field"><Icons.search size={14} style={{color:"var(--text-faint)"}}/><input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Rechercher un produit ou fournisseur..." /></div>
        <select className="pill-select" value={filterCat} onChange={e=>setFilterCat(e.target.value)}>{categories.map(c=><option key={c}>{c}</option>)}</select>
        <span style={{fontSize:12, color:"var(--text-faint)", fontWeight:600}}>{filtered.length} / {products.length} référence(s)</span>
        <button className="btn btn-primary btn-sm" style={{marginLeft:"auto"}} onClick={openNew}><Icons.plus size={14}/>Nouveau produit</button>
      </div>
      <div className="table-wrap" style={{maxHeight:620, overflowY:"auto"}}>
        <table>
          <thead><tr><th>Désignation</th><th>Catégorie</th><th>Fournisseur</th><th className="num">Prix HT</th><th>Mode</th><th className="num">Prix utile /kg,L</th><th>Allergènes</th><th></th></tr></thead>
          <tbody>
            {filtered.slice(0,300).map(p => (
              <tr key={p.id}>
                <td className="cell-strong">{p.nom}</td>
                <td><span className="tag tag-gray">{p.categorie||"—"}</span></td>
                <td style={{color:"var(--text-soft)"}}>{p.fournisseur||"—"}</td>
                <td className="num">{eur(p.prixHT)}</td>
                <td><span className={"tag "+(p.mode==="piece"?"tag-orange":"tag-green")}>{p.mode==="piece"?"pièce":"poids/vol."}</span></td>
                <td className="num">{p.mode==="piece" ? "—" : eur(p.prixUtile)}</td>
                <td>{p.allergenes.slice(0,2).map(a=><span key={a} className="tag tag-pink" style={{marginRight:4}}>{a}</span>)}</td>
                <td className="row-actions"><button className="icon-btn" onClick={()=>openEdit(p)}><Icons.edit size={13}/></button><button className="icon-btn" onClick={()=>remove(p.id)}><Icons.trash size={13}/></button></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {showForm && (
        <div className="modal-backdrop" onClick={()=>setShowForm(false)}>
          <div className="modal" onClick={e=>e.stopPropagation()}>
            <h2>{editing?"Éditer le produit":"Nouveau produit"}</h2>
            <div className="form-grid">
              <div className="field-full"><label>Désignation</label><input value={form.nom} onChange={e=>setForm({...form, nom:e.target.value})} /></div>
              <div><label>Catégorie</label><input value={form.categorie} onChange={e=>setForm({...form, categorie:e.target.value})} /></div>
              <div><label>Fournisseur</label><input value={form.fournisseur} onChange={e=>setForm({...form, fournisseur:e.target.value})} /></div>
              <div><label>Prix HT (€)</label><input type="number" step="0.0001" value={form.prixHT} onChange={e=>setForm({...form, prixHT:e.target.value})} /></div>
              <div><label>Mode</label><select value={form.mode} onChange={e=>setForm({...form, mode:e.target.value})}><option value="poids">Poids / volume</option><option value="piece">Pièce</option></select></div>
              <div><label>Prix utile /kg,L</label><input type="number" step="0.0001" value={form.prixUtile} onChange={e=>setForm({...form, prixUtile:e.target.value})} disabled={form.mode==="piece"} /></div>
              <div className="field-full"><label>Allergènes</label><input value={form.allergenes} onChange={e=>setForm({...form, allergenes:e.target.value})} placeholder="Gluten, Lait" /></div>
            </div>
            <div className="modal-actions"><button className="btn btn-ghost" onClick={()=>setShowForm(false)}>Annuler</button><button className="btn btn-primary" onClick={save} disabled={!form.nom}>Enregistrer</button></div>
          </div>
        </div>
      )}
    </div>
  );
}

/* ============================================================
   RECETTES (inchangé + tag régimes au formulaire)
============================================================ */
function Recettes({recipes, setRecipes, products, params, onOpenRecipe}){
  const [showForm, setShowForm] = useState(false);
  const emptyForm = {nom:"", categorie:"Burger", famille:"Plat", portions:1, typeVente:"Sur place", tempsPrepMin:10, coutEmballage:params.coutEmballageDefaut, tauxPertes:params.tauxPertesDefaut, prixTTCsouhaite:"", ingredients:[], regimes:[]};
  const [form, setForm] = useState(emptyForm);
  const [ingSearch, setIngSearch] = useState("");
  const [ingDraft, setIngDraft] = useState({produitId:"", qte:""});
  const REGIMES = ["Végétarien","Vegan","Sans porc","Halal","Sans gluten"];
  const openNew = () => { setForm({...emptyForm, coutEmballage:params.coutEmballageDefaut, tauxPertes:params.tauxPertesDefaut}); setIngDraft({produitId:"",qte:""}); setIngSearch(""); setShowForm(true); };
  const matchingProducts = ingSearch.trim() ? products.filter(p=>p.nom.toLowerCase().includes(ingSearch.trim().toLowerCase())).slice(0,25) : products.slice(0,25);
  const addIngredient = () => { if(!ingDraft.produitId||!ingDraft.qte) return; setForm({...form, ingredients:[...form.ingredients,{produitId:ingDraft.produitId, qte:parseFloat(ingDraft.qte)}]}); setIngDraft({...ingDraft, qte:""}); };
  const removeIngredient = idx => setForm({...form, ingredients:form.ingredients.filter((_,i)=>i!==idx)});
  const toggleRegime = (reg) => setForm({...form, regimes: form.regimes.includes(reg) ? form.regimes.filter(r=>r!==reg) : [...form.regimes, reg]});
  const save = () => {
    const payload = {...form, portions:parseInt(form.portions)||1, tempsPrepMin:parseInt(form.tempsPrepMin)||0, coutEmballage:parseFloat(form.coutEmballage)||0, tauxPertes:parseFloat(form.tauxPertes)||0, prixTTCsouhaite: form.prixTTCsouhaite===""?null:parseFloat(form.prixTTCsouhaite)};
    setRecipes([...recipes, {...payload, id:uid("R")}]);
    setShowForm(false);
  };
  const remove = (id, e) => { e.stopPropagation(); setRecipes(recipes.filter(r=>r.id!==id)); };
  return (
    <div>
      <div className="filter-bar">
        <span style={{fontSize:13, fontWeight:700}}>{recipes.length} recette(s)</span>
        <button className="btn btn-primary btn-sm" style={{marginLeft:"auto"}} onClick={openNew} disabled={products.length===0}><Icons.plus size={14}/>Nouvelle recette</button>
      </div>
      <div className="recipe-grid">
        {recipes.map(r => {
          const c = computeCost(r, products, params, {});
          return (
            <div className="card recipe-card" key={r.id} onClick={()=>onOpenRecipe(r.id)}>
              <div className="recipe-photo" style={{background:photoGradient(r.categorie)}}>
                <Icons.burger size={44} />
                <div className="status-chip"><StatusBadge indicateur={c.indicateur} /></div>
              </div>
              <div className="recipe-body">
                <div className="recipe-title">{r.nom}</div>
                <div className="recipe-meta">{r.categorie} · {r.tempsPrepMin} min · {r.typeVente}{r.regimes && r.regimes.length>0 ? " · "+r.regimes.join(", ") : ""}</div>
                <div className="recipe-stats">
                  <div className="s"><div className="l">Coût / portion</div><div className="v">{eur(c.coutMatierePortion)}</div></div>
                  <div className="s"><div className="l">Prix conseillé</div><div className="v">{eur(c.prixTTCretenu)}</div></div>
                  <div className="s"><div className="l">Marge</div><div className="v" style={{color:"#5C8A22"}}>{pct(c.margeBrutePct)}</div></div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
      {showForm && (
        <div className="modal-backdrop" onClick={()=>setShowForm(false)}>
          <div className="modal" onClick={e=>e.stopPropagation()}>
            <h2>Nouvelle recette</h2>
            <div className="form-grid">
              <div className="field-full"><label>Nom</label><input value={form.nom} onChange={e=>setForm({...form, nom:e.target.value})} placeholder="Ex : Veggie Burger" /></div>
              <div><label>Catégorie</label><input value={form.categorie} onChange={e=>setForm({...form, categorie:e.target.value})} /></div>
              <div><label>Portions</label><input type="number" value={form.portions} onChange={e=>setForm({...form, portions:e.target.value})} /></div>
              <div><label>Type de vente</label><select value={form.typeVente} onChange={e=>setForm({...form, typeVente:e.target.value})}>{["Sur place","A emporter","Boisson alcoolisee","Autre"].map(t=><option key={t}>{t}</option>)}</select></div>
              <div><label>Temps de préparation (min)</label><input type="number" value={form.tempsPrepMin} onChange={e=>setForm({...form, tempsPrepMin:e.target.value})} /></div>
              <div><label>Taux de pertes (%)</label><input type="number" step="0.1" value={form.tauxPertes*100} onChange={e=>setForm({...form, tauxPertes:(parseFloat(e.target.value)||0)/100})} /></div>
              <div><label>Coût emballage (€)</label><input type="number" step="0.01" value={form.coutEmballage} onChange={e=>setForm({...form, coutEmballage:e.target.value})} /></div>
              <div><label>Prix TTC souhaité</label><input type="number" step="0.1" value={form.prixTTCsouhaite} onChange={e=>setForm({...form, prixTTCsouhaite:e.target.value})} placeholder="via coefficient" /></div>
            </div>
            <div style={{marginBottom:14}}>
              <label>Régimes compatibles</label>
              <div style={{display:"flex", gap:8, flexWrap:"wrap"}}>
                {REGIMES.map(reg => (
                  <button key={reg} type="button" className="chip-btn" style={form.regimes.includes(reg) ? {borderColor:"var(--pink)", color:"var(--pink)", background:"rgba(230,0,110,0.06)"} : {}} onClick={()=>toggleRegime(reg)}>{reg}</button>
                ))}
              </div>
            </div>
            <div style={{borderTop:"1px solid var(--line)", paddingTop:12}}>
              <label>Ingrédients</label>
              <input style={{marginBottom:8}} value={ingSearch} onChange={e=>setIngSearch(e.target.value)} placeholder="Rechercher un produit..." />
              <div style={{display:"flex", gap:8, marginBottom:10}}>
                <select style={{flex:1}} value={ingDraft.produitId} onChange={e=>setIngDraft({...ingDraft, produitId:e.target.value})}>
                  <option value="">— Sélectionner —</option>
                  {matchingProducts.map(p=><option key={p.id} value={p.id}>{p.nom}</option>)}
                </select>
                <input style={{width:100}} type="number" placeholder="Qté" value={ingDraft.qte} onChange={e=>setIngDraft({...ingDraft, qte:e.target.value})} />
                <button className="btn btn-soft btn-sm" onClick={addIngredient} type="button">Ajouter</button>
              </div>
              {form.ingredients.map((ing, idx) => {
                const p = products.find(pp=>pp.id===ing.produitId);
                return <div key={idx} className="ing-row"><span>{p?.nom}</span><span className="ing-qty">{ing.qte} <button className="icon-btn" style={{width:22,height:22, marginLeft:8}} onClick={()=>removeIngredient(idx)}>×</button></span></div>;
              })}
            </div>
            <div className="modal-actions"><button className="btn btn-ghost" onClick={()=>setShowForm(false)}>Annuler</button><button className="btn btn-primary" onClick={save} disabled={!form.nom||form.ingredients.length===0}>Enregistrer</button></div>
          </div>
        </div>
      )}
    </div>
  );
}

/* ============================================================
   FICHE RECETTE (v1 + suggestions ingrédients partagés + HACCP)
============================================================ */
function FicheRecette({recipe, recipes, products, params, onBack, onOpenRecipe}){
  const [portions, setPortions] = useState(recipe?recipe.portions:1);
  const [typeVente, setTypeVente] = useState(recipe?recipe.typeVente:"Sur place");
  const [prixTTC, setPrixTTC] = useState(recipe && recipe.prixTTCsouhaite!=null ? recipe.prixTTCsouhaite : "");
  const [tab, setTab] = useState("ingredients");
  if (!recipe) return <div><button className="btn btn-ghost btn-sm" onClick={onBack}>← Retour</button></div>;
  const overrides = {portions, typeVente, prixTTCsouhaite: prixTTC===""?null:parseFloat(prixTTC)};
  const c = computeCost(recipe, products, params, overrides);
  const allAllergenes = Array.from(new Set(c.lines.flatMap(l=>l.produit?l.produit.allergenes:[])));
  const suggestions = useMemo(()=>sharedIngredientRecipes(recipe, recipes).slice(0,4), [recipe, recipes]);
  return (
    <div>
      <button className="btn btn-ghost btn-sm" style={{marginBottom:16}} onClick={onBack}>← Retour aux recettes</button>
      <div className="fiche-hero" style={{background:photoGradient(recipe.categorie)}}>
        <div className="fiche-hero-top">
          <StatusBadge indicateur={c.indicateur} />
          <div style={{display:"flex", gap:8}}><button className="icon-btn" style={{background:"rgba(255,255,255,0.9)"}}><Icons.copy size={14}/></button><button className="icon-btn" style={{background:"rgba(255,255,255,0.9)"}}><Icons.print size={14}/></button></div>
        </div>
        <div style={{position:"absolute", right:24, bottom:20, zIndex:1}}><Icons.burger className="fiche-icon-bg" style={{color:"#fff"}} /></div>
        <div className="fiche-hero-overlay">
          <h1>{recipe.nom}</h1>
          <div className="meta">{recipe.categorie} {recipe.famille?"· "+recipe.famille:""} · {recipe.tempsPrepMin} min de préparation{recipe.regimes && recipe.regimes.length>0 ? " · "+recipe.regimes.join(", ") : ""}</div>
        </div>
      </div>
      <div className="adjust-bar">
        <div className="adjust-field"><label>Portions</label><div className="stepper"><button onClick={()=>setPortions(p=>Math.max(1,p-1))}>−</button><input type="number" value={portions} onChange={e=>setPortions(Math.max(1,parseInt(e.target.value)||1))} /><button onClick={()=>setPortions(p=>p+1)}>+</button></div></div>
        <div className="adjust-field"><label>Vente</label><select value={typeVente} onChange={e=>setTypeVente(e.target.value)}>{["Sur place","A emporter","Boisson alcoolisee","Autre"].map(t=><option key={t}>{t}</option>)}</select></div>
        <div className="adjust-field"><label>Prix TTC souhaité</label><input className="plain" type="number" step="0.1" style={{width:90}} value={prixTTC} onChange={e=>setPrixTTC(e.target.value)} placeholder="auto" /></div>
      </div>
      <div className="stat-strip">
        <div className="cell"><div className="l">Coût matière</div><div className="v">{eur(c.coutMatierePortion)}</div></div>
        <div className="cell"><div className="l">Prix conseillé TTC</div><div className="v pink">{eur(c.prixTTCretenu)}</div></div>
        <div className="cell"><div className="l">Food cost</div><div className="v orange">{pct(c.foodCost)}</div></div>
        <div className="cell"><div className="l">Marge brute</div><div className="v green">{pct(c.margeBrutePct)}</div></div>
        <div className="cell"><div className="l">Coefficient réel</div><div className="v">{c.coefReel.toFixed(2)}×</div></div>
      </div>
      <div className="grid" style={{gridTemplateColumns:"1.3fr 1fr", alignItems:"start"}}>
        <div className="panel">
          <div className="tabs-row">
            <button className={"tab-btn"+(tab==="ingredients"?" active":"")} onClick={()=>setTab("ingredients")}>Ingrédients</button>
            <button className={"tab-btn"+(tab==="etapes"?" active":"")} onClick={()=>setTab("etapes")}>Étapes</button>
            <button className={"tab-btn"+(tab==="nutrition"?" active":"")} onClick={()=>setTab("nutrition")}>Allergènes &amp; nutrition</button>
            <button className={"tab-btn"+(tab==="haccp"?" active":"")} onClick={()=>setTab("haccp")}>HACCP</button>
          </div>
          {tab==="ingredients" && (
            <div>{c.lines.map((l,idx)=>(
              <div key={idx} className="ing-row"><span style={{display:"flex",alignItems:"center"}}><span className="ing-dot"></span><span className="ing-name">{l.produit?l.produit.nom:"Produit supprimé"}</span></span><span className="ing-qty">{l.qty.toFixed(1)} {l.produit?.mode==="piece"?"pièce(s)":"g/ml"} — {eur(l.cost)}</span></div>
            ))}</div>
          )}
          {tab==="etapes" && (
            <div>
              {["Préparer et peser tous les ingrédients selon les grammages ci-contre.","Cuire / assembler selon la méthode habituelle de la recette.","Dresser et emballer avant service.","Contrôler la température et l'aspect avant remise au client."].map((s,i)=>(
                <div className="step-item" key={i}><div className="step-num">{i+1}</div><div className="step-text">{s}</div></div>
              ))}
              <p className="helptext" style={{marginTop:10}}>Étapes génériques — à personnaliser avec le mode opératoire exact de votre cuisine.</p>
            </div>
          )}
          {tab==="nutrition" && (
            <div>
              <div style={{marginBottom:16}}>
                <div style={{fontSize:12, fontWeight:700, color:"var(--text-faint)", marginBottom:8, textTransform:"uppercase", letterSpacing:"0.03em"}}>Allergènes détectés</div>
                {allAllergenes.length>0 ? allAllergenes.map(a=><span key={a} className="tag tag-pink" style={{marginRight:6, marginBottom:6}}>{a}</span>) : <span style={{fontSize:12.5, color:"var(--text-faint)"}}>Aucun allergène identifié.</span>}
              </div>
              <div style={{fontSize:12.5, color:"var(--text-faint)"}}>Valeurs nutritionnelles : à renseigner (connecteur base Ciqual / CALNUT prévu en v3).</div>
            </div>
          )}
          {tab==="haccp" && (
            <div>
              <div className="step-item"><div className="step-num" style={{background:"var(--green)"}}>1</div><div className="step-text"><strong>Réception</strong> — contrôler la température et la conformité des emballages à réception des matières premières.</div></div>
              <div className="step-item"><div className="step-num" style={{background:"var(--green)"}}>2</div><div className="step-text"><strong>Cuisson</strong> — atteindre une température à cœur ≥ 63°C pour les produits carnés.</div></div>
              <div className="step-item"><div className="step-num" style={{background:"var(--green)"}}>3</div><div className="step-text"><strong>Service</strong> — respecter le délai de consommation recommandé après préparation.</div></div>
              <p className="helptext" style={{marginTop:10}}>Points de vigilance génériques — le module Fiches HACCP (v3) permettra une traçabilité complète par lot.</p>
            </div>
          )}
        </div>
        <div>
          <div className="panel">
            <div className="section-head" style={{marginTop:0}}><h2>Détail coût &amp; rentabilité</h2></div>
            <table className="cost-table" style={{fontSize:12.5, width:"100%", borderCollapse:"collapse"}}>
              <tbody>
                <tr><td>Total matière (brut)</td><td className="num">{eur(c.totalBrut)}</td></tr>
                <tr><td>Avec pertes ({pct(recipe.tauxPertes ?? params.tauxPertesDefaut)})</td><td className="num">{eur(c.totalAvecPertes)}</td></tr>
                <tr style={{fontWeight:800, borderTop:"2px solid var(--text)"}}><td>Coût matière / portion</td><td className="num">{eur(c.coutMatierePortion)}</td></tr>
                <tr><td>Main d'œuvre / portion</td><td className="num">{eur(c.coutMOportion)}</td></tr>
                <tr><td>Emballage / portion</td><td className="num">{eur(recipe.coutEmballage ?? params.coutEmballageDefaut)}</td></tr>
                <tr style={{fontWeight:800, borderTop:"2px solid var(--text)"}}><td>Coût de revient / portion</td><td className="num">{eur(c.coutRevientPortion)}</td></tr>
                <tr><td>TVA ({typeVente})</td><td className="num">{pct(c.tva)}</td></tr>
                <tr style={{fontWeight:800, borderTop:"2px solid var(--text)"}}><td>Prix de vente HT</td><td className="num">{eur(c.prixHTretenu)}</td></tr>
                <tr><td>Marge nette / portion</td><td className="num">{eur(c.margeNette)} ({pct(c.margeNettePct)})</td></tr>
              </tbody>
            </table>
          </div>
          {suggestions.length>0 && (
            <div className="panel">
              <div className="section-head" style={{marginTop:0}}><h2>Recettes liées</h2></div>
              <p className="helptext" style={{marginTop:0}}>Partagent des ingrédients avec cette recette — utile pour mutualiser les achats.</p>
              {suggestions.map(({r,overlap}) => (
                <div key={r.id} onClick={()=>onOpenRecipe(r.id)} style={{display:"flex", alignItems:"center", justifyContent:"space-between", padding:"9px 0", borderBottom:"1px solid var(--line)", cursor:"pointer"}}>
                  <span style={{fontSize:12.5, fontWeight:600}}>{r.nom}</span>
                  <span className="overlap-badge">{overlap} ingrédient{overlap>1?"s":""} en commun</span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

/* ============================================================
   PLANNING — Modules 1, 3, 4, 8
============================================================ */
function greedyOverlapOrder(withCost){
  const sortedByCost = [...withCost].sort((a,b)=>a.c.coutMatierePortion-b.c.coutMatierePortion);
  if (sortedByCost.length===0) return [];
  const chosen = [sortedByCost[0]];
  const remaining = sortedByCost.slice(1);
  while (remaining.length){
    const chosenIds = new Set(chosen.flatMap(x=>x.r.ingredients.map(i=>i.produitId)));
    remaining.sort((a,b)=>{
      const oa = a.r.ingredients.filter(i=>chosenIds.has(i.produitId)).length;
      const ob = b.r.ingredients.filter(i=>chosenIds.has(i.produitId)).length;
      if (ob!==oa) return ob-oa;
      return a.c.coutMatierePortion-b.c.coutMatierePortion;
    });
    chosen.push(remaining.shift());
  }
  return chosen;
}
function generateAssignments(recipes, products, params, {objectif, regimeFiltre, totalSlots}){
  let pool = recipes.filter(r => regimeFiltre==="Tous" || (r.regimes||[]).includes(regimeFiltre));
  if (pool.length===0) return {slots:[], empty:true};
  const withCost = pool.map(r => ({r, c: computeCost(r, products, params, {})}));
  let ordered;
  if (objectif==="gaspillage") ordered = greedyOverlapOrder(withCost);
  else ordered = [...withCost].sort((a,b)=>a.c.coutMatierePortion-b.c.coutMatierePortion);

  const slots = [];
  if (objectif==="diversite"){
    let i=0, last=null;
    for (let s=0; s<totalSlots; s++){
      let pick = ordered[i % ordered.length];
      if (pick.r.id===last && ordered.length>1){ i++; pick = ordered[i % ordered.length]; }
      slots.push(pick.r.id); last = pick.r.id; i++;
    }
  } else {
    for (let s=0; s<totalSlots; s++) slots.push(ordered[s % ordered.length].r.id);
  }
  return {slots, empty:false};
}

const OBJECTIFS = [
  {id:"cout", label:"Limiter les coûts"},
  {id:"gaspillage", label:"Limiter le gaspillage (mutualiser les ingrédients)"},
  {id:"diversite", label:"Diversifier (éviter les répétitions)"},
  {id:"nutrition", label:"Équilibrer la nutrition (bientôt)"},
];
const REGIME_OPTIONS = ["Tous","Végétarien","Vegan","Sans porc","Halal","Sans gluten"];

function Planning({plan, setPlan, recipes, products, params, onOpenRecipe}){
  const [log, setLog] = useState([{who:"ia", text:"Bonjour ! Indiquez votre budget matière, le nombre de convives et de jours, puis cliquez sur « Générer le planning », ou décrivez votre besoin ci-dessous."}]);
  const [command, setCommand] = useState("");
  const [swapPicker, setSwapPicker] = useState(null); // {dayIdx, slotIdx}

  const set = (k,v) => setPlan({...plan, [k]: v});

  const doGenerate = (overridePlan) => {
    const p = overridePlan || plan;
    if (p.objectif==="nutrition"){
      setLog(l=>[...l, {who:"ia", text:"L'équilibrage nutritionnel nécessite des valeurs nutritionnelles par ingrédient, pas encore disponibles dans la mercuriale. Génération avec l'objectif « Limiter les coûts » à la place."}]);
    }
    const objectif = p.objectif==="nutrition" ? "cout" : p.objectif;
    const totalSlots = p.nbJours * p.nbRepasParJour;
    const {slots, empty} = generateAssignments(recipes, products, params, {objectif, regimeFiltre:p.regimeFiltre, totalSlots});
    if (empty){
      setLog(l=>[...l, {who:"ia", text:"Aucune recette ne correspond au régime « "+p.regimeFiltre+" » dans la base actuelle. Ajoutez des recettes taguées dans cet onglet Recettes, ou choisissez « Tous »."}]);
      return;
    }
    const days = [];
    for (let d=0; d<p.nbJours; d++){
      const daySlots = slots.slice(d*p.nbRepasParJour, (d+1)*p.nbRepasParJour);
      days.push({day: JOURS[d % 7], slots: daySlots});
    }
    setPlan({...p, days});
    setLog(l=>[...l, {who:"ia", text:"Planning généré pour "+p.nbConvives+" convives sur "+p.nbJours+" jour(s), objectif « "+(OBJECTIFS.find(o=>o.id===objectif)||{}).label+" »."}]);
  };

  const replaceDay = (dayName) => {
    const idx = JOURS.indexOf(dayName);
    if (idx<0 || idx>=plan.days.length){ setLog(l=>[...l, {who:"ia", text:"Je ne trouve pas « "+dayName+"» dans le planning actuel."}]); return; }
    const objectif = plan.objectif==="nutrition" ? "cout" : plan.objectif;
    const {slots, empty} = generateAssignments(recipes, products, params, {objectif, regimeFiltre:plan.regimeFiltre, totalSlots: plan.nbRepasParJour});
    if (empty) return;
    const days = plan.days.map((d,i)=> i===idx ? {...d, slots} : d);
    setPlan({...plan, days});
    setLog(l=>[...l, {who:"ia", text:"J'ai remplacé le menu de "+dayName+"."}]);
  };

  const runCommand = (text) => {
    setLog(l=>[...l, {who:"user", text}]);
    const t = text.toLowerCase();
    let matched = false;
    const convives = t.match(/(\d+)\s*(étudiants|convives|personnes|couverts)/);
    const jours = t.match(/(\d+)\s*jours?/);
    const cout = t.match(/(\d+[.,]\d+|\d+)\s*€/);
    let next = {...plan};
    if (convives){ next.nbConvives = parseInt(convives[1]); matched = true; }
    if (jours){ next.nbJours = Math.min(7, parseInt(jours[1])); matched = true; }
    if (cout){ next.coutCibleParRepas = parseFloat(cout[1].replace(",",".")); matched = true; }
    if (t.includes("économique") || t.includes("economique") || t.includes("moins cher")){ next.objectif = "cout"; matched = true; }
    if (t.includes("gaspillage")){ next.objectif = "gaspillage"; matched = true; }
    if (t.includes("diversifi") || t.includes("varier")){ next.objectif = "diversite"; matched = true; }
    if (t.includes("végétarien") || t.includes("vegetarien")){ next.regimeFiltre = "Végétarien"; matched = true; }
    if (t.includes("vegan")){ next.regimeFiltre = "Vegan"; matched = true; }
    if (t.includes("halal")){ next.regimeFiltre = "Halal"; matched = true; }
    if (t.includes("sans porc")){ next.regimeFiltre = "Sans porc"; matched = true; }
    if (t.includes("sans gluten")){ next.regimeFiltre = "Sans gluten"; matched = true; }
    const reduction = t.match(/réduis?\s+le\s+coût\s+de\s+(\d+)\s*%|reduis?\s+le\s+cout\s+de\s+(\d+)\s*%/);
    if (reduction){ const p = parseInt(reduction[1]||reduction[2]); next.coutCibleParRepas = Math.round(plan.coutCibleParRepas*(1-p/100)*100)/100; matched = true; }
    const remplaceJour = JOURS.find(j => t.includes(j.toLowerCase()));
    if (remplaceJour && (t.includes("remplace") || t.includes("change"))){
      setPlan(next);
      replaceDay(remplaceJour);
      setCommand("");
      return;
    }
    if (t.includes("froid")){
      setLog(l=>[...l, {who:"ia", text:"Le tag « plat chaud / plat froid » n'existe pas encore dans la base recettes — je ne peux pas filtrer là-dessus pour l'instant. C'est prévu pour une prochaine version."}]);
      setCommand("");
      return;
    }
    if (!matched){
      setLog(l=>[...l, {who:"ia", text:"Je n'ai pas compris tous les paramètres. Essayez par exemple : « 450 convives, 5 jours, coût cible 3,80 € » ou « génère une version plus économique »."}]);
      setCommand("");
      return;
    }
    setPlan(next);
    doGenerate(next);
    setCommand("");
  };

  const budgetTotal = plan.coutCibleParRepas * plan.nbConvives * plan.nbJours * plan.nbRepasParJour;
  const reelTotal = useMemo(() => {
    let total = 0, tempsTotal = 0; const usedRecipes = new Set();
    plan.days.forEach(d => d.slots.forEach(rid => {
      const r = recipes.find(x=>x.id===rid); if(!r) return;
      usedRecipes.add(rid);
      const c = computeCost(r, products, params, {portions: plan.nbConvives});
      total += c.totalAvecPertes;
      tempsTotal += r.tempsPrepMin;
    }));
    return {total, tempsTotal, distinctRecipes: usedRecipes.size};
  }, [plan, recipes, products, params]);

  const ecart = reelTotal.total - budgetTotal;

  return (
    <div>
      <div className="panel">
        <div className="section-head" style={{marginTop:0}}><h2>Moteur budget</h2></div>
        <div className="form-grid">
          <div><label>Convives</label><input type="number" value={plan.nbConvives} onChange={e=>set("nbConvives", Math.max(1,parseInt(e.target.value)||1))} /></div>
          <div><label>Jours</label><input type="number" min="1" max="7" value={plan.nbJours} onChange={e=>set("nbJours", Math.min(7,Math.max(1,parseInt(e.target.value)||1)))} /></div>
          <div><label>Repas / jour</label><input type="number" min="1" value={plan.nbRepasParJour} onChange={e=>set("nbRepasParJour", Math.max(1,parseInt(e.target.value)||1))} /></div>
          <div><label>Coût matière cible / repas (€)</label><input type="number" step="0.1" value={plan.coutCibleParRepas} onChange={e=>set("coutCibleParRepas", parseFloat(e.target.value)||0)} /></div>
          <div><label>Objectif</label><select value={plan.objectif} onChange={e=>set("objectif", e.target.value)}>{OBJECTIFS.map(o=><option key={o.id} value={o.id}>{o.label}</option>)}</select></div>
          <div><label>Régime</label><select value={plan.regimeFiltre} onChange={e=>set("regimeFiltre", e.target.value)}>{REGIME_OPTIONS.map(r=><option key={r}>{r}</option>)}</select></div>
        </div>
        <button className="btn btn-primary" onClick={()=>doGenerate()}><Icons.sparkles size={14}/>Générer le planning</button>

        <div className="grid kpi-grid" style={{marginTop:22, marginBottom:0}}>
          <div className="card kpi-card"><div className="kpi-label">Budget cible</div><div className="kpi-value">{eur(budgetTotal)}</div></div>
          <div className="card kpi-card"><div className="kpi-label">Coût réel estimé</div><div className="kpi-value" style={{color: ecart>0 ? "var(--pink)" : "#5C8A22"}}>{eur(reelTotal.total)}</div></div>
          <div className="card kpi-card"><div className="kpi-label">Écart</div><div className="kpi-value" style={{color: ecart>0 ? "var(--pink)" : "#5C8A22"}}>{ecart>0?"+":""}{eur(ecart)}</div></div>
          <div className="card kpi-card"><div className="kpi-label">Recettes distinctes</div><div className="kpi-value">{reelTotal.distinctRecipes}</div></div>
        </div>
      </div>

      <div className="panel">
        <div className="section-head" style={{marginTop:0}}><h2>Assistant de planification</h2></div>
        <div className="assistant-log">{log.map((m,i)=><div key={i} className={"assistant-msg"+(m.who==="user"?" user":"")}>{m.text}</div>)}</div>
        <div className="assistant-bar">
          <input value={command} onChange={e=>setCommand(e.target.value)} placeholder='Ex : "450 convives, 5 jours, coût cible 3,80 €" ou "réduis le coût de 10%"'
            onKeyDown={e=>{ if(e.key==="Enter" && command.trim()){ runCommand(command.trim()); } }} />
          <button className="icon-btn" onClick={()=>{ if(command.trim()) runCommand(command.trim()); }}><Icons.send size={14}/></button>
        </div>
        <div style={{display:"flex", gap:8, flexWrap:"wrap"}}>
          {["Génère une version plus économique","Génère une version végétarienne","Remplace uniquement le mercredi","Réduis le coût de 10%"].map(s=>(
            <button key={s} className="chip-btn" onClick={()=>runCommand(s)}>{s}</button>
          ))}
        </div>
        <p className="helptext" style={{marginTop:10, marginBottom:0}}>Assistant à commandes par règles (v2) — la connexion à un moteur IA génératif est prévue en v3.</p>
      </div>

      {plan.days.length>0 && (
        <div className="panel">
          <div className="section-head" style={{marginTop:0}}><h2>Planning de la semaine</h2></div>
          <div className="week-grid">
            {plan.days.map((d, di) => {
              const dayCost = d.slots.reduce((s,rid)=>{ const r=recipes.find(x=>x.id===rid); if(!r) return s; return s + computeCost(r, products, params, {portions:plan.nbConvives}).totalAvecPertes; },0);
              const dayTemps = d.slots.reduce((s,rid)=>{ const r=recipes.find(x=>x.id===rid); return s + (r?r.tempsPrepMin:0); },0);
              return (
                <div className="day-col" key={di}>
                  <div className="day-name">{d.day}</div>
                  {d.slots.length===0 && <div className="day-empty">Aucun repas</div>}
                  {d.slots.map((rid, si) => {
                    const r = recipes.find(x=>x.id===rid);
                    if (!r) return null;
                    const c = computeCost(r, products, params, {portions:plan.nbConvives});
                    return (
                      <div className="day-slot" key={si} onClick={()=>onOpenRecipe(r.id)} style={{cursor:"pointer"}}>
                        <button className="swap" onClick={(e)=>{ e.stopPropagation(); setSwapPicker({dayIdx:di, slotIdx:si}); }}><Icons.refresh size={11}/></button>
                        <div className="r-name">{r.nom}</div>
                        <div className="r-cost">{eur(c.totalAvecPertes)} · {r.tempsPrepMin} min</div>
                      </div>
                    );
                  })}
                  <div className="day-foot"><span>{eur(dayCost)}</span><span>{dayTemps} min</span></div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {swapPicker && (
        <div className="modal-backdrop" onClick={()=>setSwapPicker(null)}>
          <div className="modal" style={{maxWidth:420}} onClick={e=>e.stopPropagation()}>
            <h2>Changer ce repas</h2>
            <div style={{display:"flex", flexDirection:"column", gap:6, maxHeight:360, overflowY:"auto"}}>
              {recipes.filter(r => plan.regimeFiltre==="Tous" || (r.regimes||[]).includes(plan.regimeFiltre)).map(r => (
                <button key={r.id} className="btn btn-ghost btn-sm" style={{justifyContent:"space-between"}} onClick={()=>{
                  const days = plan.days.map((d,i)=> i===swapPicker.dayIdx ? {...d, slots: d.slots.map((s,j)=> j===swapPicker.slotIdx ? r.id : s)} : d);
                  setPlan({...plan, days}); setSwapPicker(null);
                }}>{r.nom} <span className="mono" style={{color:"var(--text-faint)"}}>{eur(computeCost(r,products,params,{}).coutMatierePortion)}</span></button>
              ))}
            </div>
            <div className="modal-actions"><button className="btn btn-ghost" onClick={()=>setSwapPicker(null)}>Fermer</button></div>
          </div>
        </div>
      )}
    </div>
  );
}

/* ============================================================
   ACHATS — Module 6 (liste consolidée depuis le planning)
============================================================ */
function Achats({plan, recipes, products, onGoPlanning}){
  const hasPlan = plan.days.some(d=>d.slots.length>0);
  const consolidated = useMemo(() => {
    if (!hasPlan) return [];
    const map = {}; // produitId -> {qty, recipesUsing:Set}
    plan.days.forEach(d => d.slots.forEach(rid => {
      const r = recipes.find(x=>x.id===rid); if(!r) return;
      const scale = plan.nbConvives / (r.portions||1);
      r.ingredients.forEach(ing => {
        if (!map[ing.produitId]) map[ing.produitId] = {qty:0, recipes:new Set()};
        map[ing.produitId].qty += ing.qte * scale;
        map[ing.produitId].recipes.add(r.nom);
      });
    }));
    return Object.entries(map).map(([pid, v]) => {
      const p = products.find(pp=>pp.id===pid);
      const cost = p ? (p.mode==="piece" ? v.qty*p.prixHT : v.qty*(p.prixUtile/1000)) : 0;
      return {produit:p, qty:v.qty, recipesCount:v.recipes.size, cost};
    }).filter(x=>x.produit);
  }, [plan, recipes, products, hasPlan]);

  const bySupplier = useMemo(() => {
    const g = {};
    consolidated.forEach(line => {
      const s = line.produit.fournisseur || "Fournisseur à définir";
      if (!g[s]) g[s] = {};
      const cat = line.produit.categorie || "Divers";
      if (!g[s][cat]) g[s][cat] = [];
      g[s][cat].push(line);
    });
    return g;
  }, [consolidated]);

  if (!hasPlan) {
    return (
      <div className="preview-wrap">
        <div className="preview-copy">
          <div className="roadmap-chip"><Icons.cart size={12}/>Généré depuis Planning</div>
          <h2>Aucune liste d'achats pour l'instant</h2>
          <p>La liste d'achats se construit automatiquement à partir du planning hebdomadaire : quantités recalculées selon le nombre de convives, regroupées par fournisseur puis par catégorie.</p>
          <button className="btn btn-primary" onClick={onGoPlanning}><Icons.calendar size={14}/>Construire un planning</button>
        </div>
        <div className="preview-visual" style={{background:"linear-gradient(135deg, var(--pink), var(--orange))"}}><Icons.cart size={96} style={{color:"#fff"}} /></div>
      </div>
    );
  }

  const totalCost = consolidated.reduce((s,l)=>s+l.cost,0);

  return (
    <div>
      <div className="grid kpi-grid">
        <div className="card kpi-card"><div className="kpi-label">Fournisseurs</div><div className="kpi-value">{Object.keys(bySupplier).length}</div></div>
        <div className="card kpi-card"><div className="kpi-label">Références à commander</div><div className="kpi-value">{consolidated.length}</div></div>
        <div className="card kpi-card"><div className="kpi-label">Ingrédients mutualisés</div><div className="kpi-value">{consolidated.filter(l=>l.recipesCount>1).length}</div></div>
        <div className="card kpi-card"><div className="kpi-label">Coût matière total</div><div className="kpi-value">{eur(totalCost)}</div></div>
      </div>
      {Object.entries(bySupplier).map(([supplier, cats]) => (
        <div className="panel supplier-block" key={supplier}>
          <div className="supplier-head"><Icons.cart size={16} style={{color:"var(--pink)"}}/><span className="n">{supplier}</span></div>
          {Object.entries(cats).map(([cat, lines]) => (
            <div key={cat}>
              <div className="cat-label">{cat}</div>
              <table>
                <thead><tr><th>Produit</th><th className="num">Quantité</th><th className="num">Coût estimé</th><th>Mutualisation</th></tr></thead>
                <tbody>
                  {lines.map(l => (
                    <tr key={l.produit.id}>
                      <td className="cell-strong">{l.produit.nom}</td>
                      <td className="num">{l.produit.mode==="piece" ? l.qty.toFixed(0)+" pièce(s)" : l.qty.toFixed(0)+" g/ml"}</td>
                      <td className="num">{eur(l.cost)}</td>
                      <td>{l.recipesCount>1 ? <span className="overlap-badge">{l.recipesCount} recettes</span> : <span style={{color:"var(--text-faint)", fontSize:11.5}}>—</span>}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ))}
        </div>
      ))}
    </div>
  );
}

/* ============================================================
   PRODUCTION — Fiche de production (générée depuis le planning)
============================================================ */
const CHECKLIST_DEFAUT = ["Préparer les légumes","Préparer les sauces","Préparer les garnitures","Cuisson","Dressage"];
const MOTIFS_PERTE = ["Surproduction","Produit détérioré","Erreur de fabrication","Invendus","Autre"];
function difficulteEstimee(tempsPrepMin){
  if (tempsPrepMin <= 15) return "Facile";
  if (tempsPrepMin <= 30) return "Moyen";
  return "Difficile";
}
function consolidateIngredients(dayRecipes, portionOverrides, products){
  const map = {};
  dayRecipes.forEach(r => {
    const portions = portionOverrides[r.id] ?? r.portions;
    const scale = portions / (r.portions || 1);
    r.ingredients.forEach(ing => {
      const p = products.find(pp=>pp.id===ing.produitId);
      if (!p) return;
      if (!map[p.id]) map[p.id] = {produit:p, qty:0, recettes:new Set()};
      map[p.id].qty += ing.qte * scale;
      map[p.id].recettes.add(r.nom);
    });
  });
  return Object.values(map).sort((a,b)=> (b.recettes.size - a.recettes.size) || (b.qty-a.qty));
}

function Production({plan, recipes, products, params, onGoPlanning, onOpenRecipe}){
  const joursDisponibles = plan.days.filter(d=>d.slots.length>0).map(d=>d.day);
  const [jourChoisi, setJourChoisi] = useState(joursDisponibles[0] || null);
  const [service, setService] = useState("Déjeuner");
  const [responsableFiche, setResponsableFiche] = useState("Grégoire");
  const [version, setVersion] = useState(1);
  const [generatedAt, setGeneratedAt] = useState(new Date());
  const [portionOverrides, setPortionOverrides] = useState({});
  const [checklist, setChecklist] = useState({});
  const [respPerRecette, setRespPerRecette] = useState({});
  const [pertes, setPertes] = useState({});
  const [tab, setTab] = useState("recettes");

  if (!plan.days.some(d=>d.slots.length>0)) {
    return (
      <div className="preview-wrap">
        <div className="preview-copy">
          <div className="roadmap-chip"><Icons.flame size={12}/>Généré depuis Planning</div>
          <h2>Aucune fiche de production pour l'instant</h2>
          <p>La fiche de production se construit automatiquement à partir d'un jour du planning : recettes, quantités, ingrédients fusionnés et checklist sont générés en un clic.</p>
          <button className="btn btn-primary" onClick={onGoPlanning}><Icons.calendar size={14}/>Construire un planning</button>
        </div>
        <div className="preview-visual" style={{background:"linear-gradient(135deg, var(--orange), var(--pink))"}}><Icons.flame size={96} style={{color:"#fff"}} /></div>
      </div>
    );
  }

  const dayObj = plan.days.find(d=>d.day===jourChoisi) || plan.days.find(d=>d.slots.length>0);
  const dayRecipes = dayObj.slots.map(rid=>recipes.find(r=>r.id===rid)).filter(Boolean);

  const getPortions = (rid, base) => portionOverrides[rid] ?? base;
  const setPortions = (rid, val) => setPortionOverrides({...portionOverrides, [rid]: Math.max(1, parseInt(val)||1)});

  const perRecipe = dayRecipes.map(r => {
    const portions = getPortions(r.id, plan.nbConvives);
    const c = computeCost(r, products, params, {portions});
    return {r, portions, c};
  });
  const totalPortions = perRecipe.reduce((s,x)=>s+x.portions,0);
  const totalCoutMatiere = perRecipe.reduce((s,x)=>s+x.c.totalAvecPertes,0);
  const totalTemps = perRecipe.reduce((s,x)=>s+x.r.tempsPrepMin,0);

  const ingredients = useMemo(()=>consolidateIngredients(dayRecipes, {...Object.fromEntries(perRecipe.map(x=>[x.r.id,x.portions]))}, products), [dayRecipes, portionOverrides, plan.nbConvives, products]);

  const toggleCheck = (rid, item) => {
    const key = rid;
    const cur = checklist[key] || {};
    setChecklist({...checklist, [key]: {...cur, [item]: !cur[item]}});
  };

  const setPerte = (rid, field, val) => {
    const cur = pertes[rid] || {produite:0, perdue:0, motif:MOTIFS_PERTE[0], commentaire:""};
    setPertes({...pertes, [rid]: {...cur, [field]: val}});
  };

  const regenerer = () => { setVersion(v=>v+1); setGeneratedAt(new Date()); };

  const exportExcel = () => {
    const wsRecettes = XLSX.utils.json_to_sheet(perRecipe.map(x => ({
      Recette:x.r.nom, Portions:x.portions, "Temps (min)":x.r.tempsPrepMin, Difficulte:difficulteEstimee(x.r.tempsPrepMin),
      "Coût matière total (€)": Math.round(x.c.totalAvecPertes*100)/100, Responsable: respPerRecette[x.r.id]||""
    })));
    const wsIngredients = XLSX.utils.json_to_sheet(ingredients.map(l => ({
      Ingredient:l.produit.nom, Quantite: Math.round(l.qty*10)/10, Unite: l.produit.mode==="piece"?"pièce(s)":"g/ml",
      Famille: l.produit.categorie||"", "Recettes concernées": Array.from(l.recettes).join(", ")
    })));
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, wsRecettes, "Recettes");
    XLSX.utils.book_append_sheet(wb, wsIngredients, "Ingrédients");
    XLSX.writeFile(wb, "fiche-production-"+jourChoisi+".xlsx");
  };

  return (
    <div>
      <div className="panel no-print">
        <div className="filter-bar" style={{marginBottom:0}}>
          <div><label>Jour</label><select className="pill-select" value={jourChoisi||""} onChange={e=>setJourChoisi(e.target.value)}>{joursDisponibles.map(j=><option key={j}>{j}</option>)}</select></div>
          <div><label>Service</label><select className="pill-select" value={service} onChange={e=>setService(e.target.value)}><option>Déjeuner</option><option>Dîner</option><option>Continu</option></select></div>
          <button className="btn btn-soft btn-sm" onClick={regenerer}><Icons.refresh size={13}/>Régénérer</button>
          <button className="btn btn-ghost btn-sm" onClick={()=>window.print()}><Icons.print size={13}/>Imprimer / PDF</button>
          <button className="btn btn-ghost btn-sm" onClick={exportExcel}><Icons.copy size={13}/>Export Excel</button>
        </div>
      </div>

      <div className="panel">
        <div className="section-head" style={{marginTop:0}}><h2>Informations générales</h2></div>
        <div className="prod-info-grid">
          <div className="item"><div className="l">Date</div><div className="v">{new Date().toLocaleDateString("fr-FR")}</div></div>
          <div className="item"><div className="l">Service</div><div className="v">{service}</div></div>
          <div className="item"><div className="l">Jour planifié</div><div className="v">{jourChoisi}</div></div>
          <div className="item"><div className="l">Site</div><div className="v">Food Truck — Paris 15e</div></div>
          <div className="item no-print"><div className="l">Responsable</div><div className="v"><input style={{fontWeight:800, fontFamily:"Manrope"}} value={responsableFiche} onChange={e=>setResponsableFiche(e.target.value)} /></div></div>
          <div className="item print-only" style={{display:"none"}}><div className="l">Responsable</div><div className="v">{responsableFiche}</div></div>
          <div className="item"><div className="l">Convives</div><div className="v">{plan.nbConvives}</div></div>
          <div className="item"><div className="l">Portions à produire</div><div className="v">{totalPortions}</div></div>
          <div className="item"><div className="l">Généré à</div><div className="v">{generatedAt.toLocaleTimeString("fr-FR",{hour:"2-digit",minute:"2-digit"})}</div></div>
          <div className="item"><div className="l">Version</div><div className="v">V{version}</div></div>
        </div>
      </div>

      <div className="grid kpi-grid">
        <div className="card kpi-card"><div className="kpi-label">Recettes du jour</div><div className="kpi-value">{perRecipe.length}</div></div>
        <div className="card kpi-card"><div className="kpi-label">Coût matière total</div><div className="kpi-value">{eur(totalCoutMatiere)}</div></div>
        <div className="card kpi-card"><div className="kpi-label">Temps de préparation cumulé</div><div className="kpi-value">{totalTemps} min</div></div>
        <div className="card kpi-card"><div className="kpi-label">Ingrédients à sortir</div><div className="kpi-value">{ingredients.length}</div></div>
      </div>

      <div className="tabs-row no-print">
        <button className={"tab-btn"+(tab==="recettes"?" active":"")} onClick={()=>setTab("recettes")}>Recettes &amp; checklist</button>
        <button className={"tab-btn"+(tab==="ingredients"?" active":"")} onClick={()=>setTab("ingredients")}>Ingrédients fusionnés</button>
        <button className={"tab-btn"+(tab==="pertes"?" active":"")} onClick={()=>setTab("pertes")}>Suivi des pertes</button>
      </div>

      {(tab==="recettes") && (
        <div className="recipe-grid">
          {perRecipe.map(({r, portions, c}) => {
            const check = checklist[r.id] || {};
            const doneCount = CHECKLIST_DEFAUT.filter(it=>check[it]).length;
            return (
              <div className="card recipe-card prod-card" key={r.id}>
                <div className="recipe-photo" style={{background:photoGradient(r.categorie)}} onClick={()=>onOpenRecipe(r.id)} title="Ouvrir la fiche recette">
                  <Icons.burger size={40} />
                  <div className="status-chip"><StatusBadge indicateur={c.indicateur} /></div>
                </div>
                <div className="recipe-body">
                  <div className="recipe-title">{r.nom}</div>
                  <div className="recipe-meta">{difficulteEstimee(r.tempsPrepMin)} (estimée) · {r.tempsPrepMin} min · {doneCount}/{CHECKLIST_DEFAUT.length} étapes faites</div>

                  <div className="adjust-field no-print" style={{marginBottom:10}}>
                    <label>Portions</label>
                    <div className="stepper"><button onClick={()=>setPortions(r.id, portions-1)}>−</button><input type="number" value={portions} onChange={e=>setPortions(r.id, e.target.value)} /><button onClick={()=>setPortions(r.id, portions+1)}>+</button></div>
                  </div>

                  <div className="recipe-stats" style={{marginBottom:10}}>
                    <div className="s"><div className="l">Coût matière</div><div className="v">{eur(c.totalAvecPertes)}</div></div>
                    <div className="s"><div className="l">Portions</div><div className="v">{portions}</div></div>
                  </div>

                  <div className="no-print" style={{marginBottom:8}}>
                    <label>Responsable recette</label>
                    <input value={respPerRecette[r.id]||""} onChange={e=>setRespPerRecette({...respPerRecette, [r.id]:e.target.value})} placeholder="Non assigné" />
                  </div>

                  <div>
                    {CHECKLIST_DEFAUT.map(item => (
                      <label className={"check-item"+(check[item]?" done":"")} key={item}>
                        <input type="checkbox" checked={!!check[item]} onChange={()=>toggleCheck(r.id, item)} />
                        <span>{item}</span>
                      </label>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {(tab==="ingredients") && (
        <div className="panel">
          <div className="section-head" style={{marginTop:0}}><h2>Ingrédients à sortir — {jourChoisi}</h2></div>
          <p className="helptext" style={{marginTop:0}}>Les ingrédients identiques utilisés dans plusieurs recettes sont automatiquement fusionnés.</p>
          <table>
            <thead><tr><th>Ingrédient</th><th>Famille</th><th className="num">Quantité</th><th>Recettes concernées</th></tr></thead>
            <tbody>
              {ingredients.map(l => (
                <tr key={l.produit.id}>
                  <td className="cell-strong">{l.produit.nom}</td>
                  <td><span className="tag tag-gray">{l.produit.categorie||"—"}</span></td>
                  <td className="num">{l.produit.mode==="piece" ? l.qty.toFixed(0)+" pièce(s)" : l.qty.toFixed(0)+" g/ml"}</td>
                  <td>{l.recettes.size>1 ? <span className="overlap-badge">{l.recettes.size} recettes</span> : <span style={{fontSize:11.5, color:"var(--text-faint)"}}>{Array.from(l.recettes)[0]}</span>}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {(tab==="pertes") && (
        <div>
          {perRecipe.map(({r,portions,c}) => {
            const p = pertes[r.id] || {produite:portions, perdue:0, motif:MOTIFS_PERTE[0], commentaire:""};
            const produite = p.produite===undefined ? portions : p.produite;
            const perdue = p.perdue || 0;
            const taux = produite>0 ? perdue/produite : 0;
            const coutPerte = perdue * c.coutMatierePortion;
            return (
              <div className="panel" key={r.id}>
                <div className="section-head" style={{marginTop:0}}><h2>{r.nom}</h2></div>
                <div className="form-grid">
                  <div><label>Quantité produite (portions)</label><input type="number" value={produite} onChange={e=>setPerte(r.id,"produite", parseInt(e.target.value)||0)} /></div>
                  <div><label>Quantité perdue (portions)</label><input type="number" value={perdue} onChange={e=>setPerte(r.id,"perdue", parseInt(e.target.value)||0)} /></div>
                  <div><label>Taux de perte</label><input value={pct(taux)} disabled /></div>
                  <div><label>Coût estimé des pertes</label><input value={eur(coutPerte)} disabled /></div>
                  <div><label>Motif</label><select value={p.motif||MOTIFS_PERTE[0]} onChange={e=>setPerte(r.id,"motif", e.target.value)}>{MOTIFS_PERTE.map(m=><option key={m}>{m}</option>)}</select></div>
                  <div className="field-full"><label>Commentaire</label><input value={p.commentaire||""} onChange={e=>setPerte(r.id,"commentaire", e.target.value)} placeholder="Précisions optionnelles..." /></div>
                </div>
              </div>
            );
          })}
          <div className="panel">
            <div className="section-head" style={{marginTop:0}}><h2>Synthèse des pertes — {jourChoisi}</h2></div>
            {(() => {
              const totalPerdues = perRecipe.reduce((s,{r})=>s+((pertes[r.id]?.perdue)||0),0);
              const totalCoutPertes = perRecipe.reduce((s,{r,c})=>s+(((pertes[r.id]?.perdue)||0)*c.coutMatierePortion),0);
              return (
                <div className="prod-info-grid">
                  <div className="item"><div className="l">Portions perdues</div><div className="v">{totalPerdues}</div></div>
                  <div className="item"><div className="l">Coût total des pertes</div><div className="v">{eur(totalCoutPertes)}</div></div>
                  <div className="item"><div className="l">Part du coût matière</div><div className="v">{pct(totalCoutMatiere ? totalCoutPertes/totalCoutMatiere : 0)}</div></div>
                </div>
              );
            })()}
          </div>
        </div>
      )}
    </div>
  );
}

/* ============================================================
   UTILISATEURS — Multi-établissements, équipe & rôles (démo front-end)
============================================================ */
const ROLES = ["Administrateur","Directeur de site","Chef de cuisine","Second de cuisine","Employé","Comptabilité"];
const PERMISSIONS_MATRIX = [
  {cap:"Créer / modifier les recettes", access:{"Administrateur":1,"Directeur de site":1,"Chef de cuisine":1,"Second de cuisine":0,"Employé":0,"Comptabilité":0}},
  {cap:"Consulter les recettes", access:{"Administrateur":1,"Directeur de site":1,"Chef de cuisine":1,"Second de cuisine":1,"Employé":1,"Comptabilité":0}},
  {cap:"Gérer les menus", access:{"Administrateur":1,"Directeur de site":1,"Chef de cuisine":0,"Second de cuisine":0,"Employé":0,"Comptabilité":0}},
  {cap:"Lancer une production", access:{"Administrateur":1,"Directeur de site":1,"Chef de cuisine":1,"Second de cuisine":0,"Employé":0,"Comptabilité":0}},
  {cap:"Cocher les checklists", access:{"Administrateur":1,"Directeur de site":1,"Chef de cuisine":1,"Second de cuisine":1,"Employé":1,"Comptabilité":0}},
  {cap:"Suivre les pertes", access:{"Administrateur":1,"Directeur de site":1,"Chef de cuisine":1,"Second de cuisine":1,"Employé":0,"Comptabilité":0}},
  {cap:"Consulter les coûts / statistiques", access:{"Administrateur":1,"Directeur de site":1,"Chef de cuisine":1,"Second de cuisine":0,"Employé":0,"Comptabilité":1}},
  {cap:"Mercuriale, fournisseurs, achats", access:{"Administrateur":1,"Directeur de site":0,"Chef de cuisine":0,"Second de cuisine":0,"Employé":0,"Comptabilité":1}},
  {cap:"Budgets", access:{"Administrateur":1,"Directeur de site":0,"Chef de cuisine":0,"Second de cuisine":0,"Employé":0,"Comptabilité":1}},
  {cap:"Imprimer / exporter", access:{"Administrateur":1,"Directeur de site":1,"Chef de cuisine":1,"Second de cuisine":1,"Employé":0,"Comptabilité":1}},
  {cap:"Supprimer des données", access:{"Administrateur":1,"Directeur de site":0,"Chef de cuisine":0,"Second de cuisine":0,"Employé":0,"Comptabilité":0}},
  {cap:"Gérer utilisateurs, rôles, abonnements", access:{"Administrateur":1,"Directeur de site":0,"Chef de cuisine":0,"Second de cuisine":0,"Employé":0,"Comptabilité":0}},
];
const NOTIF_TYPES = ["Alertes budget","Alertes stock","Nouveaux utilisateurs","Modifications des recettes","Nouvelles productions","Mises à jour du logiciel"];

function Utilisateurs({plan, recipes, params, etablissements, setEtablissements, activeSiteId, setActiveSiteId, equipe, setEquipe}){
  const [tab, setTab] = useState("apercu");
  const [showSiteForm, setShowSiteForm] = useState(false);
  const [showInvite, setShowInvite] = useState(false);
  const [showOnboarding, setShowOnboarding] = useState(false);
  const [siteForm, setSiteForm] = useState({nom:"", adresse:"", cp:"", ville:"", pays:"France", tva:"", devise:"EUR", langue:"Français", fuseau:"Europe/Paris"});
  const [inviteForm, setInviteForm] = useState({nom:"", email:"", role:"Employé", siteId:activeSiteId});
  const [notifPrefs, setNotifPrefs] = useState(Object.fromEntries(NOTIF_TYPES.map(t=>[t,{app:true, email:t==="Alertes budget"||t==="Alertes stock"}])));
  const [twoFA, setTwoFA] = useState(false);

  const activeSite = etablissements.find(e=>e.id===activeSiteId) || etablissements[0];
  const equipeDuSite = equipe.filter(u=>u.siteId===activeSiteId);

  const saveSite = () => {
    const id = uid("E");
    setEtablissements([...etablissements, {...siteForm, id}]);
    setShowSiteForm(false);
    setSiteForm({nom:"", adresse:"", cp:"", ville:"", pays:"France", tva:"", devise:"EUR", langue:"Français", fuseau:"Europe/Paris"});
  };
  const saveInvite = () => {
    setEquipe([...equipe, {...inviteForm, id:uid("U"), statut:"Invité"}]);
    setShowInvite(false);
    setInviteForm({nom:"", email:"", role:"Employé", siteId:activeSiteId});
  };
  const removeUser = (id) => setEquipe(equipe.filter(u=>u.id!==id));
  const updateRole = (id, role) => setEquipe(equipe.map(u=>u.id===id?{...u, role}:u));

  const repasProgrammes = plan.days.reduce((s,d)=>s+d.slots.length,0);
  const productionsLancees = plan.days.filter(d=>d.slots.length>0).length;
  const budgetTotal = plan.coutCibleParRepas*plan.nbConvives*plan.nbJours*plan.nbRepasParJour;

  return (
    <div>
      <div className="tabs-row no-print">
        <button className={"tab-btn"+(tab==="apercu"?" active":"")} onClick={()=>setTab("apercu")}>Aperçu</button>
        <button className={"tab-btn"+(tab==="etablissements"?" active":"")} onClick={()=>setTab("etablissements")}>Établissements</button>
        <button className={"tab-btn"+(tab==="equipe"?" active":"")} onClick={()=>setTab("equipe")}>Équipe &amp; rôles</button>
        <button className={"tab-btn"+(tab==="securite"?" active":"")} onClick={()=>setTab("securite")}>Sécurité &amp; notifications</button>
      </div>

      {tab==="apercu" && (
        <div>
          <div className="panel">
            <h2 style={{fontSize:20, marginBottom:4}}>Bonjour {equipe.find(u=>u.role==="Administrateur")?.nom.split(" ")[0] || "Grégoire"} 👋</h2>
            <p style={{fontSize:12.5, color:"var(--text-soft)", margin:0}}>Voici un résumé de l'activité sur {activeSite?.nom}.</p>
          </div>
          <div className="grid kpi-grid">
            <div className="card kpi-card"><div className="kpi-label">Repas programmés</div><div className="kpi-value">{repasProgrammes}</div></div>
            <div className="card kpi-card"><div className="kpi-label">Recettes en base</div><div className="kpi-value">{recipes.length}</div></div>
            <div className="card kpi-card"><div className="kpi-label">Productions lancées</div><div className="kpi-value">{productionsLancees}</div></div>
            <div className="card kpi-card"><div className="kpi-label">Budget cible planifié</div><div className="kpi-value">{eur(budgetTotal)}</div></div>
          </div>
          <div className="panel">
            <div className="section-head" style={{marginTop:0}}><h2>Dernières activités</h2></div>
            {[
              {who:"Camille Roy", what:"a modifié la fiche « Mountain Burger »", when:"il y a 2 h"},
              {who:"Yanis Belkacem", what:"a coché la checklist de production du jour", when:"il y a 3 h"},
              {who:"Grégoire", what:"a généré le planning de la semaine", when:"hier"},
            ].map((a,i)=>(
              <div key={i} style={{display:"flex", justifyContent:"space-between", padding:"9px 0", borderBottom:"1px solid var(--line)", fontSize:12.5}}>
                <span><strong>{a.who}</strong> {a.what}</span><span style={{color:"var(--text-faint)"}}>{a.when}</span>
              </div>
            ))}
            <p className="helptext" style={{marginTop:10, marginBottom:0}}>Activité illustrative — le journal réel nécessitera un backend pour enregistrer les événements.</p>
          </div>
        </div>
      )}

      {tab==="etablissements" && (
        <div>
          <div className="filter-bar">
            <span style={{fontSize:13, fontWeight:700}}>{etablissements.length} établissement(s)</span>
            <button className="btn btn-ghost btn-sm" style={{marginLeft:"auto"}} onClick={()=>setShowOnboarding(true)}><Icons.sparkles size={13}/>Aperçu — création de compte</button>
            <button className="btn btn-primary btn-sm" onClick={()=>setShowSiteForm(true)}><Icons.plus size={14}/>Nouvel établissement</button>
          </div>
          <div className="recipe-grid">
            {etablissements.map(e => (
              <div className="card" key={e.id} style={{padding:18}}>
                <div style={{display:"flex", justifyContent:"space-between", alignItems:"flex-start", marginBottom:10}}>
                  <div style={{fontWeight:800, fontFamily:"Manrope", fontSize:15}}>{e.nom}</div>
                  {e.id===activeSiteId ? <span className="tag tag-green">Actif</span> : <span className="tag tag-gray">Inactif</span>}
                </div>
                <div style={{fontSize:12.5, color:"var(--text-soft)", marginBottom:12, lineHeight:1.6}}>
                  {e.adresse}{e.adresse?", ":""}{e.cp} {e.ville}<br/>
                  TVA {e.tva||"—"} · {e.devise} · {e.langue} · {e.fuseau}
                </div>
                <div style={{display:"flex", gap:8}}>
                  {e.id!==activeSiteId && <button className="btn btn-soft btn-sm" onClick={()=>setActiveSiteId(e.id)}>Définir comme actif</button>}
                  <span className="tag tag-pink">{equipe.filter(u=>u.siteId===e.id).length} utilisateur(s)</span>
                </div>
              </div>
            ))}
          </div>
          <p className="helptext" style={{marginTop:14}}>Démo front-end : le changement d'établissement met à jour l'affichage immédiatement. Une vraie isolation multi-tenant (base de données séparée par entreprise, mercuriale et recettes propres à chaque site) nécessite une architecture serveur dédiée — non simulable dans ce prototype statique.</p>
        </div>
      )}

      {tab==="equipe" && (
        <div>
          <div className="filter-bar">
            <span style={{fontSize:13, fontWeight:700}}>{equipeDuSite.length} membre(s) — {activeSite?.nom}</span>
            <button className="btn btn-primary btn-sm" style={{marginLeft:"auto"}} onClick={()=>setShowInvite(true)}><Icons.plus size={14}/>Inviter un membre</button>
          </div>
          <div className="table-wrap" style={{marginBottom:22}}>
            <table>
              <thead><tr><th>Nom</th><th>Email</th><th>Rôle</th><th>Statut</th><th></th></tr></thead>
              <tbody>
                {equipeDuSite.map(u => (
                  <tr key={u.id}>
                    <td className="cell-strong">{u.nom}</td>
                    <td style={{color:"var(--text-soft)"}}>{u.email}</td>
                    <td><select className="pill-select" value={u.role} onChange={e=>updateRole(u.id, e.target.value)}>{ROLES.map(r=><option key={r}>{r}</option>)}</select></td>
                    <td><span className={"tag "+(u.statut==="Actif"?"tag-green":"tag-orange")}>{u.statut}</span></td>
                    <td className="row-actions"><button className="icon-btn" onClick={()=>removeUser(u.id)}><Icons.trash size={13}/></button></td>
                  </tr>
                ))}
                {equipeDuSite.length===0 && <tr><td colSpan="5" style={{textAlign:"center", color:"var(--text-faint)", padding:20}}>Aucun membre sur cet établissement.</td></tr>}
              </tbody>
            </table>
          </div>

          <div className="panel">
            <div className="section-head" style={{marginTop:0}}><h2>Matrice des permissions par rôle</h2></div>
            <p className="helptext" style={{marginTop:0}}>Référence — l'application des permissions réelles se fera lors du branchement à un système d'authentification serveur.</p>
            <div className="table-wrap">
              <table>
                <thead><tr><th>Capacité</th>{ROLES.map(r=><th key={r} className="num">{r}</th>)}</tr></thead>
                <tbody>
                  {PERMISSIONS_MATRIX.map((row,i) => (
                    <tr key={i}>
                      <td>{row.cap}</td>
                      {ROLES.map(r => <td key={r} className="num">{row.access[r] ? <span className="tag tag-green">✓</span> : <span style={{color:"var(--text-faint)"}}>—</span>}</td>)}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {tab==="securite" && (
        <div>
          <div className="panel">
            <div className="section-head" style={{marginTop:0}}><h2>Sécurité du compte</h2></div>
            <label className="check-item" style={{padding:"12px 4px"}}>
              <input type="checkbox" checked={twoFA} onChange={()=>setTwoFA(!twoFA)} />
              <span>Activer la double authentification (2FA)</span>
            </label>
            <div className="check-item"><span>Vérification de l'adresse e-mail</span><span className="tag tag-green" style={{marginLeft:"auto"}}>Validée</span></div>
            <div className="check-item"><span>Dernière connexion</span><span style={{marginLeft:"auto", color:"var(--text-faint)", fontSize:12}}>Aujourd'hui, 09:14 · Paris, France</span></div>
            <div className="check-item"><span>Sessions actives</span><span className="tag tag-gray" style={{marginLeft:"auto"}}>1 appareil</span></div>
            <div style={{marginTop:10}}><button className="btn btn-ghost btn-sm">Déconnecter les autres sessions</button></div>
            <p className="helptext" style={{marginTop:14, marginBottom:0}}>Aperçu d'interface — le chiffrement des données, les sauvegardes automatiques, le journal de connexions et la protection anti-bruteforce sont des mécanismes serveur qui devront être implémentés lors du passage à une vraie infrastructure backend (ils ne peuvent pas exister dans un prototype front-end statique).</p>
          </div>

          <div className="panel">
            <div className="section-head" style={{marginTop:0}}><h2>Notifications</h2></div>
            <div className="table-wrap">
              <table>
                <thead><tr><th>Type</th><th className="num">Dans l'application</th><th className="num">E-mail</th></tr></thead>
                <tbody>
                  {NOTIF_TYPES.map(t => (
                    <tr key={t}>
                      <td>{t}</td>
                      <td className="num"><input type="checkbox" checked={notifPrefs[t].app} onChange={()=>setNotifPrefs({...notifPrefs, [t]:{...notifPrefs[t], app:!notifPrefs[t].app}})} style={{width:18,height:18, accentColor:"var(--pink)"}} /></td>
                      <td className="num"><input type="checkbox" checked={notifPrefs[t].email} onChange={()=>setNotifPrefs({...notifPrefs, [t]:{...notifPrefs[t], email:!notifPrefs[t].email}})} style={{width:18,height:18, accentColor:"var(--pink)"}} /></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {showSiteForm && (
        <div className="modal-backdrop" onClick={()=>setShowSiteForm(false)}>
          <div className="modal" onClick={e=>e.stopPropagation()}>
            <h2>Nouvel établissement</h2>
            <div className="form-grid">
              <div className="field-full"><label>Nom de l'établissement</label><input value={siteForm.nom} onChange={e=>setSiteForm({...siteForm, nom:e.target.value})} placeholder="Ex : Campus Nîmes" /></div>
              <div className="field-full"><label>Adresse</label><input value={siteForm.adresse} onChange={e=>setSiteForm({...siteForm, adresse:e.target.value})} /></div>
              <div><label>Code postal</label><input value={siteForm.cp} onChange={e=>setSiteForm({...siteForm, cp:e.target.value})} /></div>
              <div><label>Ville</label><input value={siteForm.ville} onChange={e=>setSiteForm({...siteForm, ville:e.target.value})} /></div>
              <div><label>Pays</label><input value={siteForm.pays} onChange={e=>setSiteForm({...siteForm, pays:e.target.value})} /></div>
              <div><label>N° TVA</label><input value={siteForm.tva} onChange={e=>setSiteForm({...siteForm, tva:e.target.value})} /></div>
              <div><label>Devise</label><select value={siteForm.devise} onChange={e=>setSiteForm({...siteForm, devise:e.target.value})}><option>EUR</option><option>USD</option><option>CHF</option></select></div>
              <div><label>Langue</label><select value={siteForm.langue} onChange={e=>setSiteForm({...siteForm, langue:e.target.value})}><option>Français</option><option>Anglais</option></select></div>
              <div><label>Fuseau horaire</label><input value={siteForm.fuseau} onChange={e=>setSiteForm({...siteForm, fuseau:e.target.value})} /></div>
            </div>
            <div className="modal-actions"><button className="btn btn-ghost" onClick={()=>setShowSiteForm(false)}>Annuler</button><button className="btn btn-primary" onClick={saveSite} disabled={!siteForm.nom}>Créer l'établissement</button></div>
          </div>
        </div>
      )}

      {showInvite && (
        <div className="modal-backdrop" onClick={()=>setShowInvite(false)}>
          <div className="modal" onClick={e=>e.stopPropagation()}>
            <h2>Inviter un membre — {activeSite?.nom}</h2>
            <div className="form-grid">
              <div className="field-full"><label>Nom</label><input value={inviteForm.nom} onChange={e=>setInviteForm({...inviteForm, nom:e.target.value})} /></div>
              <div className="field-full"><label>Email professionnel</label><input type="email" value={inviteForm.email} onChange={e=>setInviteForm({...inviteForm, email:e.target.value})} /></div>
              <div className="field-full"><label>Rôle</label><select value={inviteForm.role} onChange={e=>setInviteForm({...inviteForm, role:e.target.value})}>{ROLES.map(r=><option key={r}>{r}</option>)}</select></div>
            </div>
            <p className="helptext">Envoi d'un e-mail d'invitation réel non simulé dans ce prototype — le membre apparaît directement avec le statut « Invité ».</p>
            <div className="modal-actions"><button className="btn btn-ghost" onClick={()=>setShowInvite(false)}>Annuler</button><button className="btn btn-primary" onClick={saveInvite} disabled={!inviteForm.nom||!inviteForm.email}>Envoyer l'invitation</button></div>
          </div>
        </div>
      )}

      {showOnboarding && (
        <div className="modal-backdrop" onClick={()=>setShowOnboarding(false)}>
          <div className="modal" onClick={e=>e.stopPropagation()}>
            <h2>Aperçu — création d'un compte entreprise</h2>
            <p className="helptext" style={{marginTop:0}}>Ceci est un aperçu du parcours d'inscription cible (moins de 2 minutes). La création réelle d'un compte sécurisé nécessite un backend d'authentification — ce formulaire n'est pas connecté.</p>
            <div className="section-head" style={{marginTop:6}}><h2 style={{fontSize:13}}>1. Informations personnelles</h2></div>
            <div className="form-grid">
              <div><label>Nom</label><input placeholder="Dupont" /></div>
              <div><label>Prénom</label><input placeholder="Alex" /></div>
              <div className="field-full"><label>Email professionnel</label><input placeholder="alex@monentreprise.fr" /></div>
              <div><label>Téléphone</label><input placeholder="06 00 00 00 00" /></div>
              <div><label>Mot de passe</label><input type="password" placeholder="••••••••" /></div>
              <div><label>Confirmation</label><input type="password" placeholder="••••••••" /></div>
            </div>
            <div className="section-head"><h2 style={{fontSize:13}}>2. Informations entreprise</h2></div>
            <div className="form-grid">
              <div className="field-full"><label>Nom de l'entreprise</label><input placeholder="AKTE Restauration" /></div>
              <div className="field-full"><label>Établissement principal</label><input placeholder="Campus Montpellier" /></div>
              <div><label>SIRET</label><input placeholder="123 456 789 00012" /></div>
              <div><label>N° TVA</label><input placeholder="FR12 345678901" /></div>
            </div>
            <label className="check-item"><input type="checkbox" /><span>J'accepte les Conditions Générales d'Utilisation</span></label>
            <div className="modal-actions"><button className="btn btn-ghost" onClick={()=>setShowOnboarding(false)}>Fermer l'aperçu</button><button className="btn btn-primary" disabled>Créer mon espace AKTE Studio</button></div>
          </div>
        </div>
      )}
    </div>
  );
}

/* ============================================================
   MODULE PREVIEW (inchangé, Planning, Achats, Production et Utilisateurs retirés de la liste)
============================================================ */
const MODULE_CONTENT = {
  stocks:{icon:"box", color:"var(--orange)", title:"Stocks", desc:"Inventaire en temps réel, connecté à la mercuriale et au planning. Chaque repas planifié déduit automatiquement les quantités du stock.",
    features:["Alertes de stock bas et rupture", "Suggestions basées sur les produits déjà en stock", "DLC / traçabilité par lot", "Valorisation du stock en temps réel"]},
  menus:{icon:"list", color:"var(--pink)", title:"Menus", desc:"Composez des menus et formules à partir de vos recettes, avec calcul automatique du prix et de la marge globale.",
    features:["Formules à prix fixe avec marge cible", "Menus saisonniers", "Aperçu client (carte digitale)", "Duplication rapide"]},
  allergenes:{icon:"leaf", color:"var(--green)", title:"Allergènes & Nutrition", desc:"Conformité réglementaire automatique : chaque recette hérite des allergènes de ses ingrédients.",
    features:["Détection automatique des 14 allergènes", "Valeurs nutritionnelles calculées", "Étiquettes conformes INCO", "Export PDF pour affichage"]},
  haccp:{icon:"shield", color:"var(--pink)", title:"Fiches HACCP", desc:"Traçabilité et sécurité alimentaire complète : points critiques, températures, nettoyage — au-delà des points de vigilance déjà visibles sur chaque fiche recette.",
    features:["Fiches de traçabilité par lot", "Relevés de température", "Plan de nettoyage", "Historique des contrôles"]},
  statistiques:{icon:"bar", color:"var(--orange)", title:"Statistiques", desc:"Analyse détaillée de la performance : CA, marges, recettes phares, évolution des coûts matière et des plannings passés.",
    features:["Tableaux de bord personnalisables", "Comparaison de périodes", "Export Excel / PDF", "Analyse par établissement"]},
};
function ModulePreview({moduleId}){
  const m = MODULE_CONTENT[moduleId];
  if (!m) return null;
  const IconComp = Icons[m.icon];
  return (
    <div className="preview-wrap">
      <div className="preview-copy">
        <div className="roadmap-chip"><Icons.calendar size={12}/>Sur la feuille de route</div>
        <h2>{m.title}</h2><p>{m.desc}</p>
        <div className="feature-list">{m.features.map((f,i)=>(<div className="f" key={i}><Icons.shield size={15}/>{f}</div>))}</div>
      </div>
      <div className="preview-visual" style={{background:"linear-gradient(135deg, "+m.color+", var(--pink))"}}><IconComp size={96} style={{color:"#fff"}} /></div>
    </div>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(<App />);
