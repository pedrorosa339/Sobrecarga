// Apartado de comida: platos guardados, registro del día, peso y cintura, código de barras.
function Comida({S,raw,put,esc,kg,num,today,iso,fd,uid,toast,render,diaEntreno,semanaHecha}){
// base de alimentos por 100 g [nombre, otros nombres, gramos por unidad, kcal, proteína, hidratos, grasa]. USDA SR, más whey, skyr, queso fresco y fiambre con valores genéricos
const BASE=[["Pechuga de pollo (cruda)","pollo,pechuga",150.0,120,22.5,0.0,2.62],["Pechuga de pollo (cocinada)","pollo cocido,pollo cocinado,pollo a la plancha,pollo asado,pechuga cocida",150.0,165,31.02,0.0,3.57],["Muslo de pollo (crudo)","muslo",100.0,110,19.11,0.0,3.69],["Pechuga de pavo (cruda)","pavo,pechuga de pavo",150.0,114,23.34,0.0,2.33],["Ternera magra picada (cruda)","ternera,carne picada,ternera picada",120.0,137,21.41,0.0,5.0],["Ternera picada (cocinada)","ternera cocinada,ternera cocida,carne picada cocinada",120.0,217,26.11,0.0,11.75],["Filete de ternera (crudo)","filete",150.0,127,22.27,0.0,3.54],["Solomillo de cerdo (crudo)","cerdo,solomillo,lomo",150.0,120,20.65,0.0,3.53],["Jamón cocido","jamón york,jamon,york",20.0,163,16.6,3.83,8.6],["Cordero (crudo)","cordero",150.0,126,21.1,0.0,4.64],["Conejo (crudo)","conejo",150.0,114,21.79,0.0,2.32],["Salmón (crudo)","salmon",125.0,208,20.42,0.0,13.42],["Salmón ahumado","salmon ahumado",30.0,117,18.28,0.0,4.32],["Merluza (cruda)","merluza,pescado blanco,pescado",150.0,90,18.31,0.0,1.31],["Bacalao (crudo)","bacalao",150.0,82,17.81,0.0,0.67],["Atún fresco (crudo)","atun fresco",150.0,109,24.4,0.0,0.49],["Atún al natural (lata, escurrido)","atún,atun,lata de atun",60.0,116,25.51,0.0,0.82],["Atún en aceite (lata, escurrido)","atun en aceite",60.0,198,29.13,0.0,8.21],["Sardinas en aceite","sardinas",25.0,208,24.62,0.0,11.45],["Gambas (crudas)","gambas,langostinos",10.0,85,20.1,0.0,0.51],["Calamar (crudo)","calamares,calamar,sepia",150.0,92,15.58,3.08,1.38],["Mejillones (cocidos)","mejillones",10.0,172,23.8,7.39,4.48],["Huevo","huevos,huevo entero,huevo cocido",60.0,143,12.56,0.72,9.51],["Claras de huevo","claras,clara",33.0,52,10.9,0.73,0.17],["Leche semidesnatada","leche,leche semi",250.0,50,3.3,4.8,1.98],["Leche entera","leche entera",250.0,61,3.15,4.8,3.25],["Leche desnatada","leche desnatada",250.0,37,3.57,5.02,0.25],["Yogur natural","yogur entero",125.0,61,3.47,4.66,3.25],["Yogur desnatado","yogur,yogurt",125.0,56,5.73,7.68,0.18],["Yogur griego 0 %","griego,yogur griego",125.0,59,10.19,3.6,0.39],["Queso cheddar","cheddar,queso curado,queso",20.0,404,22.87,3.09,33.31],["Queso en lonchas","loncha de queso,queso en lonchas,queso havarti",20.0,357,24.99,1.43,27.8],["Mozzarella","mozarella",125.0,300,22.17,2.19,22.35],["Parmesano","parmesano",10.0,420,28.42,13.91,27.84],["Queso feta","feta",30.0,264,14.21,4.09,21.28],["Queso crema light","queso crema,queso de untar",20.0,201,7.85,8.13,15.28],["Mantequilla","mantequilla",10.0,717,0.85,0.06,81.11],["Aceite de oliva","aceite,aove",10.0,884,0.0,0.0,100.0],["Mayonesa","mayonesa",15.0,680,0.96,0.57,74.85],["Arroz blanco (crudo)","arroz",70.0,365,7.13,79.95,0.66],["Arroz blanco (cocido)","arroz cocido,arroz hervido",150.0,130,2.69,28.17,0.28],["Arroz integral (crudo)","arroz integral",70.0,367,7.54,76.25,3.2],["Pasta (seca)","pasta,macarrones,espaguetis,fideos",80.0,371,13.04,74.67,1.51],["Pasta (cocida)","pasta cocida,macarrones cocidos",200.0,158,5.8,30.86,0.93],["Quinoa (cruda)","quinoa",70.0,368,14.12,64.16,6.07],["Cuscús (seco)","cuscus,couscous",70.0,376,12.76,77.43,0.64],["Copos de avena","avena",40.0,379,13.15,67.7,6.52],["Harina de trigo","harina",10.0,364,10.33,76.31,0.98],["Pan blanco","pan,barra",40.0,266,8.85,49.42,3.33],["Pan integral","tostada integral,pan de molde integral",35.0,252,12.45,42.71,3.5],["Pan de pita","pita",60.0,275,9.1,55.7,1.2],["Tortilla de trigo (wrap)","wrap,tortillas de trigo,fajita",60.0,306,8.2,49.38,7.99],["Cereales de maíz","cereales,corn flakes",30.0,367,7.5,84.4,0.4],["Galletas tipo María","galletas,galleta",7.0,446,6.9,74.1,13.8],["Patata (cruda)","patata,patatas",170.0,77,2.05,17.49,0.09],["Patata cocida","patatas cocidas",170.0,87,1.87,20.13,0.1],["Patatas fritas","fritas",100.0,158,2.75,25.55,5.48],["Boniato (crudo)","boniato,batata",150.0,86,1.57,20.12,0.05],["Lentejas cocidas","lentejas",200.0,116,9.02,20.13,0.38],["Garbanzos cocidos","garbanzos",200.0,164,8.86,27.42,2.59],["Alubias cocidas","judias blancas,alubias,frijoles",200.0,139,9.73,25.09,0.35],["Hummus","hummus",30.0,166,7.9,14.29,9.6],["Tomate","tomates",120.0,18,0.88,3.89,0.2],["Tomate triturado","triturado,salsa de tomate,tomate frito",100.0,32,1.64,7.29,0.28],["Cebolla","cebollas",100.0,40,1.1,9.34,0.1],["Zanahoria","zanahorias",70.0,41,0.93,9.58,0.24],["Pimiento rojo","pimiento",150.0,31,0.99,6.03,0.3],["Calabacín","calabacin",200.0,17,1.21,3.11,0.32],["Berenjena","berenjena",250.0,25,0.98,5.88,0.18],["Pepino","pepino",200.0,15,0.65,3.63,0.11],["Lechuga","ensalada,lechuga",80.0,17,1.23,3.29,0.3],["Espinacas","espinaca",60.0,23,2.86,3.63,0.39],["Judías verdes","judias verdes",100.0,35,1.89,7.88,0.28],["Espárragos","esparragos",20.0,20,2.2,3.88,0.12],["Guisantes","guisantes",80.0,77,5.22,13.62,0.4],["Maíz dulce","maiz",80.0,67,2.29,14.34,1.22],["Calabaza","calabaza",150.0,26,1.0,6.5,0.1],["Aguacate","aguacates",150.0,160,2.0,8.53,14.66],["Aceitunas","olivas,aceitunas",4.0,115,0.84,6.26,10.68],["Plátano","platano,banana",110.0,89,1.09,22.84,0.33],["Manzana","manzanas",180.0,52,0.26,13.81,0.17],["Pera","peras",170.0,57,0.36,15.23,0.14],["Naranja","naranjas",150.0,47,0.94,11.75,0.12],["Mandarina","mandarinas",80.0,53,0.81,13.34,0.31],["Kiwi","kiwis",80.0,61,1.14,14.66,0.52],["Fresas","fresa",12.0,32,0.67,7.68,0.3],["Arándanos","arandanos",2.0,57,0.74,14.49,0.33],["Piña","pina",100.0,50,0.54,13.12,0.12],["Mango","mango",200.0,60,0.82,14.98,0.38],["Melón","melon",200.0,34,0.84,8.16,0.19],["Sandía","sandia",250.0,30,0.61,7.55,0.15],["Uvas","uva",5.0,69,0.72,18.1,0.16],["Melocotón","melocoton",150.0,39,0.91,9.54,0.25],["Cerezas","cereza",8.0,63,1.06,16.01,0.2],["Dátiles","datil,datiles",20.0,277,1.81,74.97,0.15],["Almendras","almendra",1.2,579,21.15,21.55,49.93],["Nueces","nuez",5.0,654,15.23,13.71,65.21],["Anacardos","anacardo",1.5,553,18.22,30.19,43.85],["Pistachos","pistacho",0.7,560,20.16,27.17,45.32],["Cacahuetes","cacahuete",1.0,567,25.8,16.13,49.24],["Crema de cacahuete","mantequilla de cacahuete",15.0,598,22.21,22.31,51.36],["Miel","miel",15.0,304,0.3,82.4,0.0],["Azúcar","azucar",5.0,387,0.0,99.98,0.0],["Mermelada","mermelada",20.0,242,0.7,64.4,0.2],["Chocolate negro 85 %","chocolate 85,chocolate negro 85",10,580,11,21,47,"onza"],["Cacao puro en polvo","cacao",5.0,228,19.6,57.9,13.7],["Café solo","cafe,café",60.0,1,0.12,0.0,0.02],["Cerveza","caña,cerveza",330.0,43,0.46,3.55,0.0],["Vino","vino,copa de vino",150.0,85,0.07,2.61,0.0],["Refresco de cola","coca cola,refresco",330.0,42,0.0,10.36,0.25],["Zumo de naranja","zumo",250.0,45,0.7,10.4,0.2],["Bebida de soja","leche de soja",250.0,54,3.27,6.28,1.75],["Helado","helado",70.0,207,3.5,23.6,11.0],["Pizza","pizza",350.0,268,10.36,29.02,12.28],["Proteína whey","whey,proteina,proteina en polvo,batido de proteina",30,390,76,8,6],["Skyr","skyr",150,63,11,4,0.2],["Queso fresco batido 0 %","queso batido,queso fresco batido",125,46,8,3.5,0.1],["Queso fresco","queso de burgos,queso fresco",60,174,11,4,13],["Fiambre de pavo","fiambre de pavo,pavo en lonchas,jamon de pavo,lonchas de pavo",20,100,20,3,3],["Creatina","creatina",5,0,0,0,0],["Brócoli","brocoli",150.0,34,2.82,6.64,0.37],["Coliflor","coliflor",150.0,25,1.92,4.97,0.28],["Champiñones","champiñon,setas",20.0,22,3.09,3.26,0.34],["Puerro","puerro",90.0,61,1.5,14.15,0.3],["Repollo","col,repollo",100.0,25,1.28,5.8,0.1],["Apio","apio",40.0,16,0.69,2.97,0.17],["Ajo","ajo,diente de ajo",4.0,149,6.36,33.06,0.5],["Limón","limon",60.0,29,1.1,9.32,0.3],["Pomelo","pomelo",200.0,42,0.77,10.66,0.14],["Ciruela","ciruelas",60.0,46,0.7,11.42,0.28],["Higos","higo",50.0,74,0.75,19.18,0.3],["Granada","granada",150.0,83,1.67,18.7,1.17],["Frambuesas","frambuesa",4.0,52,1.2,11.94,0.65],["Tofu","tofu",125.0,144,17.27,2.78,8.72],["Bacon","beicon,bacon",10.0,468,33.92,1.7,35.09],["Chorizo","chorizo",20.0,455,24.1,1.86,38.27],["Salchichas","salchicha,frankfurt",50.0,269,12.81,0.28,23.68],["Nata para cocinar","nata",15.0,191,2.96,2.82,19.1],["Requesón","requeson,cottage",100.0,81,10.45,4.76,2.27],["Ricotta","ricotta",50.0,174,11.26,3.04,12.98],["Croissant","cruasan,croissant",60.0,406,8.2,45.8,21.0],["Donut","donut,rosquilla",50.0,426,5.2,50.8,22.9],["Pan de hamburguesa","pan de hamburguesa,pan de perrito",50.0,279,9.77,50.12,3.91],["Muesli","muesli",45.0,355,8.6,74.9,5.4],["Granola","granola",45.0,489,13.67,53.88,24.31],["Palomitas","palomitas",25.0,382,12.0,77.9,4.2],["Salsa pesto","pesto",20.0,418,9.83,10.09,37.6],["Kétchup","ketchup",15.0,101,1.04,27.4,0.1],["Mostaza","mostaza",10.0,60,3.74,5.83,3.34],["Ñoquis de patata (gnocchi)","gnocchi,ñoquis,gnocchi de patata,ñoquis de patata",200,150,3.4,32,0.5],["Contramuslo de pollo (cocinado)","contramuslo",100,179.0,24.8,0.0,8.2],["Alitas de pollo","alitas",100,254.0,23.8,0.0,16.9],["Costillas de cerdo","costillas",150,397.0,29.1,0.0,30.3],["Entrecot (crudo)","entrecote,chuletón",200,217,19,0,15],["Surimi","palitos de cangrejo",15,99.0,15.2,6.8,0.9],["Leche de almendras","bebida de almendras",250,15.0,0.6,0.6,1.1],["Leche de avena","bebida de avena",250,46,1,7,1.5],["Kéfir","kefir",200,41.0,3.8,4.5,0.9],["Queso de cabra","cabra,rulo de cabra",30,264.0,18.5,0.0,21.1],["Queso manchego curado","manchego,queso curado",30,420,28,0.5,34],["Queso gouda","gouda,edam",20,356.0,24.9,2.2,27.4],["Queso emmental","emmental,queso suizo",20,393.0,27.0,1.4,31.0],["Queso brie","brie,camembert",30,334.0,20.8,0.5,27.7],["Cottage","queso cottage",100,81.0,10.4,4.8,2.3],["Nata montada","nata",30,257.0,3.2,12.5,22.2],["Vinagre","vinagreta",10,21.0,0.0,0.9,0.0],["Salsa barbacoa","barbacoa",30,172.0,0.8,40.8,0.6],["Tomate frito","salsa de tomate",60,50.0,1.4,7.4,1.6],["Alioli","allioli",15,680.0,1.0,0.6,74.8],["Pasas","uvas pasas",30,299.0,3.1,79.2,0.5],["Orejones","albaricoque seco",30,241.0,3.4,62.6,0.5],["Albaricoque","albaricoques",40,48.0,1.4,11.1,0.4],["Nectarina","paraguaya,nectarinas",140,44.0,1.1,10.6,0.3],["Caqui","persimon",170,70.0,0.6,18.6,0.2],["Papaya","papaya",150,43.0,0.5,10.8,0.3],["Arroz salvaje","salvaje",150,101.0,4.0,21.3,0.3],["Bulgur cocido","bulgur",150,83.0,3.1,18.6,0.2],["Fideos de arroz (cocidos)","noodles,fideos de arroz",200,108.0,1.8,24.0,0.2],["Fideos (cocidos)","fideos,ramen",180,138.0,4.5,25.2,2.1],["Pan de centeno","centeno",35,259.0,8.5,48.3,3.3],["Pan de molde","pan de molde blanco,rebanada de molde",30,266.0,8.8,49.4,3.3],["Tortitas de arroz","tortas de arroz",9,387.0,8.2,81.5,2.8],["Tortitas de maíz (tacos)","taco,fajita de maiz",30,218.0,5.7,44.6,2.9],["Magdalena","magdalenas",40,296.0,6.9,41.4,11.4],["Bizcocho","bizcocho casero",50,290.0,5.4,61.0,2.7],["Tortitas","pancakes,crepe",60,227.0,6.4,28.3,9.7],["Chocolate con leche","chocolate",20,535.0,7.7,59.4,29.7],["Nocilla","nutella,crema de cacao",20,541.0,5.4,62.2,29.7],["Caldo de pollo","caldo",250,16.0,2.0,1.2,0.6],["Remolacha","remolacha",100,44.0,1.7,10.0,0.2],["Acelgas","acelga",150,20.0,1.9,4.1,0.1],["Canónigos","rúcula,rucula,canonigos",40,25.0,2.6,3.6,0.7],["Endibias","endivia",80,17.0,1.2,3.4,0.2],["Alcachofas","alcachofa",100,51.0,2.9,11.4,0.3],["Rábano","rabanitos",50,16.0,0.7,3.4,0.1],["Calabacín a la plancha","calabacin asado",200,15.0,1.1,2.7,0.4],["Pimiento verde","pimiento italiano",100,20.0,0.9,4.6,0.2],["Edamame","habas de soja",80,121.0,11.9,8.9,5.2],["Habas","habas tiernas",150,62.0,4.8,10.1,0.5],["Cerveza sin alcohol","sin alcohol,0 0",330,22,0.3,4.5,0],["Croquetas (fritas)","croqueta,croquetas de jamon",30,250,7,24,14],["Tortilla de patatas","tortilla española,pincho de tortilla",150,155,6,12,9],["Empanada de atún","empanada",150,270,9,30,12],["Sushi (maki y nigiri)","sushi,maki",30,150,6,28,1.5],["Gyozas","gyoza,empanadillas japonesas",22,200,8,24,8],["Kebab (con pan)","kebab,durum",350,220,13,20,10],["Burger con pan","hamburguesa completa",250,250,13,22,12],["Salmorejo","salmorejo",250,120,3,9,8],["Turrón","turron",25,500,11,50,28],["Polvorón","mantecado",35,480,7,55,26],["Roscón de Reyes","roscon",90,360,8,52,13],["Membrillo","dulce de membrillo",30,250,0.3,62,0.1],["Gainer","mass gainer,ganador de peso",100,380,30,55,4],["Proteína en barrita","barrita de proteina",60,360,33,30,11],["Yogur de proteínas","yogur proteico,+proteinas",120,60,10,4.5,0.2],["Tomate cherry","cherry,tomatitos",15,18,0.9,2.7,0.2],["Pavo picado (crudo)","carne picada de pavo",120,150.0,19.0,0.0,8.0],["Cerdo picado (crudo)","carne picada de cerdo",120,260.0,17.0,0.0,21.0],["Chuleta de cerdo (cocinada)","chuleta",150,210.0,28.0,0.0,10.0],["Pato (pechuga)","magret,pato",150,125.0,20.0,0.0,5.0],["Jamón serrano","serrano,jamon iberico,jamon curado",20,240.0,31.0,0.0,13.0],["Dorada (cruda)","dorada,lubina",150,100.0,19.0,0.0,2.5],["Trucha (cruda)","trucha",150,140.0,20.0,0.0,6.0],["Caballa (cruda)","caballa,verdel",150,200.0,19.0,0.0,14.0],["Boquerones","anchoas frescas,boqueron",100,130.0,20.0,0.0,5.0],["Emperador (crudo)","pez espada,emperador",150,145.0,20.0,0.0,7.0],["Pulpo (cocido)","pulpo",100,165.0,30.0,4.0,2.0],["Sepia (cruda)","sepia,choco",150,80.0,16.0,1.0,0.7],["Almejas","almeja,berberechos",100,86.0,15.0,4.0,1.0],["Aceite de girasol","girasol",10,884.0,0.0,0.0,100.0],["Salsa de soja","soja salsa",15,60.0,10.0,6.0,0.0],["Guacamole","guacamole",50,160.0,2.0,8.0,14.0],["Sésamo","semillas de sesamo",10,573.0,18.0,23.0,50.0],["Chía","semillas de chia",10,486.0,17.0,42.0,31.0],["Pipas de girasol","pipas",25,584.0,21.0,20.0,51.0],["Avellanas","avellana",25,628.0,15.0,17.0,61.0],["Coco","coco fresco",40,354.0,3.0,15.0,33.0],["Biscotes","pan tostado,biscote",10,390.0,12.0,76.0,3.0],["Churros","churro",30,360.0,5.0,40.0,20.0],["Barrita de cereales","barrita",25,420.0,8.0,65.0,14.0],["Patatas chips","chips,patatas de bolsa",30,540.0,6.0,52.0,34.0],["Nachos","totopos",40,490.0,7.0,63.0,23.0],["Gazpacho","gazpacho",250,45.0,0.9,3.5,3.0],["Cacahuetes tostados","frutos secos,mix de frutos secos",30,600.0,20.0,22.0,51.0],["Bebida isotónica","isotonica,aquarius",330,25.0,0.0,6.0,0.0],["Té","infusion,te",250,1.0,0.0,0.2,0.0],["Refresco light","coca cola zero,cola light,cola zero",330,1.0,0.0,0.0,0.0],["Chocolate negro 70 %","chocolate negro,chocolate 70,chocolate negro 70,chocolate 72,chocolate negro 72",10,575,8,35,43,"onza"],["Chocolate negro 75 %","chocolate 75,chocolate negro 75,chocolate 74",10,570,9.5,32,43,"onza"],["Chocolate negro 90 %","chocolate 90,chocolate negro 90",10,592,10,14,55,"onza"],["Chocolate negro 99 %","chocolate 99,chocolate negro 99",10,610,15,8,54,"onza"]];
const FRESCOS=BASE.map(([name,al,g,kcal,p,c,f,ul],i)=>({id:'base'+i,name,al:al.split(','),ug:g,ul,unit:'g',kcal,p,c,f,src:'usda'}));
const COLS=['kcal','p','c','f'],CAT={pre:'Pre-entreno',des:'Desayuno',alm:'Comida',cen:'Cena',otr:'Merienda'};
const r0=v=>Math.round(v),r1=v=>Math.round(v*10)/10,N=v=>num(v)??0;
const shift=(d,n)=>{const t=new Date(d+'T12:00');t.setDate(t.getDate()+n);return iso(t)};
const date=()=>S.cd||today(),nutri=()=>raw.state.nutri||{};
const FOODS=()=>Object.entries(raw.food).map(([id,x])=>({id,...x}));
// productos de Mercadona (Open Food Facts, licencia ODbL), los más escaneados primero
// lo que se cuenta por unidades en Mercadona: [código, nombre, gramos por unidad, kcal, proteína, hidratos, grasa, unidad]
const UNIDADES=[["8480000210678","Yogur +Proteínas natural",120,52,10,3.1,0.5,"tarrina"],["8402001019845","Yogur +Proteínas coco",120,61,8.3,5.7,0.5,"tarrina"],["8402001010484","Yogur +Proteínas stracciatella",125,56,9.6,3.3,0.5,"tarrina"],["8480000213341","Yogur +Proteínas plátano",120,51,7.1,4.8,0.4,"tarrina"],["8480000223128","Yogur +Proteínas limón",120,56,8.3,5.2,0.1,"tarrina"],["8480000210739","Yogur +Proteínas arándanos",120,53,8.3,5,0.5,"tarrina"],["8480000211514","Yogur +Proteínas mango y maracuyá",120,57,8.3,5.8,0.2,"tarrina"],["8480000223111","Natillas +Proteínas vainilla",120,77,10,5.8,1.5,"tarrina"],["8402001021053","Postre +Proteínas chocolate",120,81,8.4,8.7,1.1,"tarrina"],["8480000158024","Mousse +Proteínas chocolate",100,76,10,5,1.6,"tarrina"],["8402001025235","Pudding +Proteínas",120,78,10,5,1.5,"tarrina"],["8402001052255","Pudding +Proteínas caramelo",120,79,10,6.3,1.5,"tarrina"],["8402001010309","Yogur bebible +Proteínas coco",160,48,6.9,3.8,0.4,"botella"],["8480000211026","Yogur bebible +Proteínas fresa",160,51,7.1,4.5,0.4,"botella"],["8402001010286","Yogur bebible +Proteínas frutos silvestres",160,48,6.9,4.1,0.4,"botella"],["8480000142085","Galletas Digestive avena choco",20,490,7.8,61,23,"galleta"],["8480000140418","Galletas Digestive avena, choco con leche",15,487,6.8,59.8,22.8,"galleta"]];
let MERCA=UNIDADES.map(([code,name,ug,kcal,p,c,f,ul])=>({id:'merca'+code,name:name+' (Mercadona)',ug,ul,unit:'g',kcal,p,c,f,src:'usda',merca:true}));
const envasados=(f,marca)=>fetch(f).then(r=>r.json()).then(L=>{MERCA=MERCA.concat(L.filter(([code])=>!UNIDADES.some(u=>u[0]===String(code))).map(([code,name,ug,kcal,p,c,f])=>({id:'merca'+code,name:name+marca,ug,unit:'g',kcal,p,c,f,src:'usda',merca:true})))}).catch(()=>{});
envasados('mercadona.json',' (Mercadona)');envasados('super.json','');
// platos (una ración) y tomas habituales, calculados con la base
let PLATOS=[],IDEAS=[];
fetch('platos.json').then(r=>r.json()).then(J=>{const por=n=>FRESCOS.find(f=>f.name===n),slug=n=>n.toLowerCase().replace(/[^a-z0-9]+/g,'-');
  PLATOS=J.platos.map(([name,cat,I])=>{const o={id:'plato-'+slug(name),name,cat,unit:'r',src:'usda'};for(const c of['kcal','p','c','f'])o[c]=Math.round(I.reduce((t,[n,g])=>t+(por(n)?.[c]||0)*g/100,0)*10)/10;o.ing=I.flatMap(([n,g])=>por(n)?[[por(n).id,g]]:[]);return o});
  IDEAS=J.tomas.map(([name,cat,I])=>({name,cat,items:I.flatMap(([n,g])=>por(n)?[{id:por(n).id,q:g}]:[])}))}).catch(()=>{});
const findFood=id=>raw.food[id]?{id,...raw.food[id]}:FRESCOS.find(x=>x.id===id)||PLATOS.find(x=>x.id===id)||MERCA.find(x=>x.id===id);
const per=(x,q)=>{const k=x.unit==='g'?q/100:q,o={};for(const c of COLS)o[c]=r1((x[c]||0)*k);return o};
const amount=(q,u)=>u==='g'?`${kg(q)} g`:q===1?'1 ración':`${kg(q)} raciones`;
const logs=d=>Object.entries(raw.log).map(([id,x])=>({id,...x})).filter(x=>x.date===d).sort((a,b)=>a.ts-b.ts);
const total=L=>COLS.reduce((o,c)=>(o[c]=L.reduce((s,x)=>s+(x[c]||0),0),o),{});
const go=v=>{S.f=v;scrollTo(0,0)};
const back=(t='Comida')=>`<button class="link" data-a="cgoback">‹ ${t}</button>`;
const field=(k,label,v,mode='decimal')=>`<div><label for="c-${k}">${label}</label><input id="c-${k}" data-cf="${k}" ${mode?`inputmode="${mode}"`:''} autocomplete="off" value="${esc(v??'')}"></div>`;
// meta cumplida: proteína al 95 % o más y calorías entre el 95 y el 110 % del objetivo
function estadoDia(d){const L=logs(d),m=raw.state['meta-'+d],g=d===today()||!m?goal(d):{kcal:m.gk,p:m.gp};if(!L.length||!g.kcal)return null;
  const t=total(L);return{kcal:t.kcal,p:t.p,gk:g.kcal,gp:g.p,ok:t.p>=g.p*.95&&t.kcal>=g.kcal*.95&&t.kcal<=g.kcal*1.1,visto:m?.visto}}
function anota(d){const e=estadoDia(d);put('state','meta-'+d,e)}
const diasCumplidos=()=>[...new Set(Object.values(raw.log).map(x=>x.date))].filter(d=>estadoDia(d)?.ok).sort();
function racha(){const C=new Set(diasCumplidos());let d=C.has(today())?today():shift(today(),-1),n=0;while(C.has(d)){n++;d=shift(d,-1)}return n}
function celebra(){const e=estadoDia(today());if(!e?.ok||e.visto||document.getElementById('cfiesta'))return;put('state','meta-'+today(),{...e,visto:true});
  const n=racha(),v=document.createElement('div');v.id='cfiesta';v.setAttribute('role','dialog');v.setAttribute('aria-modal','true');v.style.cssText='position:fixed;inset:0;z-index:99;display:grid;place-items:center;padding:24px;background:rgba(0,0,0,.6)';
  v.innerHTML=`<div class="card" style="text-align:center;max-width:320px;width:100%"><p style="font-size:56px;margin:0">🏆</p><h2 style="margin:8px 0">¡Meta cumplida!</h2><p>${r0(e.kcal)} kcal y ${r0(e.p)} g de proteína.</p><p><b>${n>1?`${n} días seguidos`:'Primer día de la racha'}</b></p><button class="go">Seguir</button></div>`;
  v.querySelector('button').onclick=()=>v.remove();document.body.append(v)}
// para el calendario y Progreso
const cumplido=d=>estadoDia(d)?.ok??null;
// lo comido un día, para el calendario
function diaNutri(d){const L=logs(d);if(!L.length)return d===today()?'<h3>Comida</h3><div class="card"><p class="dim">Hoy no has apuntado nada todavía.</p></div>':'';const t=total(L),e=estadoDia(d);
  return`<h3>Comida</h3><div class="card"><p><b>${r0(t.kcal)}${e?` de ${r0(e.gk)}`:''} kcal · ${r0(t.p)}${e?` de ${r0(e.gp)}`:''} g de proteína</b><br><span class="dim">Hidratos ${r0(t.c)} g · Grasa ${r0(t.f)} g${e?.ok?' · ✅ Meta cumplida':''}</span></p></div><div class="list" style="margin-bottom:10px">${L.map(x=>`<div class="it"><b>${esc(x.name)}</b><span class="r">${r0(x.kcal)} kcal</span><span>${amount(x.qty,x.unit)} · ${r0(x.p)} g de proteína</span></div>`).join('')}</div>`}
function resumenNutri(){const l=shift(today(),-wd(today())),F=Array.from({length:7},(_,i)=>shift(l,i)),E=F.map(d=>d>today()?null:estadoDia(d)),H=E.filter(Boolean),tot=diasCumplidos().length;
  const media=k=>r0(H.reduce((a,e)=>a+e[k],0)/H.length);
  return`<div class="card"><h3>Nutrición esta semana</h3><div style="display:grid;grid-template-columns:repeat(7,1fr);text-align:center;gap:4px">${F.map((d,i)=>`<div><span class="dim">${'LMXJVSD'[i]}</span><br><span aria-label="${E[i]?E[i].ok?'cumplido':'sin cumplir':'sin datos'}" style="font-size:20px">${E[i]?E[i].ok?'✅':'◐':'·'}</span></div>`).join('')}</div>
  <p><b>${E.filter(e=>e?.ok).length} de ${H.length}</b> días apuntados con la meta cumplida.${H.length?` Media: ${media('kcal')} kcal y ${media('p')} g de proteína.`:''}</p><p class="dim">Racha: ${racha()} · En total: ${tot} ${tot===1?'día':'días'}.</p></div>`}
function addLog(x,q){const id=uid();put('log',id,{date:date(),ts:x.ts||Date.now(),name:x.name,qty:q,unit:x.unit,food:x.id||null,...(x.items?{items:x.items}:{}),...(x.cat?{slot:x.cat}:{}),...per(x,q)});
  if(x.id&&raw.food[x.id])put('food',x.id,{...raw.food[x.id],used:Date.now(),...(x.unit==='g'?{last:q}:{})});toast(`✓ ${x.name} apuntado`);anota(date());celebra()}

// lo de ayer que aún no está apuntado en d: por toma si la tiene, si no por nombre
const deAyer=d=>{const L=logs(d);return logs(shift(d,-1)).filter(a=>!L.some(x=>SLOT[a.slot]?x.slot===a.slot:x.name===a.name))};
function repetir(d){const P=deAyer(d);if(!P.length)return'';const t=total(P);
  return`<div class="card"><button data-a="cayer" style="width:100%">Repetir lo de ayer</button><p class="dim" style="margin-bottom:0">${P.map(x=>esc(x.name)).join(', ')}. ${r0(t.kcal)} kcal, ${r0(t.p)} g prot.</p></div>`}

// ---------- vista del día
function meter(label,v,goal,u){return`<div style="margin:8px 0 14px"><div class="row sp"><b>${label}</b><span>${r0(v)}${goal?` de ${r0(goal)}`:''} ${u}</span></div>${goal?`<div class="bar" style="margin-top:6px"><i style="width:${Math.min(100,v/goal*100)}%"></i></div>`:''}</div>`}
function avg(end){const v=[];for(let i=0;i<7;i++){const w=raw.body[shift(end,-i)]?.w;if(w)v.push(w)}return{n:v.length,v:v.reduce((a,b)=>a+b,0)/v.length}}
const serie=k=>Object.entries(raw.body).filter(([d,v])=>+v[k]&&d<=today()).sort().map(([d,v])=>[d,+v[k]]);
const dias=(a,b)=>Math.round((new Date(b+'T12:00')-new Date(a+'T12:00'))/864e5);
// cambio por semana: recta ajustada a todas las medidas de la ventana, así un día suelto pesa poco
function ritmo(P){const x=P.map(([d])=>dias(P[0][0],d)),mx=x.reduce((a,b)=>a+b,0)/x.length,my=P.reduce((a,p)=>a+p[1],0)/P.length;
  const den=x.reduce((a,v)=>a+(v-mx)**2,0);return den?x.reduce((a,v,i)=>a+(v-mx)*(P[i][1]-my),0)/den*7:0}
// margen de peso por semana (% del peso) que se busca en cada fase. Criterio propio, orientativo
function margen(f=''){return/vol/i.test(f)?[.1,.5]:/mini/i.test(f)?[-1,-.5]:/d[eé]f/i.test(f)?[-1,-.25]:[-.25,.25]}
function advice(){const P=serie('w').filter(([d])=>d>=shift(today(),-27));
  if(P.length<4||dias(P[0][0],P.at(-1)[0])<13)return{d:0,falta:true,text:'Para proponerte cambios necesito al menos 4 pesajes repartidos en dos semanas o más.'};
  const fase=nutri().fase||'Recomposición',media=P.reduce((a,p)=>a+p[1],0)/P.length,kgs=ritmo(P),pct=kgs/media*100,[lo,hi]=margen(fase);
  const C_=serie('waist').filter(([d])=>d>=shift(today(),-41)),dw=C_.length>1&&dias(C_[0][0],C_.at(-1)[0])>=13?C_.at(-1)[1]-C_[0][1]:null;
  const tope=/vol/i.test(fase)?2:1,cintura=dw!=null&&dw>=tope&&!/d[eé]f|mini/i.test(fase);
  const d=cintura||pct>hi?-150:pct<lo?150:0;
  const peso=Math.abs(kgs)<.05?'Tu peso se mantiene':`Tu peso ${kgs>0?'sube':'baja'} ${kg(Math.round(Math.abs(kgs)*100)/100)} kg por semana`;
  const cin=dw==null?'':dw===0?' y la cintura sigue igual':` y la cintura ha ${dw>0?'subido':'bajado'} ${kg(r1(Math.abs(dw)))} cm`;
  const fin=cintura?'La cintura sube demasiado: propongo bajar 150 kcal.':d<0?`Es más de lo que busca ${fase}: propongo bajar 150 kcal.`:d>0?`Es menos de lo que busca ${fase}: propongo subir 150 kcal.`:`Va como busca ${fase}: sigue igual.`;
  return{d,text:`${peso}${cin}. ${fin}`}}
// gráfica de una medida: puntos de cada día y, para el peso, la media de 7 días
function grafica(nombre,u,P,media){if(!P.length)return`<p class="dim">${nombre}: aún sin medidas.</p>`;
  const M=media?P.map(([d])=>{const v=P.filter(([e])=>e<=d&&dias(e,d)<7);return[d,v.reduce((a,p)=>a+p[1],0)/v.length]}):P,
    ult=M.at(-1)[1],cab=`<div class="row sp"><b>${nombre}</b><span><b>${kg(r1(ult))} ${u}</b>${media?' <span class="dim">media 7 días</span>':''}</span></div>`;
  if(P.length<2)return cab+'<p class="dim">Con dos medidas aparece la gráfica.</p>';
  const V=P.map(p=>p[1]),lo=Math.floor(Math.min(...V)-.5),hi=Math.ceil(Math.max(...V)+.5),n=dias(P[0][0],P.at(-1)[0])||1,
    X=d=>6+dias(P[0][0],d)/n*262,Y=v=>8+(hi-v)/(hi-lo)*74,linea=M.map(([d,v])=>`${X(d).toFixed(1)},${Y(v).toFixed(1)}`).join(' ');
  return`${cab}<svg viewBox="0 0 300 108" style="width:100%;display:block;margin:6px 0 14px" role="img" aria-label="${nombre}: de ${kg(r1(M[0][1]))} a ${kg(r1(ult))} ${u}">
    ${[hi,lo].map(v=>`<line x1="6" x2="268" y1="${Y(v)}" y2="${Y(v)}" stroke="var(--line)" stroke-width="1"/><text x="300" y="${Y(v)+4}" text-anchor="end" font-size="11" fill="var(--dim)">${v}</text>`).join('')}
    ${media?P.map(([d,v])=>`<circle cx="${X(d).toFixed(1)}" cy="${Y(v).toFixed(1)}" r="2.5" fill="var(--dim)" opacity=".55"><title>${fd(d)}: ${kg(v)} ${u}</title></circle>`).join(''):''}
    <polyline fill="none" stroke="var(--act)" stroke-width="2.5" stroke-linejoin="round" points="${linea}"/>
    ${media?'':P.map(([d,v])=>`<circle cx="${X(d).toFixed(1)}" cy="${Y(v).toFixed(1)}" r="4" fill="var(--act)" stroke="var(--card)" stroke-width="2"><title>${fd(d)}: ${kg(v)} ${u}</title></circle>`).join('')}
    <text x="6" y="104" font-size="11" fill="var(--dim)">${fd(P[0][0])}</text><text x="268" y="104" font-size="11" text-anchor="end" fill="var(--dim)">${fd(P.at(-1)[0])}</text></svg>`}
// cuándo llegas a tu meta de peso si sigues al ritmo de las últimas cuatro semanas
function fechaMeta(){const meta=Object.entries(raw.state).filter(([k,v])=>k.startsWith('objetivo-')&&v.tipo==='peso').map(([k,v])=>v).sort((a,b)=>a.desde<b.desde?-1:1).at(-1),W=serie('w');
  if(!meta)return`<p><button class="link" data-a="qir" data-v="meta">Poner mi peso objetivo para ver cuándo llego</button></p>`;
  const P=W.filter(([d])=>d>=shift(today(),-27)),cab=`<b>Objetivo ${kg(meta.obj)} kg.</b>`,sube=meta.obj>meta.ini;
  const u=W.slice(-7).filter(([d])=>dias(d,W.at(-1)[0])<7),ahora=u.length?u.reduce((a,p)=>a+p[1],0)/u.length:null;
  if(ahora!=null&&(sube?ahora>=meta.obj:ahora<=meta.obj))return`<p>${cab} Ya has llegado.</p>`;
  if(P.length<4||dias(P[0][0],P.at(-1)[0])<13)return`<p>${cab} Con 4 pesajes repartidos en dos semanas te digo cuándo llegas.</p>`;
  const v=ritmo(P),sem=(meta.obj-ahora)/v;
  if(Math.abs(v)<.05||sem<0)return`<p>${cab} Al ritmo de estas semanas no llegas: tu peso ${Math.abs(v)<.05?'se mantiene':'va en la otra dirección'}.</p>`;
  if(sem>104)return`<p>${cab} Al ritmo de estas semanas tardarías más de dos años.</p>`;
  const f=shift(today(),Math.round(sem*7)),n=Math.max(1,Math.round(sem));
  return`<p>${cab} A este ritmo, hacia el <b>${new Date(f+'T12:00').toLocaleDateString('es-ES',{day:'numeric',month:'long',year:'numeric'})}</b> (unas ${n} ${n>1?'semanas':'semana'}).</p>`}
// tarjeta de Progreso, Cuerpo: tendencia de los últimos 90 días y qué hacer con las calorías
function tendencia(){const g=nutri(),desde=shift(today(),-89),W=serie('w').filter(([d])=>d>=desde),C_=serie('waist').filter(([d])=>d>=desde),a=advice(),
    reciente=g.adj&&shift(g.adj,14)>today();
  let m='';
  if(a.falta)m=`<p class="dim">${a.text}</p>`;
  else if(!g.kcal)m=`<p>${a.text}</p><p class="dim">Pon tus objetivos en Comida para poder cambiar las calorías desde aquí.</p>`;
  else if(a.d&&!reciente)m=`<p>${a.text}</p><button class="go" data-a="cadj" data-v="${a.d}">Cambiar a ${g.kcal+a.d} kcal</button><p style="margin-bottom:0"><button class="link" data-a="cadj" data-v="0">Dejarlo en ${g.kcal} kcal</button></p>`;
  else m=`<p>${a.d?a.text.replace(/ Es (más|menos)[^.]*\.| La cintura sube demasiado[^.]*\./,''):a.text}</p>${reciente?`<p class="dim">Objetivo de ${g.kcal} kcal revisado el ${fd(g.adj)}. Vuelvo a proponer a partir del ${fd(shift(g.adj,14))}.</p>`:''}`;
  return`<div class="card"><h3>Tendencia y calorías</h3>${grafica('Peso','kg',W,true)}${grafica('Cintura','cm',C_,false)}${m}${fechaMeta()}</div>`}
function cuerpo(){const d=date(),x=raw.body[d]||{},a=avg(d),
  pts=Object.entries(raw.body).filter(([k,v])=>v.w&&k<=d&&k>shift(d,-60)).sort().map(([k,v])=>v.w);
  let svg='';if(pts.length>1){const lo=Math.min(...pts),hi=Math.max(...pts),s=hi-lo||1;
    svg=`<svg viewBox="0 0 300 70" style="width:100%;margin-top:10px" role="img" aria-label="Peso de los últimos 60 días"><polyline fill="none" stroke="var(--act)" stroke-width="3" points="${pts.map((v,i)=>`${4+i*292/(pts.length-1)},${62-(v-lo)/s*54}`).join(' ')}"/></svg>`}
  return`<h2>Peso y cintura</h2><div class="card"><div class="g3" style="grid-template-columns:1fr 1fr">${field('bw','Peso (kg)',x.w?kg(x.w):'')}${field('bc','Cintura (cm)',x.waist?kg(x.waist):'')}</div>
    <p><button data-a="cbody">Guardar medidas</button></p>${a.n?`<p>Media de 7 días: <b>${kg(r1(a.v))} kg</b> <span class="dim">(${a.n} ${a.n>1?'pesajes':'pesaje'})</span></p>`:'<p class="dim">Pésate en ayunas varios días a la semana. Importa la media, no un día suelto.</p>'}${svg}</div>`}
function anillos(t,g){const arco=(r,v,m,col)=>{const L=2*Math.PI*r;return`<circle cx="110" cy="110" r="${r}" fill="none" style="stroke:var(--soft)" stroke-width="18"/>${v>0?`<circle cx="110" cy="110" r="${r}" fill="none" stroke="${col}" stroke-width="18" stroke-linecap="round" stroke-dasharray="${Math.min(1,v/m)*L} ${L}" transform="rotate(-90 110 110)"/>`:''}`},q=g.kcal-t.kcal;
  return`<svg class="anillos" viewBox="0 0 220 220" role="img" aria-label="Calorías ${r0(t.kcal)} de ${g.kcal}, proteína ${r0(t.p)} de ${g.p} gramos">${arco(96,t.kcal,g.kcal,'#3d6bff')}${g.p?arco(72,t.p,g.p,'#ffc23d'):''}<text class="n" x="110" y="116" text-anchor="middle">${r0(Math.abs(q))}</text><text class="t" x="110" y="138" text-anchor="middle">${q>=0?'kcal te faltan':'kcal de más'}</text></svg>
  <div class="ley"><span><i style="background:#3d6bff"></i>Calorías ${r0(t.kcal)} de ${r0(g.kcal)}</span><span><i style="background:#ffc23d"></i>Proteína ${r0(t.p)} de ${r0(g.p)} g</span></div>`}
// plegables: lo secundario se abre solo si lo pides
const mas=(k,t,c)=>`<details class="plegable" data-mas="${k}"${S.mas===k?' open':''}><summary>${t}</summary><div>${c}</div></details>`;
const ICO=d=>`<svg viewBox="0 0 24 24" aria-hidden="true">${d}</svg>`,
  MASI=ICO('<path d="M12 5v14M5 12h14"/>'),CAMBIO=ICO('<path d="M16 3l4 4-4 4M20 7H4M8 21l-4-4 4-4M4 17h16"/>'),QUITA=ICO('<path d="M18 6 6 18M6 6l12 12"/>'),HECHO=ICO('<path d="M20 6 9 17l-5-5"/>');
function resumen(t,g){if(!g.kcal)return`<div class="resumen"><p>Pon tus objetivos y verás aquí lo que te falta cada día.</p><button class="go" data-a="cgogoal">Poner mis objetivos</button></div>`;
  const q=g.kcal-t.kcal,barra=(n,v,m,u,cls)=>`<div class="macro ${cls}"><div class="row sp"><span>${n}</span><span><b>${r0(v)}</b> de ${r0(m)} ${u}</span></div><div class="bar"><i style="width:${m?Math.min(100,v/m*100):0}%"></i></div></div>`;
  return`<div class="resumen"><p class="falta"><b>${r0(Math.abs(q))}</b> ${q>=0?'kcal te quedan':'kcal de más'}</p>${barra('Calorías',t.kcal,g.kcal,'kcal','')}${g.p?barra('Proteína',t.p,g.p,'g','prot'):''}<p class="dim">Hidratos ${r0(t.c)} g, grasa ${r0(t.f)} g</p></div>`}
// una fila por comida: hecha, planeada o apuntada aparte
function filaHecha(x){return`<div class="comida hecha"><span class="marca">${HECHO}</span><button class="que" data-a="ceditar" data-v="${esc(x.id)}" aria-label="Cambiar cantidades de ${esc(x.name)}"><small>${SLOT[x.slot]?hueco(x.slot,x.date):'Además'}</small><b>${esc(x.name)}</b><span>${r0(x.kcal)} kcal, ${r0(x.p)} g prot</span></button>
  ${S.del===x.id?`<button class="link bad" data-a="cdel" data-v="${esc(x.id)}">¿Quitar?</button>`:`<button class="redondo" data-a="cdel" data-v="${esc(x.id)}" aria-label="Quitar ${esc(x.name)}">${QUITA}</button>`}</div>`}
function filaPlan(d,k,apuntar){const e=menu(d)[k],x=e&&raw.food[e.id];if(!x)return'';const sobra=x.n>1&&seguidos(d,k,e.id)>0;
  return`<div class="comida"><button class="que" data-a="cprec" data-v="${k}"><small>${hueco(k,d)}</small><b>${esc(x.name)}</b><span>${r0(e.q*x.kcal)} kcal, ${r0(e.q*x.p)} g prot${e.q!==1?`, ${amount(e.q,'r')}`:''}${sobra?', ya cocinado':''}</span></button>
  <button class="redondo" data-a="cgocambio" data-v="${k}" aria-label="Cambiar ${esc(x.name)}">${CAMBIO}</button>${apuntar?`<button class="redondo si" data-a="cplog" data-v="${k}" aria-label="Apuntar ${esc(x.name)}">${MASI}</button>`:''}</div>`}
function comidasDelDia(d,L){const filas=Object.keys(SLOT).map(k=>{const h=L.filter(x=>x.slot===k);return h.length?h.map(filaHecha).join(''):filaPlan(d,k,true)}).join('')+L.filter(x=>!SLOT[x.slot]).map(filaHecha).join('');
  return filas?`<div class="comidas">${filas}</div>`:''}
// solo informa: el objetivo ya cuenta con que entrenas
const gastoEntreno=d=>{const x=raw.state['entreno-'+d];return x?`<p class="dim">Entrenando: ${r0(x.neto)} kcal según tu reloj (${r0(x.total)} en total, ${r0(x.min)} min). No cambian tu objetivo.</p>`:''};
function dia(){if(date()===today()&&!raw.state['menu-'+today()]&&nutri().fase)generar(today());
  const d=date(),L=logs(d),t=total(L),g=goal(d),base=nutri(),tipo=tipoDia(d),hayPlan=Object.keys(menu(d)).length;
  const h=tabs('dia')+`<div class="top"><h1>Comida</h1><div class="fecha"><button class="redondo" data-a="cday" data-v="-1" aria-label="Día anterior">‹</button><b>${d===today()?'Hoy':fd(d)}</b><button class="redondo" data-a="cday" data-v="1" aria-label="Día siguiente" ${d>=today()?'disabled':''}>›</button></div></div>`;
  let m=resumen(t,g)+gastoEntreno(d)+comidasDelDia(d,L);
  if(!hayPlan)m+=sugerencias(d,L);
  m+=repetir(d);
  m+=`<button class="go" data-a="cgoadd">Añadir ${L.length||hayPlan?'otra cosa':'comida'}</button>`;
  const noche=dormir(d,L,t,g);
  if(noche)m+=estadoDia(d)?.ok||t.kcal>g.kcal*1.1?noche:mas('noche',faltanMin()<=240?'Antes de dormir':'Cómo llegar a tu objetivo',noche);
  if(g.kcal&&d===today()&&(!base.adj||shift(base.adj,14)<=d)){const a=advice();if(a.d)m+=`<div class="note"><p><b>Revisión de objetivos.</b> ${a.text}</p><div class="row"><button data-a="cadj" data-v="${a.d}">Pasar a ${g.kcal+a.d} kcal</button><button data-a="cadj" data-v="0">Dejar ${g.kcal}</button></div></div>`}
  m+=mas('tipo',`Tipo de día: ${TIPO[tipo].toLowerCase()}`,`<div class="opt" role="group" aria-label="Tipo de día">${Object.entries(TIPO).map(([k,n])=>`<button data-a="ctipo" data-v="${k}" aria-pressed="${tipo===k}">${n}</button>`).join('')}</div>${extra(d)?`<p class="dim">${extra(d)>0?'100 kcal más por ser día de entreno':'150 kcal menos por ser descanso'}.</p>`:''}`);
  m+=mas('supl','Suplementos',suplementos(d));
  m+=`<div class="enlaces"><button data-a="cgoplan">Preparar mañana</button><button data-a="cgogoal">Objetivos</button><button data-a="qir" data-v="medidas">Peso y cintura</button></div>`;
  return[h,m]}

// ---------- antes de dormir: qué tomar para llegar, según el tiempo que queda
// [nombre, ingredientes [nombre,g,kcal,p,c,f por 100], lleva cacao]
const I={leche:['leche semidesnatada',50,3.3,4.8,1.6],whey:['whey',390,76,8,6],avena:['avena',379,13.2,67.7,6.5],platano:['plátano',89,1.1,23,.3],skyr:['skyr',63,11,4,.2],
  miel:['miel',304,.3,82,0],choco:['chocolate 85%',600,9,36,46],cacao:['cacao puro',228,20,58,14],nueces:['nueces',654,15,14,65],pan:['pan integral',252,13,44,3.5],pavo:['fiambre de pavo',100,20,3,3],aceite:['aceite de oliva',884,0,0,100],batido:['queso fresco batido 0%',46,8,3.5,.1]};
const TOMAS=[['Batido gainer casero',[['leche',300],['whey',25],['avena',60],['platano',120]]],['Batido de avena y cacao',[['leche',250],['whey',25],['avena',40],['cacao',8]],1],
  ['Skyr con avena, miel y chocolate',[['skyr',200],['avena',30],['miel',15],['choco',20]],1],['Skyr con plátano y nueces',[['skyr',200],['platano',120],['nueces',20]]],
  ['Tostada de pavo',[['pan',70],['pavo',60],['aceite',5]]],['Vaso de leche con whey',[['leche',250],['whey',25]]],['Queso fresco batido con miel',[['batido',250],['miel',10]]],['Skyr solo',[['skyr',200]]]];
const macros=t=>t[1].reduce((o,[k,g])=>{const i=I[k];COLS.forEach((c,n)=>o[c]+=i[n+1]*g/100);return o},{kcal:0,p:0,c:0,f:0});
const dormirA=()=>raw.state.dormir?.h||'22:30';
function faltanMin(){const n=new Date(),[h,m]=dormirA().split(':').map(Number),b=new Date(n);b.setHours(h,m,0,0);if(h<12&&n.getHours()>=12)b.setDate(b.getDate()+1);return Math.round((b-n)/6e4)}
const CORTO={leche:'leche',whey:'whey',avena:'avena',platano:'plátano',skyr:'skyr',miel:'miel',choco:'chocolate',cacao:'cacao',nueces:'nueces',pan:'pan integral',pavo:'pavo',aceite:'aceite',batido:'queso batido'};
// las mejores tomas para un hueco de M kcal y P g de proteína
function tomas(M,P,tope,n,cacao){const obj=Math.max(150,Math.min(M,tope));
  return TOMAS.map((o,i)=>{if(o[2]&&!cacao)return null;const b=macros(o);let best;for(const q of[.75,1,1.25,1.5]){const k=q*b.kcal;if(k>Math.min(tope,obj+120))continue;
    const v=Math.abs(k-obj)/obj+Math.max(0,P-q*b.p)/Math.max(P,20)*.7;if(!best||v<best.v)best={i,q,v,o,k,p:q*b.p}}return best}).filter(Boolean).sort((a,b)=>a.v-b.v).slice(0,n)}
const filaToma=a=>`<div class="comida"><div class="que"><b>${a.o[0]}</b><span>${r0(a.k)} kcal, ${r0(a.p)} g prot</span><span>${a.o[1].map(([k,g])=>`${Math.round(g*a.q/5)*5} g ${CORTO[k]}`).join(' · ')}</span></div><button class="redondo si" data-a="ctomar" data-v="${a.i}:${a.q}" aria-label="Ver cantidades y apuntar ${a.o[0]}">${MASI}</button></div>`;
// comidas del plan que aún no has apuntado
const pendientes=(d,L,claves)=>claves.map(k=>{const e=menu(d)[k],x=e&&raw.food[e.id];return x&&!L.some(l=>l.slot===k)?{k,x,kcal:e.q*x.kcal,p:e.q*x.p}:null}).filter(Boolean);
const lista=a=>a.length>1?`${a.slice(0,-1).join(', ')} y ${a.at(-1)}`:a[0];
function dormir(d,L,t,g){if(d!==today()||!g.kcal)return'';const min=faltanMin(),R=g.kcal-t.kcal,Rp=Math.max(0,g.p-t.p);
  if(estadoDia(d)?.ok)return`<div class="card"><p><b>✅ Meta de hoy cumplida.</b> Racha: ${racha()} ${racha()===1?'día':'días'}.</p></div>`;
  if(t.kcal>g.kcal*1.1)return`<div class="card"><p><b>Hoy te has pasado unas ${r0(-R)} kcal.</b> Mañana sigue el plan normal.</p></div>`;
  const noche=min<=240,plan=pendientes(d,L,noche?['otr','cen']:Object.keys(SLOT)),M=R-plan.reduce((a,x)=>a+x.kcal,0),P=Math.max(0,Rp-plan.reduce((a,x)=>a+x.p,0));
  const horas=min>=60?`${Math.floor(min/60)} h ${min%60?`${min%60} min`:''}`:`${min} min`;
  let m='',filas=[];
  if(min<=0)m=`<p class="aviso"><b>Ya es tu hora de dormir.</b> Un día por debajo no cambia nada.</p>`;
  else{
    const nombres=lista(plan.map(x=>x.k==='des'?hueco('des',d).toLowerCase():SLOT[x.k][0].toLowerCase()));
    const cabeza=noche?`Quedan ${horas} para dormir.`:'';
    if(R<150&&Rp<20)m=`<p><b>${cabeza}</b> Vas prácticamente en la meta.</p>`;
    else if(plan.length&&M<150&&P<20)m=`<p><b>${cabeza}</b> Con ${noche?'':'lo planificado: '}${nombres} llegas a tu objetivo. No añadas nada más.</p>`;
    else{m=`<p><b>${cabeza}</b> ${plan.length?`Con ${nombres} te ${M>=0?'faltarán':'sobrarán'} <b>${r0(Math.abs(M))} kcal</b>${P>=1?` y ${r0(P)} g de proteína`:''}.`:`Te faltan <b>${r0(Math.max(0,R))} kcal</b> y ${r0(Rp)} g de proteína.`}</p>`;
      const tope=min<60?250:min<150?450:700;
      filas=tomas(Math.max(M,0),P,tope,noche?3:2,min>=180);
      if(noche&&min<60)m+='<p class="dim">Falta poco: algo ligero.</p>';
      if(filas.length){m+=`<p class="dim">${noche?'Elige una:':'Para completar, una de estas:'}</p>`+filas.map(filaToma).join('');
        if(noche&&M-filas[0].k>250)m+='<p class="dim">Aun así quedarás por debajo. No te llenes antes de dormir.</p>';
        if(filas.some(a=>a.o[2]))m+='<p class="dim">El cacao y el chocolate llevan algo de cafeína.</p>'}}}
  return`<div class="card">${m}<div class="row sp"><label for="c-dormir" style="margin:0">Me acuesto a las</label><input id="c-dormir" type="time" data-cdormir value="${esc(dormirA())}" style="width:auto"></div></div>`}

// ---------- añadir: tocar +, ver el plato y apuntar
const TOMA={'':'Algo suelto',pre:'Antes de entrenar',des:'Desayuno',alm:'Comida',otr:'Merienda',cen:'Cena'};
const corto=n=>n.replace(/\s*\(.*?\)/g,'');
const HABITUAL=['Plátano','Huevo','Leche semidesnatada','Yogur griego natural','Manzana','Pan integral'];
const racion=x=>x.unit==='g'?Math.round(x.last||x.ug||100):1;
// cada línea del plato es un alimento de la base (id) o un ingrediente suelto (x)
const de=a=>a.x||findFood(a.id);
const parte=a=>{const x=de(a);return x?per(x,N(a.q)):per({unit:'r'},0)};
const conPartes=x=>x?.ing?.length&&x.ing.every(i=>Array.isArray(i)||(i.name&&i.kcal!=null&&N(i.g)>0));
// un plato de q raciones, separado en sus ingredientes para cambiar los gramos
const partes=(x,q)=>x.ing.map(i=>Array.isArray(i)?{id:i[0],q:String(r0(i[1]*q))}:{x:{name:i.name,unit:'g',kcal:i.kcal,p:i.p,c:i.c,f:i.f},q:String(r0(N(i.g)/(x.n||1)*q))});
function ajustar(items,nombre,slot){go({v:'add',qty:1,items,nombre,slot})}
const hora=()=>{const h=new Date().getHours();return h<11?'des':h<17?'alm':h<20?'otr':'cen'};
const cesta=()=>S.f.items||(S.f.items=[]);
const cuenta=()=>S.f.slot??(cesta().length>1?hora():'');
// lo que más apuntas en los últimos 30 días, tomas de varios alimentos incluidas
function deSiempre(){const desde=Date.now()-30*864e5,M=new Map();
  for(const l of Object.values(raw.log||{})){if(!l||!(l.ts>desde))continue;
    const k=l.items?'t:'+l.items.map(i=>i.id||i.x.name).join():l.food;if(!k)continue;
    const o=M.get(k)||{n:0,ts:0};o.n++;if(l.ts>o.ts){o.ts=l.ts;o.l=l}M.set(k,o)}
  const R=[...M.values()].sort((a,b)=>b.n-a.n||b.ts-a.ts).flatMap(o=>{const l=o.l;
    if(l.items){const I=l.items.filter(de);return I.length?[{items:I,name:l.name,ts:l.ts}]:[]}
    const x=findFood(l.food);return x?[{id:x.id,q:l.qty}]:[]}).slice(0,8);
  for(const n of HABITUAL){if(R.length>=6)break;const x=FRESCOS.find(f=>f.name===n);if(x&&!R.some(r=>r.id===x.id))R.push({id:x.id,q:racion(x)})}
  return R}
const fila=(a,v,nombre,sub)=>`<div class="comida"><button class="que" data-a="${a}" data-v="${esc(v)}"><b>${esc(nombre)}</b><span>${sub}</span></button><button class="redondo si" data-a="${a}" data-v="${esc(v)}" aria-label="Añadir ${esc(nombre)}">${MASI}</button></div>`;
const unidades=(x,q)=>{const n=r1(q/x.ug);return`${kg(n)} ${x.ul}${n>1?'s':''} (${kg(q)} g)`};
const filaAlimento=(x,q)=>fila('ctadd',x.id+'|'+q,x.name,`${x.unit!=='g'?amount(q,'r'):x.ul?unidades(x,q):`${kg(q)} g`}, ${r0(per(x,q).kcal)} kcal, ${r0(per(x,q).p)} g prot`);
const enLista=h=>h?`<div class="comidas">${h}</div>`:'';
const frase=q=>/\d|,|\sy\s/.test(q);
const ideas=()=>IDEAS.filter(t=>t.items.length);
const filaIdea=t=>fila('cttoma',t.name,t.name,`Combinación, ${r0(total(t.items.map(parte)).kcal)} kcal, ${r0(total(t.items.map(parte)).p)} g prot`);
function sugeridos(){const F=S.f,q=(F.q||'').trim();
  if(F.edit||F.todos||F.cat)return results();
  if(!q)return`<h2>Lo de siempre</h2>`+enLista(deSiempre().map((r,i)=>r.items?fila('ctrep',i,r.name,`Toma guardada, ${r0(total(r.items.map(parte)).kcal)} kcal`):filaAlimento(findFood(r.id),r.q)).join(''));
  let h='';
  if(frase(q)){const L=leer(q),si=L.filter(a=>a.x),no=L.filter(a=>!a.x);
    if(si.length)h+=`<div class="card"><p style="margin-top:0">${si.map(a=>`${esc(corto(a.x.name))} <span class="dim">${a.x.unit==='g'?`${kg(a.g)} g`:amount(a.q,'r')}</span>`).join('<br>')}</p>${no.length?`<p class="dim">No conozco: ${no.map(a=>esc(a.nombre)).join(', ')}</p>`:''}<button class="go" data-a="ctfrase">Poner ${si.length>1?'todo':'esto'}</button></div>`}
  const w=palabras(q),nota=x=>{const a=llano(x.name);return w.filter(t=>a.includes(t)).length+(a.startsWith(w[0])?.5:0)};
  const L=matches().sort((a,b)=>nota(b)-nota(a)).slice(0,12),I=ideas().filter(t=>w.length&&w.every(p=>llano(t.name).includes(p))).slice(0,4);
  if(L.length||I.length)h+=enLista(L.map(x=>filaAlimento(x,racion(x))).join('')+I.map(filaIdea).join(''));
  if(!h)h='<p class="dim">No lo encuentro.</p>';
  return h+(frase(q)?'':`<p><button class="link" data-a="cnuevo" data-v="${esc(q)}">No está: crearlo con su etiqueta</button></p>`)}
function totalCesta(){const T=total(cesta().map(parte));return`${S.f.reemplaza?'Guardar':'Apuntar'} ${r0(T.kcal)} kcal, ${r0(T.p)} g prot`}
function plato(){const I=cesta();if(!I.length)return'';const c=cuenta();
  return`<div class="list" style="margin-top:12px">${I.map((a,i)=>{const x=de(a);if(!x)return'';return`<div class="ingr"><b>${esc(x.name)}</b><button class="redondo" data-a="ctdel" data-v="${i}" aria-label="Quitar ${esc(x.name)}">${QUITA}</button><input data-ctg="${i}" inputmode="decimal" aria-label="Cantidad de ${esc(x.name)}" value="${esc(a.q)}"><span class="dim">${x.unit!=='g'?'raciones':x.ul?`gramos, 1 ${x.ul} = ${kg(x.ug)}`:'gramos'}</span>${conPartes(x)?`<button class="link" data-a="ctpartes" data-v="${i}">Cambiar ingredientes</button>`:''}</div>`}).join('')}</div>
  <button class="go" data-a="ctapunta" id="cttot" style="margin:12px 0 8px">${totalCesta()}</button>
  <label class="dim" for="c-slot" style="margin-top:4px">Cuenta como</label><select id="c-slot" data-ctslot>${Object.entries(TOMA).map(([k,n])=>`<option value="${k}"${c===k?' selected':''}>${n}</option>`).join('')}</select>${S.f.err?`<p class="bad" role="alert">${S.f.err}</p>`:''}`}
function meter1(id,q){const I=cesta(),ya=I.find(a=>a.id===id),x=findFood(id);if(!x)return;
  if(ya)ya.q=String(r1(N(ya.q)+(x.unit==='g'?x.ug||N(q):N(q))));else I.push({id,q:String(q)})}

// ---------- escribir lo que has comido
const llano=t=>String(t).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');
const palabras=t=>llano(t).replace(/[^a-z0-9ñ% ]/g,' ').split(/\s+/).filter(w=>w&&!/^(de|del|la|el|las|los|al|a|en)$/.test(w)).map(w=>w.length>3?w.replace(/(?<=[lrndz])es$|s$/,''):w);
// palabras que no cambian de qué alimento se trata
const RELLENO=new Set(palabras('congelado congelados mercadona hacendado plancha horno asado crudo natural fresco poco pequeño mediano grande maduro entero hervido cocido cocinado escurrido lata virgen extra blanco rojo verde'));
function buscar(nombre){const w=palabras(nombre),W=new Set(w);if(!w.length)return null;let mejor=null;
  const elegidoAntes=raw.state.alias?.[w.join(' ')];if(elegidoAntes&&findFood(elegidoAntes))return findFood(elegidoAntes);
  for(const x of[...FOODS(),...FRESCOS,...PLATOS,...MERCA]){for(const n of[x.name.replace(/\(.*?\)/g,''),x.name,...(x.al||[])]){const a=palabras(n);if(!a.length||!a.every(t=>W.has(t)))continue;
      const sobran=w.filter(t=>!a.includes(t));if(sobran.length&&(x.unit!=='g'||!sobran.every(t=>RELLENO.has(t))))continue;
      const v=a.length*10-sobran.length+(x.merca?-2:x.src==='usda'?0:1);if(!mejor||v>mejor.v)mejor={x,v}}}
  return mejor?.x||null}
const CIFRA={un:1,una:1,uno:1,medio:.5,media:.5,dos:2,tres:3,cuatro:4,cinco:5,seis:6};
const MEDIDA=[[/^(kg|kilos?)$/,1000],[/^(g|gr|grs|gramos?)$/,1],[/^ml$/,1],[/^cl$/,10],[/^(l|litros?)$/,1000],[/^(cucharadas?|cdas?)$/,15],[/^(cucharaditas?|cdtas?)$/,5],[/^lonchas?$/,20],[/^(rebanadas?|rodajas?)$/,35],[/^vasos?$/,250],[/^tazas?$/,240],[/^(cacitos?|scoops?|cazos?)$/,30],[/^puñados?$/,30],[/^(onzas?|tarrinas?|botellas?|galletas?|latas?|unidad|unidades|piezas?|raciones|racion|ración)$/,0]];
const NUM='(\\d+\\/\\d+|\\d+(?:[.,]\\d+)?|(?:un|una|uno|medio|media|dos|tres|cuatro|cinco|seis)(?![a-zñáéíóú]))';
const valor=v=>v in CIFRA?CIFRA[v]:v.includes('/')?v.split('/')[0]/v.split('/')[1]:parseFloat(v.replace(',','.'));
function leer(texto){return String(texto||'').toLowerCase().split(/\n|;|\+|,(?!\d)|\.(?!\d)|\s+y\s+|\s+con\s+(?!gas)/).map(t=>t.trim()).filter(Boolean).map(t=>{
  let cant=null,med=null,nombre=t,m=t.match(new RegExp('^'+NUM+'\\s*(.*)$'));
  if(m){cant=valor(m[1]);nombre=m[2]}else if((m=t.match(/^(.*?)\s+(\d+(?:[.,]\d+)?)\s*(kg|g|gr|gramos|ml)$/))){nombre=m[1];cant=valor(m[2]);med=m[3]}
  if(!med){const p=nombre.split(/\s+/),u=p[0];if(MEDIDA.some(([r])=>r.test(u))){med=u;nombre=p.slice(1).join(' ')}}
  nombre=nombre.replace(/^de\s+/,'');
  let x=buscar(nombre);if(med&&/^lonchas?$/.test(med)&&/pavo/.test(nombre))x=FRESCOS.find(f=>f.name==='Fiambre de pavo');
  if(!x)return{t,nombre:nombre||t};
  if(x.unit!=='g')return{t,x,q:cant??1};
  const por=med?MEDIDA.find(([r])=>r.test(med))[1]:0,ud=x.ug||100;let g=(cant??1)*(por||ud);
  if(/^(cucharadas?|cdas?)$/.test(med)&&/aceite/.test(llano(x.name)))g=(cant??1)*10;
  return{t,x,g:Math.round(g),supuesto:cant==null}})}
const linea=a=>a.x.unit==='g'?per(a.x,a.g):per(a.x,a.q);
function parecidos(nombre){const w=palabras(nombre).filter(t=>t.length>2);if(!w.length)return[];
  return[...FOODS(),...FRESCOS,...PLATOS,...MERCA].map(x=>{const a=palabras([x.name,...(x.al||[])].join(' '));return{x,v:w.filter(t=>a.some(p=>p===t||(t.length>5&&p.startsWith(t.slice(0,6))))).length}}).filter(o=>o.v).sort((a,b)=>b.v-a.v||!!a.x.merca-!!b.x.merca||(a.x.merca?0:a.x.name.length-b.x.name.length)).slice(0,5).map(o=>o.x)}
function entendido(){const L=leer(S.f.d.txt);if(!L.length)return'';const T=total(L.filter(a=>a.x).map(linea));
  return`<div class="list">${L.map(a=>a.x?`<div class="it"><b>${esc(a.x.name)}</b><span class="r">${r0(linea(a).kcal)} kcal</span><span>${a.x.unit==='g'?`${kg(a.g)} g`:amount(a.q,'r')}${a.supuesto?' (cantidad supuesta)':''} · ${r0(linea(a).p)} g de proteína</span></div>`:`<div class="it"><b>No conozco «${esc(a.nombre)}»</b><button class="link" data-a="cnuevo" data-v="${esc(a.nombre)}">Crearlo</button><span>No cuenta todavía. ${parecidos(a.nombre).length?'Toca si es uno de estos:':'Créalo con su etiqueta.'}</span></div>${parecidos(a.nombre).map(x=>`<button class="it" data-a="calias" data-v="${esc(x.id)}|${esc(a.nombre)}"><b>${esc(x.name)}</b><span class="r">Es este</span></button>`).join('')}`).join('')}</div><p><b>Total: ${r0(T.kcal)} kcal · ${r0(T.p)} g de proteína</b><br><span class="dim">Hidratos ${r0(T.c)} g · Grasa ${r0(T.f)} g</span></p>`}
function escribir(){const d=S.f.d;return[back('Volver')+'<h1>Escribe lo que has comido</h1>',`<div class="card"><label for="c-txt" style="margin-top:0">Alimentos y cantidades</label><textarea id="c-txt" data-ctxt rows="4" style="width:100%;font:inherit;color:inherit;background:var(--card);border:1px solid var(--line);border-radius:12px;padding:10px 12px" placeholder="200 g de pollo, 150 g de arroz cocido, 1 cucharada de aceite, 1 plátano">${esc(d.txt)}</textarea><p class="dim">Separa con comas. Si pesas arroz o pasta ya hechos, pon «cocido».</p></div>
  <div id="cent">${entendido()}</div><div class="card">${field('name','Nombre, para guardarlo y repetirlo (opcional)',d.name,'')}</div>${S.f.err?`<p class="bad" role="alert">${S.f.err}</p>`:''}<button class="go" data-a="capunta">Apuntar</button>`]}
function nuevo(){const d=S.f.d;return[back('Volver')+'<h1>Alimento nuevo</h1>',`<div class="card">${field('name','Nombre',d.name,'')}<p class="dim">Por 100 g, como viene en la etiqueta.</p><div class="g3" style="grid-template-columns:1fr 1fr">${field('kcal','Calorías',d.kcal)}${field('p','Proteína (g)',d.p)}${field('c','Hidratos (g)',d.c)}${field('f','Grasa (g)',d.f)}</div></div>${S.f.err?`<p class="bad" role="alert">${S.f.err}</p>`:''}<button class="go" data-a="calta">Guardar alimento</button>`]}

// ---------- según el entreno del día
const TIPO={ent:'Entreno',fun:'Funcional',des:'Descanso'},SLOT={pre:['Antes de entrenar',0],des:['Desayuno',.25],alm:['Comida',.35],otr:['Merienda',.15],cen:['Cena',.25]};
const elegido=d=>raw.state['dia-'+d]?.t,entreno=d=>diaEntreno?.(d)||null;
// Lo elegido a mano manda; si no, sesión guardada; si no, la semana tipo (de lunes a domingo).
const semana=()=>raw.state.semana?.d||['ent','ent','fun','ent','ent','des','des'],wd=d=>(new Date(d+'T12:00').getDay()+6)%7;
const tipoDia=d=>elegido(d)||(entreno(d)?.hecho?'ent':semana()[wd(d)]==='ent'&&semanaHecha?.(d)?'des':semana()[wd(d)]);
// Sesión que tocará un día: sigue la rotación contando los días de entreno desde hoy.
function sesion(d){const e=entreno(d);if(e?.hecho)return e.nombre;if(d<today()||tipoDia(d)!=='ent')return null;
  const D=Object.entries(raw.days).map(([id,x])=>({id,...x})).filter(x=>!x.off).sort((a,b)=>a.order-b.order);if(!D.length)return null;
  const S_=Object.values(raw.ses).filter(x=>x.date<today()).sort((a,b)=>a.date<b.date?-1:1);let i=D.findIndex(x=>x.id===S_.at(-1)?.day);
  for(let f=today();f<=d;f=shift(f,1)){const hecha=Object.values(raw.ses).find(x=>x.date===f);
    if(hecha){const j=D.findIndex(x=>x.id===hecha.day);if(j>=0)i=j}else if(tipoDia(f)==='ent')i++}
  return D[((i%D.length)+D.length)%D.length].name}
const extra=d=>nutri().split?(tipoDia(d)==='des'?-150:100):0;
const goal=d=>{const g=nutri();return g.kcal?{...g,kcal:g.kcal+extra(d)}:g};
function sugerencias(d,L){const g=goal(d),recetas=FOODS().filter(x=>x.fase);
  if(!recetas.length)return'<p class="dim">Importa tu recetario desde «Añadir comida» y aquí saldrán platos para cada comida.</p>';
  if(!g.kcal||!g.fase)return'<p class="dim">Elige una fase en «Objetivos» para ver qué platos te encajan hoy.</p>';
  const t=total(L),leftK=g.kcal-t.kcal,leftP=Math.max(0,g.p-t.p),free=Object.keys(SLOT).filter(k=>k!=='pre'&&!L.some(x=>x.slot===k));
  if(leftK<150||!free.length)return'<p class="dim">Ya tienes el día cubierto.</p>';
  const part=free.reduce((a,k)=>a+SLOT[k][1],0),rest=tipoDia(d)==='des';
  return`<div class="list">${free.map(k=>{const K=leftK*SLOT[k][1]/part,P=leftP*SLOT[k][1]/part;
    const score=x=>{const carb=x.c*4/(x.kcal||1);return Math.abs(x.kcal-K)/K+(P?Math.max(0,P-x.p)/P:0)+(rest?carb*.5:k==='des'?-carb*.5:0)};
    const C=[...(fijo(k)?[findFood(fijo(k))]:[]),...recetas.filter(x=>x.fase===g.fase&&x.cat===k).sort((a,b)=>score(a)-score(b)).slice(0,8)],x=C[(S.sw?.[k]||0)%(C.length||1)];
    return x?`<div class="it"><b>${esc(x.name)}</b><button class="link" data-a="cswap" data-v="${k}">Otro</button><span>${hueco(k,d)} · ${r0(x.kcal)} kcal · ${r0(x.p)} g de proteína</span><button class="link" data-a="cgorec" data-v="${esc(x.id)}">Ver</button></div>`:''}).join('')}</div>`}
function plan(d,L){const t=tipoDia(d),e=entreno(d);
  const info=t==='des'?'La misma proteína que un día de entreno, con platos algo más bajos en hidratos.':t==='fun'?'Funcional: reparte la proteína en las comidas y no escatimes hidratos.':`${e?`${e.hecho?'Has hecho':'Toca'} ${esc(e.nombre)}${e.series?`, ${e.series} series`:''}. `:''}Si entrenas por la mañana, desayuna después con proteína e hidratos.`;
  return`<h2>Qué comer ${d===today()?'hoy':'este día'}</h2><div class="opt" style="margin-bottom:8px" role="group" aria-label="Tipo de día">${Object.entries(TIPO).map(([k,n])=>`<button data-a="ctipo" data-v="${k}" aria-pressed="${t===k}">${n}</button>`).join('')}</div><p class="dim">${info}</p>${Object.keys(menu(d)).length?`<div class="list">${comidas(d,true)}</div>`:sugerencias(d,L)}`}

// ---------- calendario de comidas
const menu=d=>raw.state['menu-'+d]?.m||{};
const dura=x=>+(x.txt?.find(t=>t.startsWith('Conservación:'))?.match(/(\d+) día/)?.[1]||0);
const seguidos=(d,k,id)=>{let n=0;for(let f=shift(d,-1);menu(f)[k]?.id===id;f=shift(f,-1))n++;return n};
const preEntreno=d=>tipoDia(d)==='des'?null:(fijo('pre')&&findFood(fijo('pre')))||FOODS().filter(x=>x.cat==='pre').sort((a,b)=>(b.used||0)-(a.used||0))[0];
// Lo elegido en la app manda; si no, el plato que el recetario trae marcado como fijo.
const fijo=k=>{const f=raw.state.fijos?.[k];if(f==='')return null;return f&&raw.food[f]?f:Object.keys(raw.food).find(i=>raw.food[i].fijo===k)||null};
const hueco=(k,d)=>k==='des'&&tipoDia(d)!=='des'?'Después de entrenar':SLOT[k][0];
function candidatos(d,k,m,solo){const g=goal(d),libres=Object.keys(SLOT).filter(s=>s!=='pre'&&!fijo(s)),part=libres.reduce((a,s)=>a+SLOT[s][1],0)||1;
  const puesto=Object.entries(m).filter(([s,e])=>(s==='pre'||e.id===fijo(s))&&raw.food[e.id]).map(([,e])=>per(raw.food[e.id],e.q)),fx=total(puesto);
  const K=Math.max(150,(g.kcal-fx.kcal)*SLOT[k][1]/part),P=Math.max(1,(g.p-fx.p)*SLOT[k][1]/part),rest=tipoDia(d)==='des';
  const usados=new Set([1,2,3].map(n=>menu(shift(d,-n))[k]?.id).concat(Object.entries(m).filter(([s])=>s!==k).map(([,x])=>x.id)));
  return FOODS().filter(x=>x.fase===g.fase&&x.cat===k&&(solo?solo.includes(x.id):!usados.has(x.id))).map(x=>{let best;
    for(const q of[1,.75,1.25,1.5]){const v=Math.abs(q*x.kcal-K)/K+Math.max(0,P-q*x.p)/P+Math.max(0,q*x.p-P)/P*.6+Math.abs(q-1)*.15;if(!best||v<best.v)best={q,v}}
    const carb=x.c*4/(x.kcal||1);return{id:x.id,q:best.q,v:best.v+(rest?carb*.5:k==='des'&&tipoDia(d)==='ent'?-carb*.5:0)}}).sort((a,b)=>a.v-b.v)}
function generar(d){const g=goal(d);if(!g.kcal||!g.fase)return;const m={},pre=preEntreno(d);if(pre)m.pre={id:pre.id,q:1};
  for(const k of Object.keys(SLOT))if(k!=='pre'&&fijo(k))m[k]={id:fijo(k),q:1};
  for(const k of Object.keys(SLOT).filter(k=>k!=='pre'&&!m[k])){const ayer=menu(shift(d,-1))[k],x=ayer&&raw.food[ayer.id];
    // cocinar una vez para varios días: se repite mientras queden raciones y aguante en la nevera
    if((k==='alm'||k==='cen')&&x&&x.fase===g.fase&&seguidos(d,k,ayer.id)<Math.min(Math.floor(x.n||1),dura(x))){m[k]={id:ayer.id,q:ayer.q};continue}
    // entre semana, dos platos de comida y dos de cena como mucho: menos compra y menos cocina
    let solo;if((k==='alm'||k==='cen')&&wd(d)<5){const ya=[...new Set(Array.from({length:wd(d)},(_,i)=>menu(shift(d,i-wd(d)))[k]?.id).filter(id=>raw.food[id]?.fase===g.fase))];
      if(ya.length>=2){const otros=Object.entries(m).map(([,e])=>e.id),libres=ya.filter(id=>id!==ayer?.id&&!otros.includes(id));solo=libres.length?libres:ya}}
    const c=candidatos(d,k,m,solo)[0];if(c)m[k]={id:c.id,q:c.q}}
  put('state','menu-'+d,{m})}
const asegurar=d=>{for(let f=today();f<=d;f=shift(f,1))if(!raw.state['menu-'+f])generar(f)};
const nombreDia=d=>d===today()?'Hoy':d===shift(today(),1)?'Mañana':new Date(d+'T12:00').toLocaleDateString('es-ES',{weekday:'short',day:'numeric'});
function comidas(d,apuntar){const L=logs(d);return Object.keys(SLOT).map(k=>{const e=menu(d)[k],x=e&&raw.food[e.id];if(!x)return'';
  const hecho=L.some(l=>l.slot===k),sobra=x.n>1&&seguidos(d,k,e.id)>0;
  return`<div class="it"><b>${esc(x.name)}</b>${apuntar?(hecho?'<span class="r">✓ Apuntado</span>':`<button class="link" data-a="cplog" data-v="${k}">Apuntar</button>`):`<button class="link" data-a="cgocambio" data-v="${k}">Cambiar</button>`}<span>${hueco(k,d)} · ${amount(e.q,'r')} · ${r0(e.q*x.kcal)} kcal · ${r0(e.q*x.p)} g prot${sobra?' · ya cocinado':''}</span><button class="link" data-a="cprec" data-v="${k}">Ver</button>${apuntar&&!hecho?`<span></span><button class="link" data-a="cgocambio" data-v="${k}">Cambiar</button>`:''}</div>`}).join('')}
function preparar(d){const L=Object.keys(SLOT).map(k=>({k,e:menu(d)[k]})).filter(o=>o.e&&raw.food[o.e.id]);
  return L.map(({k,e})=>{const x=raw.food[e.id],titulo=`<b>${hueco(k,d)}: ${esc(x.name)}</b>`;
    if(x.n>1&&seguidos(d,k,e.id)>0)return`<div class="card">${titulo}<p class="dim">Ya está cocinado: saca tu ración.</p></div>`;
    const ing=(x.txt||(x.ing||[]).map(i=>`${i.g} g de ${i.name}`)).filter(t=>!/^(\d+\. |Clave:|Conservación:|Para variar:)/.test(t)),n=dura(x);
    return`<div class="card">${titulo}<p class="dim">${n?`Se puede preparar antes: aguanta ${n} ${n>1?'días':'día'} en nevera.`:'Mejor hacerlo en el momento: deja a mano los ingredientes.'} Lote de ${kg(x.n||1)} ${x.n>1?'raciones':'ración'}${x.min?`, ${x.min} min`:''}.</p><ul style="margin:6px 0 0;padding-left:18px">${ing.map(t=>`<li>${esc(t)}</li>`).join('')}</ul></div>`}).join('')}
function calendarioComidas(){const d=S.f.d,g=goal(d),t=tipoDia(d),ses=sesion(d),M=menu(d);
  const T=total(Object.values(M).filter(e=>raw.food[e.id]).map(e=>per(raw.food[e.id],e.q)));
  const chips=`<div class="chips" role="group" aria-label="Día">${[0,1,2,3,4,5,6].map(n=>{const f=shift(today(),n);return`<button data-a="cpday" data-v="${f}" aria-pressed="${f===d}">${nombreDia(f)}</button>`}).join('')}</div>`;
  let m=chips;
  if(!g.kcal||!g.fase)m+='<div class="note"><p>Para planificar, elige antes una fase y guarda tus objetivos.</p><button data-a="cgogoal">Elegir objetivos</button></div>';
  else if(!FOODS().some(x=>x.fase))m+='<div class="note"><p>Importa antes tu recetario desde «Añadir comida».</p></div>';
  else m+=`<p class="dim">${ses?`Toca ${esc(ses)}. `:''}${r0(T.kcal)} de ${g.kcal} kcal, ${r0(T.p)} de ${g.p} g de proteína</p><div class="comidas">${Object.keys(SLOT).map(k=>filaPlan(d,k,false)).join('')}</div>
    ${mas('prep',d===today()?'Cómo prepararlo':'Dejarlo preparado',preparar(d))}${mas('supl','Suplementos',suplementos(d))}`;
  m+=mas('ptipo',`Tipo de día: ${TIPO[t].toLowerCase()}`,`<div class="opt" role="group" aria-label="Tipo de día">${Object.entries(TIPO).map(([k,n])=>`<button data-a="cptipo" data-v="${k}" aria-pressed="${t===k}">${n}</button>`).join('')}</div>`);
  m+=mas('semana','Mi semana tipo',`<p class="dim">Toca un día para cambiarlo entre entreno, funcional y descanso.</p><div class="list">${['Lunes','Martes','Miércoles','Jueves','Viernes','Sábado','Domingo'].map((n,i)=>`<button class="it" data-a="cweek" data-v="${i}"><b>${n}</b><span class="r">${TIPO[semana()[i]]}</span></button>`).join('')}</div>`);
  if(g.kcal&&g.fase)m+='<p style="text-align:center"><button class="link" data-a="cpredo">Proponer otros platos para este día</button></p>';
  return[tabs('plan')+'<h1>Plan</h1>',m]}

// ---------- suplementos (consejos generales, no una pauta médica)
const link=(u,t)=>`<a href="${u}" target="_blank" rel="noopener">${t}</a>`;
function suplementos(d){const t=tipoDia(d),entrena=t!=='des',L=[];
  if(entrena){
    L.push(['Antes de entrenar',`Tu pre-entreno va el primero en el plan y sus calorías ya cuentan.`]);
    L.push(['Café',`Antes de entrenar encaja bien. El último, unas ${link('https://www.pubmed.gov/36870101/','9 horas antes de dormir')}.`]);
    L.push(['Citrulina (opcional)',`Los estudios usan 6 a 8 g de citrulina malato, 40 a 60 minutos antes. El ${link('https://www.pubmed.gov/34010809/','efecto es pequeño')}: alrededor de un 6 % más de repeticiones.`])}
  else{
    L.push(['Citrulina','Hoy no hace falta: se toma por su efecto en el entreno.']);
    L.push(['Café',`Si tomas, el último unas ${link('https://www.pubmed.gov/36870101/','9 horas antes de dormir')}.`])}
  L.push(['Proteína en polvo','Es comida, no hace falta si llegas al objetivo con los platos. Úsala para completar lo que falte.']);
  L.push(['Creatina',`${link('https://pmc.ncbi.nlm.nih.gov/articles/PMC7871530','3 a 5 g al día')}, también en descanso, sin fase de carga.`]);
  L.push(['Melatonina (si la tomas)',`No subas la dosis. En España ${link('https://www.farmaceuticos.com/wp-content/uploads/2026/09/INFOGRAFIA-COMPLEMENTOSALIMENTICIOS-MAGNESIO-OMEGA3-MELATONINA-2026.pdf','desde 2 mg se considera medicamento')}: coméntalo con tu médico.`]);
  return`<div class="card">${L.map(([n,x])=>`<p><b>${n}.</b> ${x}</p>`).join('')}<p class="dim">Consejo general. Consulta antes si tienes problemas de riñón o tensión, o tomas medicación.</p></div>`}

// ---------- cambiar un plato del día
function opciones(){const F=S.f,norm=t=>t.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase(),q=norm(F.q||'').split(/\s+/).filter(Boolean),fase=nutri().fase;
  const L=FOODS().filter(x=>x.unit==='r'&&q.every(w=>norm(x.name).includes(w))&&(q.length||(x.cat===F.k&&(!x.fase||x.fase===fase))))
    .sort((a,b)=>(b.id===fijo(F.k))-(a.id===fijo(F.k))||(b.used||0)-(a.used||0)||a.name.localeCompare(b.name,'es')).slice(0,30);
  return L.length?`<div class="list">${L.map(x=>`<button class="it" data-a="cponer" data-v="${esc(x.id)}"><b>${esc(x.name)}</b><span class="r">${r0(x.kcal)} kcal</span><span>${x.id===fijo(F.k)?'El de siempre · ':''}${r0(x.p)} g de proteína</span></button>`).join('')}</div>`:'<p class="dim">No hay ninguno con ese nombre.</p>'}
function cambio(){const F=S.f,e=menu(F.d)[F.k],x=e&&raw.food[e.id],n=F.k==='pre'?'pre-entreno':F.k==='des'&&tipoDia(F.d)!=='des'?'desayuno':SLOT[F.k][0].toLowerCase();
  let m='';if(x){m+=`<div class="card"><p>Ahora: <b>${esc(x.name)}</b></p><div class="row"><button data-a="cfijar" aria-pressed="${fijo(F.k)===e.id}">${fijo(F.k)===e.id?'Es mi '+n+' de siempre':'Ponerlo siempre'}</button>${x.src==='propio'?`<button data-a="ceditar" data-v="${esc(e.id)}">Cambiar ingredientes</button>`:''}</div></div>`}
  m+=`<label for="c-oq">Buscar otro plato</label><input id="c-oq" data-coq autocomplete="off" value="${esc(F.q||'')}"><div id="cores">${opciones()}</div>
  <p class="dim">Si has tomado algo que no está aquí, apúntalo con «Añadir comida».</p>`;
  return[back('Volver')+`<h1>Cambiar ${n}</h1><p>${fd(F.d)}</p>`,m]}

// ---------- lista de la compra
const tabs=c=>`<div class="tabs" role="group" aria-label="Apartado de comida">${[['dia','Día','cgodia'],['plan','Plan','cgoplan'],['shop','Compra','cgoshop']].map(([k,n,a])=>`<button data-a="${a}" aria-pressed="${k===c}">${n}</button>`).join('')}</div>`;
const DIAS={4:'Viernes',5:'Sábado',6:'Domingo'},diaCompra=()=>raw.state.compra?.dia??5;
// lunes de la semana que toca: desde tu día de compra ya es la siguiente
const lunes=()=>{const t=today(),w=wd(t),l=shift(t,-w);return w>=diaCompra()?shift(l,7):l};
const fechas=()=>Array.from({length:5},(_,i)=>shift(lunes(),i));
// lo marcado y las raciones valen para una semana; lo que añadiste y no compraste se queda
function cs(){const c=raw.state.compra||{},sem=lunes();if(c.sem===sem)return{ok:[],extra:[],...c};
  return{dia:c.dia,sem,ok:[],rac:{},extra:(c.extra||[]).filter(n=>!(c.ok||[]).includes('+'+n))}}
// parte de un plato que se cocina en jueves o viernes: su carne y pescado hay que congelarlos
function tarde(id,x){let quedan=0,cocinado='',total=0,t=0;for(const d of fechas())for(const e of Object.values(menu(d))){if(e.id!==id)continue;
    if(quedan<e.q-.26||d>shift(cocinado||d,dura(x))){quedan=x.n||1;cocinado=d}quedan-=e.q;total+=e.q;if(wd(cocinado)>=3)t+=e.q}
  return total?t/total:0}
// Junta nombres que son el mismo producto en la tienda.
function producto(n){let s=n.toLowerCase().replace(/\([^)]*\)/g,' ').split(/,| \+ /)[0];
  s=s.replace(/\s+(en (dados|tiras|rodajas|láminas|medias lunas|trozos|filetes|medallones|lonchas|taco|\d)|sin (piel|espinas|hueso|cáscara|parte)|limpi[oa]s?|pelad[oa]s?|crud[oa]s?|escurrid[oa]s?|para |muy |y escurrid|ya |medianas?|pequeñ[oa]s?|de 1|obtenida|refrigerado|ajustar|según|seg[uú]n).*$/,'').replace(/\s+/g,' ').trim();
  if(/^aceite(?!.*sésamo)/.test(s))return'aceite de oliva';if(/^(copos( finos)? de )?avena/.test(s))return'avena';if(/^leche( semidesnatada)?$/.test(s))return'leche semidesnatada';
  if(/^whey/.test(s))return'whey';if(/^skyr/.test(s))return'skyr';if(/^yogur (natural )?0 ?%/.test(s))return'yogur 0%';if(/^huevo/.test(s))return'huevo';if(/^claras/.test(s))return'claras';
  if(/^cebolla(?! roja)/.test(s))return'cebolla';if(/^patatas?\b/.test(s))return'patata';if(/^agua\b/.test(s))return'';return s}
const PASILLO=[['Especias y salsas',/aceite|salsa|mostaza|vinagre|sal$|miel|cacao|caldo|hummus|tahini|levadura|gelatina|azúcar|chocolate|crema de cacahuete|semillas|sésamo|aceitunas|tinta|pulpa/],
  ['Carne y pescado',/pollo|pavo|ternera|cerdo|cordero|conejo|jamón|hamburguesa|salmón|merluza|bacalao|atún|bonito|gambas|langostinos|mejill|almeja|cangrejo|calamar|sepia|pulpo|vieiras|trucha|lubina|dorada|sardin|caballa|anchoas|boquerones|rape/],
  ['Lácteos y huevos',/leche(?! de coco)|yogur|skyr|queso|mozzarella|parmesano|kéfir|huevo|claras|whey/],
  ['Fruta y verdura',/plátano|manzana|pera|fresa|frambuesa|arándano|frutos rojos|naranja|mandarina|limón|lima|kiwi|mango|piña|melón|sandía|melocotón|higos|cereza|ciruela|papaya|tomate|cebolla|zanahoria|pimiento|calabac|calabaza|berenjena|espinaca|lechuga|pepino|patata|boniato|judías|espárrago|apio|ajo|hinojo|hojas|rabanito|aguacate|brotes|maíz dulce|perejil|eneldo/]];
const pasillo=n=>/tomate (triturado|troceado|seco)/.test(n)?'Despensa':PASILLO.find(([,r])=>r.test(n))?.[0]||'Despensa';
function compra(){const usos={},frio={};for(const d of fechas())for(const e of Object.values(menu(d)))if(raw.food[e.id])usos[e.id]=(usos[e.id]||0)+e.q;
  const G={},otros=new Set(),platos=[],mias=cs().rac||{};
  for(const id of new Set([...Object.keys(usos),...Object.keys(mias)])){const x=raw.food[id];if(!x)continue;
    const rac=x.n||1,t=usos[id]||0,plan=t?(rac>1?Math.max(1,Math.ceil(t/rac-.26))*rac:t):0,n=mias[id]??plan,veces=n/rac;
    platos.push({id,name:x.name,n,rac,cambiado:id in mias});if(!veces)continue;const parte=tarde(id,x);
    const L=x.txt||(x.ing||[]).map(i=>`${i.g} g de ${i.name}`);if(!L.length){otros.add('ingredientes de '+x.name);continue}
    for(const l of L){if(/^(\d+\. |Clave:|Conservación:|Para variar:)/.test(l))continue;
      const m=l.match(/^(\d+(?:[.,]\d+)?)\s*(g|ml)\b\s*(?:de )?(.+)$/i);
      if(m){const n=producto(m[3]);if(!n)continue;const k=n+'|'+m[2].toLowerCase();const q=parseFloat(m[1].replace(',','.'))*veces;G[k]=(G[k]||0)+q;frio[k]=(frio[k]||0)+q*parte}
      else for(let p of l.split(/[;,]| y /)){p=p.toLowerCase().replace(/al gusto|opcional|^\s*[\d\/.,-]+\s*(g |ml )?(de )?(dientes?|hojas?|pizcas?|cucharaditas?|ramas?|tiras?|cabeza)?( de)?/g,'').trim();if(p&&!/\bagua\b|^hielo/.test(p))otros.add(p)}}}
  const items=Object.entries(G).map(([k,v])=>{const[n,u]=k.split('|'),c=Math.ceil(v/5)*5;const P=pasillo(n),f=P==='Carne y pescado'&&!/fiambre|jam[oó]n|cocid|lata|conserva|ahumad|al natural|surimi/.test(n)?Math.min(c,Math.ceil((frio[k]||0)/5)*5):0;
    return{key:k,n:n[0].toUpperCase()+n.slice(1),q:c>=1000?`${kg(Math.round(c/100)/10)} ${u==='g'?'kg':'l'}`:`${c} ${u}`,p:P,hielo:f?`Congela ${f} ${u} para jueves o viernes`:''}});
  for(const n of cs().extra)items.push({key:'+'+n,n,q:'',p:'Añadido por ti',mio:true});
  const orden=['Fruta y verdura','Carne y pescado','Lácteos y huevos','Despensa','Especias y salsas','Añadido por ti'];
  items.sort((a,b)=>orden.indexOf(a.p)-orden.indexOf(b.p)||a.n.localeCompare(b.n,'es'));
  return{items,otros:[...otros].sort(),platos:platos.sort((a,b)=>a.name.localeCompare(b.name,'es'))}}
const hallados=()=>{const q=(S.f.rq||'').trim().toLowerCase();if(!q)return'';const L=FOODS().filter(x=>(x.txt||x.ing?.length)&&x.name.toLowerCase().includes(q)).slice(0,6);
  return L.length?`<div class="list">${L.map(x=>`<button class="it" data-a="cradd" data-v="${esc(x.id)}"><b>${esc(x.name)}</b><span class="r">Poner</span></button>`).join('')}</div>`:'<p class="dim">No hay ninguno con ese nombre.</p>'};
function raciones(C){return`<div class="card">${C.platos.map(x=>`<div style="margin-bottom:14px"><p style="margin:0 0 6px">${esc(x.name)}${x.rac>1?` <span class="dim">(la receta da ${kg(x.rac)})</span>`:''}</p><div class="step"><button data-a="crmenos" data-v="${esc(x.id)}" aria-label="Menos raciones de ${esc(x.name)}">−</button><output>${kg(x.n)} ${x.n===1?'ración':'raciones'}</output><button data-a="crmas" data-v="${esc(x.id)}" aria-label="Más raciones de ${esc(x.name)}">+</button></div></div>`).join('')}
  <label for="c-rq">Añadir otro plato para tuppers</label><input id="c-rq" data-crq autocomplete="off" value="${esc(S.f.rq||'')}"><div id="crres">${hallados()}</div>
  ${C.platos.some(x=>x.cambiado)?'<p><button data-a="crplan">Volver a las del plan</button></p>':''}<p class="dim">Si haces más raciones que las de la receta, puede que no quepan en el vaso: cocina en varias tandas.</p></div>`}
const setRac=(id,f)=>{const x=compra().platos.find(p=>p.id===id);if(x)setCompra({rac:{...cs().rac,[id]:Math.max(0,f(x.n))}})};
function listaCompra(){const h=tabs('shop')+'<h1>Compra</h1>',g=nutri();
  const diasC=`<div class="chips" role="group" aria-label="Día de compra"><span class="dim">Compro el</span>${Object.entries(DIAS).map(([k,n])=>`<button data-a="cdia" data-v="${k}" aria-pressed="${diaCompra()===+k}">${n}</button>`).join('')}</div>`;
  let m='';
  if(!g.kcal||!g.fase||!FOODS().some(x=>x.fase))return[h,'<div class="note"><p>Para hacer la lista, importa tu recetario y guarda una fase en tus objetivos.</p><button data-a="cgogoal">Elegir objetivos</button></div>'];
  const F=fechas(),C=compra(),ok=new Set(cs().ok),faltan=C.items.filter(x=>!ok.has(x.key)).length;
  m+=`<p class="dim">Semana del ${fd(F[0])} al ${fd(F.at(-1))}. Te faltan ${faltan} de ${C.items.length} productos. Toca lo que ya tengas.</p>`;
  let p='';C.items.forEach((x,i)=>{if(x.p!==p){m+=`${p?'</div>':''}<h2>${x.p}</h2><div class="list">`;p=x.p}
    m+=`<button class="it ex" style="grid-template-columns:34px minmax(0,1fr) auto" data-a="ctick" data-v="${i}" aria-pressed="false"><span class="dot ${ok.has(x.key)?'on':''}" style="grid-row:auto" aria-label="${ok.has(x.key)?'Comprado':'Pendiente'}">${ok.has(x.key)?'✓':''}</span><b>${esc(x.n)}</b><span class="r">${x.q}</span>${x.hielo?`<span style="grid-column:2/-1">❄ ${x.hielo}</span>`:''}</button>`});
  if(p)m+='</div>';
  if(C.otros.length)m+=`<h2>Revisa que tienes</h2><div class="card"><p>${esc(C.otros.join(', '))}.</p></div>`;
  m+=`<div class="card"><label for="c-extra" style="margin-top:0">Añadir otra cosa</label><input id="c-extra" data-cf="extra" autocomplete="off" value=""><p><button data-a="cextra">Añadir a la lista</button></p></div>
  <button class="go" data-a="cshare">Compartir la lista</button>`;
  m+=mas('rac','Raciones y día de compra',diasC+raciones(C));
  m+=mas('lista','Más opciones',`<p><button data-a="crehacer" style="width:100%">${S.f.seguro?'¿Seguro? Cambia los platos':'Rehacer los platos de esta semana'}</button></p><div class="row"><button data-a="cclean">Desmarcar todo</button>${cs().extra.length?'<button data-a="cnoextra">Quitar lo que añadí</button>':''}</div>`);
  return[h,m]}
const setCompra=o=>put('state','compra',{...cs(),...o});

// ---------- ficha de receta
// raciones a cocinar: las mismas que en la compra si las cambiaste allí
const cocina=x=>S.f.coc??cs().rac?.[x.id]??x.n??1;
function setCocina(paso){const x=findFood(S.f.id),a=cocina(x),n=Math.max(1,paso>0?Math.floor(a)+1:Math.ceil(a)-1);S.f.coc=n;
  if(!raw.food[x.id])return;const enCompra=x.id in(cs().rac||{})||fechas().some(d=>Object.values(menu(d)).some(e=>e.id===x.id));
  if(enCompra)setCompra({rac:{...cs().rac,[x.id]:n}})}
// cambia las cantidades en g y ml; el agua, los tiempos y las velocidades no
function escalar(t,f,ing){if(f===1)return t;const num=v=>{const n=parseFloat(v.replace(',','.'))*f;return kg(n>=10?Math.round(n):Math.round(n*10)/10)};
  t=t.replace(/(\d+(?:[.,]\d+)?)(\s*(?:g|ml)\b)(?!\s*(?:de )?agua)/g,(m,v,u)=>num(v)+u);
  return ing?t.replace(/^(\d+(?:[.,]\d+)?)(?= (?!g\b|ml\b))/,(m,v)=>num(v)):t}
function receta(){const x=findFood(S.f.id),q=S.f.qty,o=per(x,q),txt=x.txt||(x.ing||[]).map(i=>`${i.g} g de ${i.name}`),paso=t=>/^(\d+\. |Clave:|Conservación:|Para variar:)/.test(t),n=cocina(x),f=n/(x.n||1),uni=v=>`${kg(v)} ${v===1?'ración':'raciones'}`;
  return[back('Volver')+`<h1>${esc(x.name)}</h1>`,`<div class="card"><p><b>${r0(o.kcal)} kcal · ${r0(o.p)} g de proteína</b><br><span class="dim">Hidratos ${r0(o.c)} g · Grasa ${r0(o.f)} g${x.min?` · ${x.min} min`:''}</span></p>
  <div class="row" role="group" aria-label="Cuánto comes"><span class="dim">Comes</span>${[.5,1,1.5,2].map(v=>`<button data-a="cqty" data-v="${v}" aria-pressed="${q===v}">${kg(v)}</button>`).join('')}</div></div>
  ${S.f.from>today()?'':`<button class="go" data-a="cpick" data-v="${esc(x.id)}">Apuntar</button>${conPartes(x)?`<p><button data-a="cajustar">Cambiar cantidades antes de apuntar</button></p>`:''}`}
  <h2>Cuántas raciones cocinas</h2><div class="card"><div class="step"><button data-a="ccocmenos" aria-label="Cocinar menos raciones">−</button><output>${uni(n)}</output><button data-a="ccocmas" aria-label="Cocinar más raciones">+</button></div>${f===1?'':`<p class="dim">La receta original da ${uni(x.n||1)}. He cambiado los gramos; los tiempos, las velocidades y el agua son los originales.${f>1?' Puede que no quepa en el vaso: cocina en tandas.':''}</p>`}</div>
  <h2>Ingredientes (${uni(n)})</h2><div class="card"><ul style="margin:0;padding-left:18px">${txt.filter(t=>!paso(t)).map(t=>`<li>${esc(escalar(t,f,true))}</li>`).join('')}</ul></div>
  ${x.src==='recetario'&&!txt.some(paso)?'<div class="note"><p>Para ver los pasos, actualiza tu recetario en «Añadir comida».</p></div>':''}${txt.some(paso)?`<h2>Preparación en la Thermomix</h2><div class="card">${txt.filter(paso).map(t=>`<p>${esc(escalar(t,f))}</p>`).join('')}</div>`:''}<p class="dim">Macros estimados con datos genéricos. Ninguna ficha está probada en cocina.</p>`]}

// ---------- añadir
function matches(){const F=S.f,norm=s=>String(s).normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase(),q=norm(F.q||'').split(/\s+/).filter(w=>w&&!/^(de|congelad[oa]s?|mercadona|hacendado)$/.test(w)).map(w=>w.replace(/^noquis?$/,'gnocchi'));
  return[...FOODS(),...FRESCOS,...PLATOS,...(q.length?MERCA:[])].filter(x=>q.every(w=>norm(x.name).includes(w))&&(!F.cat||x.cat===F.cat)).sort((a,b)=>(b.used||0)-(a.used||0)||(a.src==='usda')-(b.src==='usda')||(a.merca&&b.merca?0:a.name.localeCompare(b.name,'es')))}
function results(){const L=matches().filter(x=>!S.f.edit||raw.food[x.id]),q=S.f.qty;return L.length?`<div class="list">${L.slice(0,40).map(x=>{const g=x.unit==='g',o=per(x,g?100:q);return`<button class="it" data-a="${g?'cgoprod':S.f.edit?'cgodish':x.txt?'cgorec':'cpick'}" data-v="${esc(x.id)}"><b>${esc(x.name)}</b><span class="r">${r0(o.kcal)} kcal</span><span>${r0(o.p)} g de proteína ${g?'por 100 g':''}</span></button>`}).join('')}</div>${L.length>40?`<p class="dim">Hay ${L.length-40} más: escribe para afinar.</p>`:''}`:'<p class="dim">No hay ninguno con ese nombre.</p>'}
function add(){const F=S.f,rec=FOODS().some(x=>x.src==='recetario'),todo=F.edit||F.todos;
  return[back()+'<h1>¿Qué has comido?</h1>',`<input id="c-q" data-cq style="margin-top:14px" autocomplete="off" enterkeyhint="search" aria-label="Buscar o escribir lo que has comido" placeholder="Plátano, o 200 g arroz y 2 huevos" value="${esc(F.q||'')}">
  ${plato()}
  ${todo?`<div class="chips" role="group" aria-label="Momento"><button data-a="ccat" data-v="" aria-pressed="${!F.cat}">Todo</button>${Object.entries(CAT).map(([k,t])=>`<button data-a="ccat" data-v="${k}" aria-pressed="${F.cat===k}">${t}</button>`).join('')}</div>`:''}
  ${F.edit?'<p class="note">Toca un plato para cambiarlo o borrarlo.</p>':''}<div id="cres" style="margin-top:12px">${sugeridos()}</div>
  <p><button data-a="cgoscan">Escanear un producto</button></p>
  ${mas('anadir','Mis platos, recetario y más',`<p><button data-a="ctodos">${F.todos?'Ocultar la lista completa':'Ver todos los platos'}</button></p>
  ${FOODS().length?`<p><button data-a="cedit">${F.edit?'Terminar de cambiar':'Cambiar o borrar mis platos'}</button></p>`:''}
  <p><button data-a="cgodish">Crear un plato con ingredientes</button></p><p><button data-a="cgoquick">Apuntar solo calorías y proteína</button></p>
  <p><label class="file">${rec?'Actualizar mi recetario':'Importar mi recetario'}<input type="file" id="cimp" accept=".json,application/json"></label></p>
  <p class="dim" style="font-size:13px">Productos envasados y de Mercadona: Open Food Facts (licencia ODbL). Alimentos frescos: USDA.</p>`)}`]}

// ---------- producto (por 100 g)
function prod(){const F=S.f,d=F.d,o=per({unit:'g',kcal:N(d.kcal),p:N(d.p),c:N(d.c),f:N(d.f)},N(d.g));
  return[back('Volver')+`<h1>${F.code&&!d.name?'Producto nuevo':esc(d.name)}</h1>`,`${F.msg?`<div class="note"><p>${esc(F.msg)}</p></div>`:''}<div class="card">${field('g','Cantidad (gramos)',d.g)}${d.ug?`<div class="row" role="group" aria-label="Piezas o raciones de ${kg(d.ug)} g"><span class="dim">De ${kg(d.ug)} g</span>${[.5,1,2].map(v=>`<button data-a="cug" data-v="${v}" aria-pressed="${N(d.g)===r0(d.ug*v)}">${v===.5?'½':v}</button>`).join('')}</div>`:''}<p id="cprev"><b>${r0(o.kcal)} kcal · ${r0(o.p)} g de proteína</b></p></div>
  <button class="go" data-a="cpadd">Añadir</button>${F.id&&raw.food[F.id]?`<button class="link bad" data-a="cfdel">${S.del===F.id?'¿Seguro? Borrar de mis platos':'Borrar de mis platos'}</button>`:''}
  ${(h=>F.msg||!d.name||!d.kcal?`<h2>Datos por 100 g</h2>${h}`:mas('datos','Datos por 100 g',h))(`<div class="card">${field('name','Nombre',d.name,'')}<div class="g3" style="grid-template-columns:1fr 1fr">${field('kcal','Calorías',d.kcal)}${field('p','Proteína (g)',d.p)}${field('c','Hidratos (g)',d.c)}${field('f','Grasa (g)',d.f)}</div>
  <p class="dim">${F.code?'Datos de Open Food Facts, rellenados por voluntarios. Compáralos con la etiqueta y corrige lo que haga falta.':'Puedes corregirlos.'}</p></div>`)}`]}

// ---------- plato propio
const dishTotals=d=>{if(!d.ing.length)return{kcal:N(d.kcal),p:N(d.p),c:N(d.c),f:N(d.f)};const n=N(d.n)||1,o={};for(const c of COLS)o[c]=r1(d.ing.reduce((s,i)=>s+i[c]*N(i.g)/100,0)/n);return o};
const prevDish=()=>{const o=dishTotals(S.f.d);return`<b>Por ración: ${r0(o.kcal)} kcal · ${r0(o.p)} g de proteína</b>`};
function ingList(){const q=(S.f.iq||'').trim().toLowerCase();if(!q)return'';return`<div class="list">${[...FOODS().filter(x=>x.unit==='g'),...FRESCOS,...MERCA].filter(x=>x.name.toLowerCase().includes(q)).slice(0,8).map(x=>`<button class="it" data-a="cing" data-v="${esc(x.id)}"><b>${esc(x.name)}</b><span class="r">Poner</span></button>`).join('')||'<p class="dim" style="padding:0 16px">No está. Escanéalo antes o rellena los datos por ración.</p>'}</div>`}
function dish(){const F=S.f,d=F.d;
  return[back('Volver')+`<h1>${F.id?'Cambiar plato':'Nuevo plato'}</h1>`,`<div class="card">${field('name','Nombre',d.name,'')}${field('n','Raciones que salen',d.n,'numeric')}<label>Momento</label><div class="row" role="group" aria-label="Momento">${Object.entries(CAT).map(([k,t])=>`<button data-a="cdcat" data-v="${k}" aria-pressed="${d.cat===k}">${t}</button>`).join('')}</div></div>
  <h2>Ingredientes del lote</h2><div class="card">${d.ing.map((x,i)=>`<div class="set" style="grid-template-columns:minmax(0,1fr) 90px auto"><span>${esc(x.name)}</span><input aria-label="Gramos de ${esc(x.name)}" data-cg="${i}" inputmode="decimal" value="${esc(x.g)}"><button class="link bad" data-a="cingdel" data-v="${i}">Quitar</button></div>`).join('')}
  <label for="c-iq">Añadir ingrediente (gramos en crudo salvo que ponga otra cosa)</label><input id="c-iq" data-ciq autocomplete="off" value="${esc(F.iq||'')}"><div id="cing">${ingList()}</div></div>
  ${d.ing.length?'':`<h2>O los datos por ración</h2><div class="card"><div class="g3" style="grid-template-columns:1fr 1fr">${field('kcal','Calorías',d.kcal)}${field('p','Proteína (g)',d.p)}${field('c','Hidratos (g)',d.c)}${field('f','Grasa (g)',d.f)}</div></div>`}
  <p id="cprev">${prevDish()}</p>${F.err?`<p class="bad" role="alert">${F.err}</p>`:''}<button class="go" data-a="cdsave">Guardar plato</button>${F.id?`<button class="link bad" data-a="cfdel">${S.del===F.id?'¿Seguro? Borrar plato':'Borrar plato'}</button>`:''}`]}

function quick(){const d=S.f.d;return[back('Volver')+'<h1>A mano</h1>',`<div class="card">${field('name','Qué has comido',d.name,'')}<div class="g3" style="grid-template-columns:1fr 1fr">${field('kcal','Calorías',d.kcal)}${field('p','Proteína (g)',d.p)}</div></div>${S.f.err?`<p class="bad" role="alert">${S.f.err}</p>`:''}<button class="go" data-a="cqadd">Añadir</button>`]}
function goals(){const d=S.f.d,F=raw.state.fases?.lista||[];return[back()+'<h1>Mis objetivos</h1>',`${F.length?`<h2 style="margin-top:8px">Fase</h2><div class="row">${F.map(x=>`<button data-a="cfase" data-v="${esc(x.fase)}" aria-pressed="${d.fase===x.fase}">${esc(x.fase)}</button>`).join('')}</div><p class="dim">Las cifras de cada fase son una propuesta: cámbialas si no te valen.</p>`:''}<div class="card">${field('kcal','Calorías al día',d.kcal,'numeric')}${field('p','Proteína al día (g)',d.p,'numeric')}<p class="dim">Para ganar músculo, la mejora se estanca hacia 1,6 g de proteína por kilo de peso y día, con un margen de 1,0 a 2,2 según la persona.</p><p><button data-a="csplit" aria-pressed="${!!d.split}">Más calorías en días de entreno</button></p><p class="dim">Suma 100 kcal los días de entreno y resta 150 los de descanso. Es un reparto práctico: no está demostrado que dé más músculo.</p></div>${S.f.err?`<p class="bad" role="alert">${S.f.err}</p>`:''}<button class="go" data-a="cgsave">Guardar objetivos</button>`]}

// ---------- código de barras
let stream=null,timer=null,lib=null,busy=false,starting=false;
function stop(){clearTimeout(timer);stream?.getTracks().forEach(t=>t.stop());stream=null}
function loadLib(){return lib=lib||new Promise((ok,ko)=>{const s=document.createElement('script');s.src='vendor/zxing-reader.js';
  s.onload=()=>{ZXingWASM.prepareZXingModule({overrides:{locateFile:(p,pre)=>p.endsWith('.wasm')?new URL('vendor/zxing_reader.wasm',location.href).href:pre+p}});ok()};
  s.onerror=()=>{lib=null;s.remove();ko()};document.head.append(s)})}
const status=t=>{const e=document.getElementById('cst');if(e)e.textContent=t};
async function camera(){const v=document.getElementById('cvid');if(!v)return stop();
  if(stream){if(v.srcObject!==stream){v.srcObject=stream;v.play().catch(()=>{})}return}
  if(starting)return;starting=true;
  try{const s=await navigator.mediaDevices.getUserMedia({video:{facingMode:'environment',width:{ideal:1280}},audio:false});
    if(S.tab!=='com'||S.f?.v!=='scan'){s.getTracks().forEach(t=>t.stop());return}
    stream=s;const el=document.getElementById('cvid');el.srcObject=s;await el.play();await loadLib();status('Apunta al código de barras.');loop()}
  catch{stop();status('No puedo usar la cámara. Escribe el número de debajo de las barras.')}
  finally{starting=false}}
const cv=document.createElement('canvas');
async function loop(){const v=document.getElementById('cvid');if(!stream||!v||S.f?.v!=='scan'||S.tab!=='com')return stop();
  if(v.videoWidth&&!document.hidden){cv.width=v.videoWidth;cv.height=v.videoHeight;const x=cv.getContext('2d',{willReadFrequently:true});x.drawImage(v,0,0);
    try{const r=await ZXingWASM.readBarcodes(x.getImageData(0,0,cv.width,cv.height),{formats:['EAN13','EAN8','UPCA','UPCE'],tryHarder:true,maxNumberOfSymbols:1});
      if(r[0]?.text&&stream&&S.f?.v==='scan')return lookup(r[0].text)}catch{status('El lector no ha podido arrancar. Escribe el número.');return}}
  timer=setTimeout(loop,200)}
async function lookup(code){if(busy)return;busy=true;stop();
  const saved=FOODS().find(x=>x.code===code);
  if(saved){openProd(saved);busy=false;return render()}
  status('Buscando '+code+'…');let p=null,msg='';
  try{const r=await fetch(`https://world.openfoodfacts.org/api/v2/product/${encodeURIComponent(code)}.json?fields=product_name,product_name_es,brands,nutriments,serving_quantity`,{signal:AbortSignal.timeout(12000)});
    if(r.ok)p=(await r.json()).product;else if(r.status!==404)msg='Open Food Facts no responde ahora. ';
    if(!p)msg+='No encuentro este producto: copia los datos de la etiqueta.'}
  catch{msg='Sin conexión con Open Food Facts: copia los datos de la etiqueta.'}
  busy=false;if(S.tab!=='com'||S.f?.v!=='scan')return;
  const n=p?.nutriments||{},v=k=>n[k]==null?'':String(r1(+n[k]));
  if(p&&v('energy-kcal_100g')==='')msg='Faltan datos en la ficha: complétalos con la etiqueta.';
  go({v:'prod',code,msg,d:{name:[p?.product_name_es||p?.product_name,p?.brands?.split(',')[0]].filter(Boolean).join(', '),g:String(+p?.serving_quantity||100),kcal:v('energy-kcal_100g'),p:v('proteins_100g'),c:v('carbohydrates_100g'),f:v('fat_100g')}});render()}
function scan(){return[back('Volver')+'<h1>Código de barras</h1>',`<video id="cvid" playsinline muted autoplay style="width:100%;border-radius:12px;background:#000;aspect-ratio:4/3;object-fit:cover"></video><p id="cst" role="status">Abriendo la cámara…</p>
  <div class="card">${field('code','O escribe el número',S.f.d.code,'numeric')}<p><button data-a="ccode">Buscar</button></p></div>`]}
function openProd(x){go({v:'prod',id:x.id,code:x.code,d:{name:x.name,ug:x.ug,g:String(x.last||x.ug||100),kcal:String(x.kcal),p:String(x.p),c:String(x.c??''),f:String(x.f??'')}})}

// ---------- recetario
async function importar(file){try{const d=JSON.parse(await file.text()),F=d['state/fases'],fx=d['state/fijos'];delete d['state/fases'];delete d['state/fijos'];const E=Object.entries(d);
    if(!E.length||!E.every(([k,v])=>/^food\/[\w-]+$/.test(k)&&v&&typeof v.name==='string'&&COLS.every(c=>Number.isFinite(v[c]))))throw 0;
    // las recetas de la edición anterior que ya no están se quitan
    for(const x of FOODS())if((x.src==='recetario'||(x.fijo&&!x.editado))&&!d['food/'+x.id])put('food',x.id,null);
    for(const[k,v]of E){const id=k.slice(5);if(raw.food[id]?.editado)continue;// lo que hayas cambiado tú se queda
      put('food',id,{...v,used:raw.food[id]?.used})}
    if(Array.isArray(F?.lista))put('state','fases',F);
    if(fx&&!raw.state.fijos)put('state','fijos',fx);
    // los planes de hoy en adelante se rehacen con lo nuevo
    for(const k of Object.keys(raw.state))if(k.startsWith('menu-')&&k.slice(5)>=today())put('state',k,null);if(nutri().fase)asegurar(shift(today(),1));
    const df=fijo('des');toast(`✓ ${E.length} platos cargados${df?`. Desayuno de siempre: ${raw.food[df].name}`:''}`)}
  catch{toast('Ese archivo no es un recetario válido.')}render()}

const A={
 cayer(){const d=date(),P=deAyer(d);if(!P.length)return;P.forEach(({id,...x},i)=>put('log',uid(),{...x,date:d,ts:Date.now()+i}));toast(`✓ ${P.length} ${P.length>1?'comidas apuntadas':'comida apuntada'}`);anota(d);celebra()},
 cday(v){const d=shift(date(),+v);S.cd=d>=today()?null:d;S.del=null},
 cgoback(){const F=S.f;if((F?.v==='add'&&F.back)||(F?.v==='rec'&&F.from)||F?.v==='nuevo'||F?.v==='swap'||(F?.v==='dish'&&F.back))return go(F.back||null);go(F&&['prod','scan','quick','dish','rec','texto'].includes(F.v)?{v:'add',qty:1}:null)},
 cgoadd(){go({v:'add',qty:1})},cgoscan(){go({v:'scan',d:{}})},cgoquick(){go({v:'quick',d:{}})},
 cgodish(v){const x=v&&raw.food[v];go({v:'dish',id:v||null,d:x?{cat:x.cat,name:x.name,n:String(x.n||1),ing:(x.ing||[]).map(i=>({...i})),kcal:String(x.kcal),p:String(x.p),c:String(x.c),f:String(x.f)}:{name:'',n:'1',ing:[]}})},
 cgogoal(){const g=nutri();go({v:'goal',d:{kcal:g.kcal||'',p:g.p||'',fase:g.fase,split:g.split}})},
 cgoprod(v){openProd(findFood(v))},
 cug(v){const d=S.f.d;d.g=String(r0(d.ug*v))},
 cedit(){S.f.edit=!S.f.edit;S.del=null},
 cdcat(v){S.f.d.cat=S.f.d.cat===v?null:v},
 cfdel(){const i=S.f.id;if(S.del!==i)return S.del=i;S.del=null;put('food',i,null);go({v:'add',qty:1})},
 cgocambio(v){const P=S.f?.v==='plan'?S.f:null;go({v:'swap',k:v,d:P?P.d:date(),back:P})},
 cponer(v){const F=S.f;put('state','menu-'+F.d,{m:{...menu(F.d),[F.k]:{id:v,q:1}}});toast('✓ Cambiado');go(F.back)},
 cfijar(){const F=S.f,id=menu(F.d)[F.k].id;put('state','fijos',{...raw.state.fijos,[F.k]:fijo(F.k)===id?'':id})},
 ceditar(v){const b=S.f;A.cgodish(v);S.f.back=b},
 cgorec(v){go({v:'rec',id:v,qty:1,...(S.f?{}:{from:date()})})},
 cswap(v){S.sw={...S.sw,[v]:(S.sw?.[v]||0)+1}},
 ctipo(v){put('state','dia-'+date(),{t:v});if(raw.state['menu-'+date()])generar(date())},
 cgodia(){go(null)},
 cracver(){S.f.ver=!S.f.ver},
 ccocmas(){setCocina(1)},ccocmenos(){setCocina(-1)},
 crmas(v){setRac(v,n=>Math.floor(n)+1)},crmenos(v){setRac(v,n=>Math.ceil(n)-1)},
 cradd(v){const x=raw.food[v];S.f.rq='';setRac(v,n=>n+(x.n||1));if(!cs().rac?.[v])setCompra({rac:{...cs().rac,[v]:x.n||1}})},
 crplan(){setCompra({rac:{}})},
 cgoshop(){fechas().forEach(asegurar);go({v:'shop'})},
 crehacer(){if(!S.f.seguro)return S.f.seguro=true;S.f.seguro=false;const F=fechas().filter(d=>d>=today());F.forEach(d=>put('state','menu-'+d,null));F.forEach(d=>{asegurar(shift(d,-1));generar(d)});setCompra({rac:{}});toast('✓ Semana rehecha')},
 cdia(v){setCompra({dia:+v});fechas().forEach(asegurar)},
 ctick(v){const k=compra().items[+v].key,ok=new Set(cs().ok);ok.has(k)?ok.delete(k):ok.add(k);setCompra({ok:[...ok]})},
 cextra(){const n=document.getElementById('c-extra').value.trim();if(n)setCompra({extra:[...new Set([...cs().extra,n])]})},
 cclean(){setCompra({ok:[]})},cnoextra(){setCompra({extra:[]})},
 cshare(){const C=compra(),ok=new Set(cs().ok),t='Compra:\n'+C.items.filter(x=>!ok.has(x.key)).map(x=>`- ${x.n} ${x.q}`.trim()+(x.hielo?` (${x.hielo.toLowerCase()})`:'')).join('\n');
   (navigator.share?navigator.share({text:t}):navigator.clipboard.writeText(t).then(()=>toast('✓ Lista copiada'))).catch(()=>{})},
 cgoplan(){const d=shift(today(),1);asegurar(d);go({v:'plan',d})},
 cpday(v){asegurar(v);S.f.d=v},
 cptipo(v){put('state','dia-'+S.f.d,{t:v});generar(S.f.d)},
 cpredo(){generar(S.f.d)},
 cpswap(v){const d=S.f.d,m={...menu(d)},c=candidatos(d,v,m),i=c.findIndex(x=>x.id===m[v]?.id),n=c[(i+1)%c.length];if(n){m[v]={id:n.id,q:n.q};put('state','menu-'+d,{m})}},
 cprec(v){const P=S.f?.v==='plan'?S.f:null,d=P?P.d:date(),e=menu(d)[v];go({v:'rec',id:e.id,qty:e.q,from:d,k:v,back:P})},
 cajustar(){const F=S.f,x=findFood(F.id);ajustar(partes(x,F.qty),x.name,F.k||x.cat||'')},
 ctomar(v){const[i,q]=v.split(':'),o=TOMAS[+i];ajustar(o[1].map(([k,g])=>{const[n,kcal,p,c,f]=I[k];return{x:{name:n[0].toUpperCase()+n.slice(1),unit:'g',kcal,p,c,f},q:String(Math.round(g*q/5)*5)}}),o[0],'')},
 cplog(v){const P=S.f?.v==='plan'?S.f:null,e=menu(date())[v],x=findFood(e.id);ajustar(conPartes(x)?partes(x,e.q):[{id:e.id,q:String(e.q)}],x.name,v);S.f.back=P},
 // lo ya apuntado se vuelve a abrir con sus cantidades
 ceditar(v){const l=raw.log[v];if(!l)return;const x=l.food&&findFood(l.food);
  const items=l.items?l.items.map(i=>({...i,q:String(i.q)})):x?(conPartes(x)?partes(x,l.qty):[{id:x.id,q:String(l.qty)}]):[{x:{name:l.name,unit:'r',kcal:l.kcal,p:l.p,c:l.c,f:l.f},q:'1'}];
  ajustar(items,l.name,l.slot||'');S.f.reemplaza=v;S.f.ts=l.ts},
 cweek(v){const w=[...semana()],o=['ent','fun','des'];w[v]=o[(o.indexOf(w[v])+1)%3];put('state','semana',{d:w})},
 cfase(v){const x=raw.state.fases.lista.find(f=>f.fase===v);Object.assign(S.f.d,{fase:v,kcal:x.kcal,p:x.p})},
 csplit(){S.f.d.split=!S.f.d.split},
 cpick(v){const x=findFood(v);addLog(x,S.f.qty);go(null)},
 ccat(v){S.f.cat=v},cqty(v){S.f.qty=+v},
 cdel(v){if(S.del!==v)return S.del=v;S.del=null;const d=raw.log[v]?.date;put('log',v,null);if(d)anota(d)},
 cpadd(){const F=S.f,d=F.d,g=N(d.g);if(!d.name.trim()||num(d.kcal)==null||num(d.p)==null||!g){F.msg='Faltan el nombre, las calorías, la proteína o los gramos.';scrollTo(0,0);return}
  const usda=F.id?.startsWith('usda'),x={name:d.name.trim(),unit:'g',kcal:N(d.kcal),p:N(d.p),c:N(d.c),f:N(d.f),...(F.code?{code:F.code}:{}),src:F.code?'off':'propio',...(d.ug?{ug:d.ug}:{})};
  const id=usda?F.id:F.id||uid();if(!usda)put('food',id,{...raw.food[id],...x});addLog(usda?{...findFood(id),...x}:{id,...x},g);go(null)},
 cing(v){const x=findFood(v);S.f.d.ing.push({name:x.name,g:'100',kcal:x.kcal,p:x.p,c:x.c,f:x.f});S.f.iq=''},
 cingdel(v){S.f.d.ing.splice(+v,1)},
 cdsave(){const F=S.f,d=F.d,o=dishTotals(d);F.err=!d.name.trim()?'Ponle nombre.':!(N(d.n)>0)?'Pon cuántas raciones salen.':!o.kcal?'Faltan ingredientes o las calorías.':'';if(F.err)return;
  const id=F.id||uid();put('food',id,{...raw.food[id],...(d.cat?{cat:d.cat}:{}),name:d.name.trim(),unit:'r',...o,n:N(d.n),ing:d.ing,src:raw.food[id]?.src||'propio',editado:true,used:Date.now()});toast('✓ Plato guardado');go(F.back||{v:'add',qty:1})},
 ctadd(v){S.f.nombre=null;const [id,q]=v.split('|');meter1(id,q);S.f.q='';S.f.err=''},
 cttoma(v){S.f.nombre=cesta().length?null:v;for(const i of ideas().find(t=>t.name===v).items)meter1(i.id,i.q);S.f.q='';S.f.err=''},
 ctrep(v){const r=deSiempre()[v];S.f.nombre=cesta().length?null:r.name;for(const i of r.items)i.x?cesta().push({x:i.x,q:String(i.q)}):meter1(i.id,i.q);S.f.err=''},
 ctfrase(){S.f.nombre=null;for(const a of leer(S.f.q))if(a.x)meter1(a.x.id,a.x.unit==='g'?a.g:a.q);S.f.q='';S.f.err=''},
 ctpartes(v){const a=cesta()[v];S.f.nombre=cesta().length>1?null:de(a).name;cesta().splice(+v,1,...partes(de(a),N(a.q)||1))},
 ctdel(v){S.f.nombre=null;cesta().splice(+v,1)},ctodos(){S.f.todos=!S.f.todos;S.f.cat='';S.f.q=''},
 ctapunta(){const I=cesta().filter(a=>de(a)&&N(a.q)>0),slot=cuenta();S.f.err=I.length?'':'Pon la cantidad.';if(S.f.err)return;
  const{ts,reemplaza,back}=S.f;if(reemplaza)put('log',reemplaza,null);
  if(I.length===1&&!I[0].x){const x=de(I[0]);addLog({...x,cat:slot,ts},N(I[0].q))}
  else{const T=total(I.map(parte));addLog({ts,id:null,name:S.f.nombre||I.map(a=>corto(de(a).name)).join(', ').replace(/, ([^,]*)$/,' y $1'),unit:'r',cat:slot,items:I.map(a=>a.x?{x:a.x,q:N(a.q)}:{id:a.id,q:N(a.q)}),...T},1);
    for(const a of I){const x=de(a);if(raw.food[a.id]&&x.unit==='g')put('food',a.id,{...raw.food[a.id],last:N(a.q),used:Date.now()})}}
  go(back||null)},
 cgotexto(){go({v:'texto',d:{txt:'',name:''}})},
 cnuevo(v){const P=S.f;go({v:'nuevo',d:{name:v[0].toUpperCase()+v.slice(1),kcal:'',p:'',c:'',f:''},back:P})},
 calta(){const d=S.f.d;S.f.err=!d.name.trim()?'Ponle nombre.':num(d.kcal)==null?'Pon las calorías por 100 g.':'';if(S.f.err)return;put('food',uid(),{name:d.name.trim(),unit:'g',kcal:N(d.kcal),p:N(d.p),c:N(d.c),f:N(d.f),src:'propio',editado:true,used:Date.now()});toast('✓ Alimento guardado');go({...S.f.back,err:'',seguro:false})},
 calias(v){const i=v.indexOf('|'),id=v.slice(0,i),n=palabras(v.slice(i+1)).join(' ');put('state','alias',{...raw.state.alias,[n]:id});S.f.err='';S.f.seguro=false},
 capunta(){const d=S.f.d,L=leer(d.txt).filter(a=>a.x),falta=leer(d.txt).some(a=>!a.x);S.f.err=!L.length?'Escribe algo que pueda calcular.':falta&&!S.f.seguro?'Hay algo que no conozco. Créalo, o pulsa otra vez para apuntar el resto.':'';if(S.f.err){S.f.seguro=L.length>0;return}
  const T=total(L.map(linea)),nombre=d.name.trim();let id=null;
  if(nombre){id=uid();put('food',id,{name:nombre,unit:'r',n:1,...T,ing:L.flatMap(a=>a.x.unit==='g'?[{name:a.x.name,g:String(a.g),kcal:a.x.kcal,p:a.x.p,c:a.x.c,f:a.x.f}]:[]),src:'propio',editado:true,used:Date.now()})}
  addLog({id,name:nombre||L.map(a=>a.x.name.replace(/ \(.*?\)/,'')).join(', '),unit:'r',...T},1);toast('✓ Apuntado');go(null)},
 cqadd(){const d=S.f.d;S.f.err=!d.name?.trim()?'Escribe qué has comido.':num(d.kcal)==null?'Pon las calorías, aunque sean aproximadas.':'';if(S.f.err)return;addLog({name:d.name.trim(),unit:'r',kcal:N(d.kcal),p:N(d.p),c:0,f:0},1);go(null)},
 cgsave(){const d=S.f.d,k=Math.round(N(d.kcal)),p=Math.round(N(d.p));S.f.err=k<1000||k>6000?'Las calorías deben estar entre 1000 y 6000.':p<30||p>400?'La proteína debe estar entre 30 y 400 g.':'';if(S.f.err)return;put('state','nutri',{kcal:k,p,adj:today(),...(d.fase?{fase:d.fase}:{}),...(d.split?{split:true}:{})});go(null)},
 cadj(v){const g=nutri();put('state','nutri',{...g,kcal:g.kcal+ +v,adj:today()})},
 cbody(){const w=num(document.getElementById('c-bw').value),c=num(document.getElementById('c-bc').value),d=date();
  if((w!=null&&(w<30||w>300))||(c!=null&&(c<40||c>200)))return toast('Revisa las medidas.');put('body',d,w||c?{...(w?{w}:{}),...(c?{waist:c}:{})}:null);toast('✓ Medidas guardadas')},
 ccode(){const c=(S.f.d.code||'').replace(/\D/g,'');if(c.length<8)return toast('El número tiene al menos 8 cifras.');lookup(c)}
};
const $=id=>document.getElementById(id);
return{A,tendencia,importar,protHoy(){const d=today();return{p:total(logs(d)).p,g:goal(d).p}},
  view(){return({add,prod,dish,quick,goal:goals,scan,rec:receta,texto:escribir,nuevo,swap:cambio,plan:calendarioComidas,shop:listaCompra})[S.f?.v]?.()??dia()},
  cumplido,resumenNutri,diaNutri,
  after(){if(S.tab==='com')celebra();if(S.tab==='com'&&S.f?.v==='scan')camera();else stop()},
  input(t){const F=S.f;
    if(t.dataset.cq!==undefined){F.q=t.value;$('cres').innerHTML=sugeridos()}
    else if(t.dataset.coq!==undefined){F.q=t.value;$('cores').innerHTML=opciones()}
    else if(t.dataset.crq!==undefined){F.rq=t.value;$('crres').innerHTML=hallados()}
    else if(t.dataset.ctg!==undefined){F.items[t.dataset.ctg].q=t.value;$('cttot').innerHTML=totalCesta()}
    else if(t.dataset.ctxt!==undefined){F.d.txt=t.value;F.seguro=false;$('cent').innerHTML=entendido()}
    else if(t.dataset.ciq!==undefined){F.iq=t.value;$('cing').innerHTML=ingList()}
    else if(t.dataset.cg!==undefined){F.d.ing[t.dataset.cg].g=t.value;$('cprev').innerHTML=prevDish()}
    else if(t.dataset.cf&&F?.d){F.d[t.dataset.cf]=t.value;
      if(F.v==='dish')$('cprev').innerHTML=prevDish();
      if(F.v==='prod'){const o=per({unit:'g',kcal:N(F.d.kcal),p:N(F.d.p),c:0,f:0},N(F.d.g));$('cprev').innerHTML=`<b>${r0(o.kcal)} kcal · ${r0(o.p)} g de proteína</b>`}}},
  change(t){if(t.id==='cimp'&&t.files[0])importar(t.files[0]);
    else if(t.dataset.ctslot!==undefined){S.f.slot=t.value}
    else if(t.dataset.cdormir!==undefined&&t.value){put('state','dormir',{h:t.value});render()}}
};
}
