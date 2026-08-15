/**
 * SuperFilmes - Camada de Dados
 *
 * Player: EmbedMovies API (myembed.biz)
 * Imagens: TMDb CDN (image.tmdb.org)
 *
 * Tamanhos disponiveis TMDb:
 *   Poster:   w92, w154, w185, w342, w500, w780, original
 *   Backdrop: w300, w780, w1280, original
 */

const IMG = {
    poster: (path) => path ? "https://image.tmdb.org/t/p/w342" + path : "",
    backdrop: (path) => path ? "https://image.tmdb.org/t/p/w1280" + path : "",
    posterLarge: (path) => path ? "https://image.tmdb.org/t/p/w500" + path : ""
};

const CATEGORIES = [
    {
        id: "trending",
        title: "Em Alta",
        movies: [
            {
                id: 1,
                title: "Oppenheimer",
                description: "A historia do fisico J. Robert Oppenheimer e seu papel no desenvolvimento da bomba atomica. Um homem que mudou o mundo e se perdeu no peso do que criou.",
                year: 2023,
                duration: "3h",
                rating: "14",
                genre: ["Drama", "Biografia", "Historia"],
                director: "Christopher Nolan",
                cast: ["Cillian Murphy", "Emily Blunt", "Robert Downey Jr."],
                type: "movie",
                playerId: "872585",
                posterUrl: IMG.poster("/8Gxv8gSFCU0XGDykEGv7zR1n2ua.jpg"),
                backdropUrl: IMG.backdrop("/rLb2cwF3Pazuxaj0sRXQ037tGI1.jpg")
            },
            {
                id: 2,
                title: "Duna: Parte Dois",
                description: "Paul Atreides se une aos Fremen em uma jornada de vinganca contra os conspiradores que destruiram sua familia. O deserto guarda profecias, e profecias cobram preco.",
                year: 2024,
                duration: "2h 46min",
                rating: "14",
                genre: ["Ficcao Cientifica", "Aventura", "Drama"],
                director: "Denis Villeneuve",
                cast: ["Timothee Chalamet", "Zendaya", "Austin Butler"],
                type: "movie",
                playerId: "693134",
                posterUrl: IMG.poster("/1pdfLvkbY9ohJlCjQH2CZjjYVvJ.jpg"),
                backdropUrl: IMG.backdrop("/xOMo8BRK7PfcJv9JCnx7s5hj0PX.jpg")
            },
            {
                id: 3,
                title: "Parasita",
                description: "Uma familia pobre se infiltra na casa de uma familia rica, desencadeando uma cadeia de eventos incontrolaveis. Ninguem sai ileso.",
                year: 2019,
                duration: "2h 12min",
                rating: "16",
                genre: ["Thriller", "Drama", "Comedia Negra"],
                director: "Bong Joon-ho",
                cast: ["Song Kang-ho", "Lee Sun-kyun", "Cho Yeo-jeong"],
                type: "movie",
                playerId: "496243",
                posterUrl: IMG.poster("/7IiTTgloJzvGI1TAYymCfbfl3vT.jpg"),
                backdropUrl: IMG.backdrop("/TU9NIjwzjoKPwQHoHshkFcQUCG.jpg")
            },
            {
                id: 4,
                title: "Coringa",
                description: "Em Gotham City, o comediante fracassado Arthur Fleck e levado a loucura e se transforma no criminoso conhecido como Coringa.",
                year: 2019,
                duration: "2h 2min",
                rating: "16",
                genre: ["Drama", "Crime", "Thriller"],
                director: "Todd Phillips",
                cast: ["Joaquin Phoenix", "Robert De Niro", "Zazie Beetz"],
                type: "movie",
                playerId: "475557",
                posterUrl: IMG.poster("/udDclJoHjfjb8Ekgsd4FDteOkCU.jpg"),
                backdropUrl: IMG.backdrop("/n6bUvigpRFqSwmPp1m2YADdbRBc.jpg")
            },
            {
                id: 5,
                title: "Interestelar",
                description: "Um grupo de exploradores viaja atraves de um buraco de minhoca em busca de um novo lar para a humanidade.",
                year: 2014,
                duration: "2h 49min",
                rating: "12",
                genre: ["Ficcao Cientifica", "Drama", "Aventura"],
                director: "Christopher Nolan",
                cast: ["Matthew McConaughey", "Anne Hathaway", "Jessica Chastain"],
                type: "movie",
                playerId: "157336",
                posterUrl: IMG.poster("/gEU2QniE6E77NI6lCU6MxlNBvIx.jpg"),
                backdropUrl: IMG.backdrop("/xJHokMbljvjADYdit5fK5VQsXEG.jpg")
            },
            {
                id: 6,
                title: "The Last of Us",
                description: "Vinte anos apos a destruicao da civilizacao, um sobrevivente endurecido escolta uma garota que pode ser a chave para a cura.",
                year: 2023,
                duration: "2 temporadas",
                rating: "16",
                genre: ["Drama", "Terror", "Aventura"],
                director: "Craig Mazin, Neil Druckmann",
                cast: ["Pedro Pascal", "Bella Ramsey"],
                type: "series",
                playerId: "100088",
                posterUrl: IMG.poster("/uKvVjHNqB5VmOrdxqAt2F7J78ED.jpg"),
                backdropUrl: IMG.backdrop("/uDgy6hyPd82kOHh6I95FLtLnj6p.jpg")
            }
        ]
    },
    {
        id: "popular",
        title: "Populares na SuperFilmes",
        movies: [
            {
                id: 7,
                title: "Clube da Luta",
                description: "Um homem comum encontra um vendedor de sabao carismatico e juntos formam um clube de luta clandestino que evolui para algo muito maior.",
                year: 1999,
                duration: "2h 19min",
                rating: "18",
                genre: ["Drama", "Thriller"],
                director: "David Fincher",
                cast: ["Brad Pitt", "Edward Norton", "Helena Bonham Carter"],
                type: "movie",
                playerId: "550",
                posterUrl: IMG.poster("/pB8BM7pdSp6B6Ih7QZ4DrQ3PmJK.jpg"),
                backdropUrl: IMG.backdrop("/hZkgoQYus5vegHoetLkCJzb17zJ.jpg")
            },
            {
                id: 8,
                title: "O Poderoso Chefao",
                description: "O patriarca de uma dinastia do crime organizado transfere o controle de seu imperio clandestino para seu filho relutante.",
                year: 1972,
                duration: "2h 55min",
                rating: "16",
                genre: ["Crime", "Drama"],
                director: "Francis Ford Coppola",
                cast: ["Marlon Brando", "Al Pacino", "James Caan"],
                type: "movie",
                playerId: "238",
                posterUrl: IMG.poster("/3bhkrj58Vtu7enYsRolD1fZdja1.jpg"),
                backdropUrl: IMG.backdrop("/tmU7GeKVybMWFButWEGl2M4GeiP.jpg")
            },
            {
                id: 9,
                title: "Pulp Fiction",
                description: "Historias interligadas de crime e redentor em Los Angeles, contadas fora de ordem com humor negro e violencia estilizada.",
                year: 1994,
                duration: "2h 34min",
                rating: "18",
                genre: ["Crime", "Drama"],
                director: "Quentin Tarantino",
                cast: ["John Travolta", "Samuel L. Jackson", "Uma Thurman"],
                type: "movie",
                playerId: "680",
                posterUrl: IMG.poster("/d5iIlFn5s0ImszYzBPb8JPIfbXD.jpg"),
                backdropUrl: IMG.backdrop("/suaEOtk1N1sgg2MTM7oZd2cfVp3.jpg")
            },
            {
                id: 10,
                title: "Um Sonho de Liberdade",
                description: "Dois homens presos criam um laco de amizade ao longo de anos, encontrando redencaoo atraves de atos de decencia comum.",
                year: 1994,
                duration: "2h 22min",
                rating: "14",
                genre: ["Drama"],
                director: "Frank Darabont",
                cast: ["Tim Robbins", "Morgan Freeman"],
                type: "movie",
                playerId: "278",
                posterUrl: IMG.poster("/q6y0Go1tsGEsmtFryDOJoF6Emqu.jpg"),
                backdropUrl: IMG.backdrop("/kXfqcdQKsToO0OUXHcrrNCHDBzO.jpg")
            },
            {
                id: 11,
                title: "Matrix",
                description: "Um hacker descobre que a realidade como conhece e uma simulacao criada por maquinas e junta-se a resistencia.",
                year: 1999,
                duration: "2h 16min",
                rating: "14",
                genre: ["Ficcao Cientifica", "Acao"],
                director: "Lana Wachowski, Lilly Wachowski",
                cast: ["Keanu Reeves", "Laurence Fishburne", "Carrie-Anne Moss"],
                type: "movie",
                playerId: "603",
                posterUrl: IMG.poster("/f89U3ADr1oiB1s9GkdPOEpXUk5H.jpg"),
                backdropUrl: IMG.backdrop("/fNG7i7RqMErkcqhohV2a6cV1Ehy.jpg")
            },
            {
                id: 12,
                title: "Vingadores: Ultimato",
                description: "Apos o estalo de Thanos, os Vingadores restantes se unem para reverter a destruicao e restaurar o equilibrio do universo.",
                year: 2019,
                duration: "3h 1min",
                rating: "12",
                genre: ["Acao", "Aventura", "Ficcao Cientifica"],
                director: "Anthony Russo, Joe Russo",
                cast: ["Robert Downey Jr.", "Chris Evans", "Scarlett Johansson"],
                type: "movie",
                playerId: "299534",
                posterUrl: IMG.poster("/or06FN3Dka5tukK1e9sl16pB3iy.jpg"),
                backdropUrl: IMG.backdrop("/7RyHsO4yDXtBv1zUU3oTpHeZ0a3.jpg")
            }
        ]
    },
    {
        id: "series",
        title: "Series em Destaque",
        movies: [
            {
                id: 13,
                title: "Breaking Bad",
                description: "Um professor de quimica com cancer terminal se transforma em um fabricante de metanfetamina para garantir o futuro da familia.",
                year: 2008,
                duration: "5 temporadas",
                rating: "16",
                genre: ["Crime", "Drama", "Thriller"],
                director: "Vince Gilligan",
                cast: ["Bryan Cranston", "Aaron Paul", "Anna Gunn"],
                type: "series",
                playerId: "1396",
                posterUrl: IMG.poster("/ggFHVNu6YYI5L9pCfOacjizRGt.jpg"),
                backdropUrl: IMG.backdrop("/tsRy63Mu5cu8etL1X7ZLyf7UP1M.jpg")
            },
            {
                id: 14,
                title: "Stranger Things",
                description: "Quando um garoto desaparece, uma pequena cidade descobre um misterio envolvendo experimentos secretos e forcas sobrenaturais.",
                year: 2016,
                duration: "4 temporadas",
                rating: "14",
                genre: ["Ficcao Cientifica", "Terror", "Drama"],
                director: "The Duffer Brothers",
                cast: ["Millie Bobby Brown", "Finn Wolfhard", "Winona Ryder"],
                type: "series",
                playerId: "66732",
                posterUrl: IMG.poster("/49WJfeN0moxb9IPfGn8AIqMGskD.jpg"),
                backdropUrl: IMG.backdrop("/56v2KjBlU4XaOv9rVYEQypROD7P.jpg")
            },
            {
                id: 15,
                title: "The Last of Us",
                description: "Vinte anos apos a queda da civilizacao, Joel escolta Ellie atraves de um continente devastado.",
                year: 2023,
                duration: "2 temporadas",
                rating: "16",
                genre: ["Drama", "Terror", "Aventura"],
                director: "Craig Mazin, Neil Druckmann",
                cast: ["Pedro Pascal", "Bella Ramsey"],
                type: "series",
                playerId: "100088",
                posterUrl: IMG.poster("/uKvVjHNqB5VmOrdxqAt2F7J78ED.jpg"),
                backdropUrl: IMG.backdrop("/uDgy6hyPd82kOHh6I95FLtLnj6p.jpg")
            },
            {
                id: 16,
                title: "Dark",
                description: "Quatro familias entrelacadas descobrem uma conspiracao sombria envolvendo viagem no tempo que abrange tres geracoes.",
                year: 2017,
                duration: "3 temporadas",
                rating: "16",
                genre: ["Ficcao Cientifica", "Thriller", "Misterio"],
                director: "Baran bo Odar, Jantje Friese",
                cast: ["Louis Hofmann", "Lisa Vicari", "Maja Schone"],
                type: "series",
                playerId: "70523",
                posterUrl: IMG.poster("/apbrbWs8D9lyOpzYUmdJG3vrc8W.jpg"),
                backdropUrl: IMG.backdrop("/rrGV0RSYY5UwEsAqLYBnb4TIHhO.jpg")
            }
        ]
    },
    {
        id: "action",
        title: "Acao e Aventura",
        movies: [
            {
                id: 17,
                title: "Mad Max: Estrada da Furia",
                description: "Em um mundo pos-apocaliptico, Max se junta a Furiosa para fugir de um tirano que controla o suprimento de agua.",
                year: 2015,
                duration: "2h",
                rating: "16",
                genre: ["Acao", "Aventura", "Ficcao Cientifica"],
                director: "George Miller",
                cast: ["Tom Hardy", "Charlize Theron"],
                type: "movie",
                playerId: "76341",
                posterUrl: IMG.poster("/8tZYtuWezp8JbcsvHYO0O46tFBO.jpg"),
                backdropUrl: IMG.backdrop("/phszHPFVhPHhMZgo0fWTKBDQsJA.jpg")
            },
            {
                id: 18,
                title: "John Wick",
                description: "Um assassino aposentado busca vinganca contra os homens que tiraram tudo dele.",
                year: 2014,
                duration: "1h 41min",
                rating: "16",
                genre: ["Acao", "Thriller"],
                director: "Chad Stahelski",
                cast: ["Keanu Reeves", "Michael Nyqvist", "Alfie Allen"],
                type: "movie",
                playerId: "245891",
                posterUrl: IMG.poster("/fZPSd91yGE9fCcCe6OoQr6E3Bev.jpg"),
                backdropUrl: IMG.backdrop("/umC04Cozeuv8nn3VD510nRiVTTT.jpg")
            },
            {
                id: 19,
                title: "Batman: O Cavaleiro das Trevas",
                description: "Batman enfrenta o Coringa, um criminoso anarquico que mergulha Gotham City no caos.",
                year: 2008,
                duration: "2h 32min",
                rating: "14",
                genre: ["Acao", "Crime", "Drama"],
                director: "Christopher Nolan",
                cast: ["Christian Bale", "Heath Ledger", "Aaron Eckhart"],
                type: "movie",
                playerId: "155",
                posterUrl: IMG.poster("/qJ2tW6WMUDux911r6m7haRef0WH.jpg"),
                backdropUrl: IMG.backdrop("/hkBaDkMWbLaf8B1lsWsKX7Ew3Xq.jpg")
            },
            {
                id: 20,
                title: "Gladiador",
                description: "Um general romano traido busca vinganca contra o imperador corrupto que assassinou sua familia.",
                year: 2000,
                duration: "2h 35min",
                rating: "16",
                genre: ["Acao", "Drama", "Aventura"],
                director: "Ridley Scott",
                cast: ["Russell Crowe", "Joaquin Phoenix"],
                type: "movie",
                playerId: "98",
                posterUrl: IMG.poster("/ty8TGRuvJLPUmAR1H1nRIsgCLin.jpg"),
                backdropUrl: IMG.backdrop("/hND7xAaxxBgaIspp9iMs0CXxNc7.jpg")
            },
            {
                id: 21,
                title: "Missao Impossivel: Efeito Fallout",
                description: "Ethan Hunt e sua equipe correm contra o tempo apos uma missao dar errado.",
                year: 2018,
                duration: "2h 27min",
                rating: "14",
                genre: ["Acao", "Aventura", "Thriller"],
                director: "Christopher McQuarrie",
                cast: ["Tom Cruise", "Henry Cavill", "Ving Rhames"],
                type: "movie",
                playerId: "353081",
                posterUrl: IMG.poster("/AkJQpZp9WoNdj7pLYSjOfr0PPjJ.jpg"),
                backdropUrl: IMG.backdrop("/5qxePyMYDisLe8rJiBYL8HKEyv2.jpg")
            }
        ]
    },
    {
        id: "scifi",
        title: "Ficcao Cientifica",
        movies: [
            {
                id: 22,
                title: "Blade Runner 2049",
                description: "Um jovem blade runner descobre um segredo ha muito enterrado que pode mergulhar o que resta da sociedade no caos.",
                year: 2017,
                duration: "2h 44min",
                rating: "14",
                genre: ["Ficcao Cientifica", "Drama", "Thriller"],
                director: "Denis Villeneuve",
                cast: ["Ryan Gosling", "Harrison Ford", "Ana de Armas"],
                type: "movie",
                playerId: "335984",
                posterUrl: IMG.poster("/gajva2L0rPYkEWjzgFlBXCAVBE5.jpg"),
                backdropUrl: IMG.backdrop("/ilRyazdMJwN05exqhwK4tMKBYZs.jpg")
            },
            {
                id: 23,
                title: "A Origem",
                description: "Um ladrao que rouba segredos corporativos atraves da tecnologia de compartilhamento de sonhos recebe a tarefa inversa: plantar uma ideia.",
                year: 2010,
                duration: "2h 28min",
                rating: "14",
                genre: ["Ficcao Cientifica", "Acao", "Thriller"],
                director: "Christopher Nolan",
                cast: ["Leonardo DiCaprio", "Joseph Gordon-Levitt", "Elliot Page"],
                type: "movie",
                playerId: "27205",
                posterUrl: IMG.poster("/9gk7adHYeDvHkCSEqAvQNLV5Uge.jpg"),
                backdropUrl: IMG.backdrop("/s3TBrRGB1iav7gFOCNx3H31MoES.jpg")
            },
            {
                id: 24,
                title: "Interestelar",
                description: "Um grupo de exploradores viaja atraves de um buraco de minhoca em busca de um novo lar para a humanidade.",
                year: 2014,
                duration: "2h 49min",
                rating: "12",
                genre: ["Ficcao Cientifica", "Drama", "Aventura"],
                director: "Christopher Nolan",
                cast: ["Matthew McConaughey", "Anne Hathaway", "Jessica Chastain"],
                type: "movie",
                playerId: "157336",
                posterUrl: IMG.poster("/gEU2QniE6E77NI6lCU6MxlNBvIx.jpg"),
                backdropUrl: IMG.backdrop("/xJHokMbljvjADYdit5fK5VQsXEG.jpg")
            },
            {
                id: 25,
                title: "Alien: O Oitavo Passageiro",
                description: "A tripulacao da nave comercial Nostromo e despertada para investigar um sinal de socorro e encontra uma forma de vida mortal.",
                year: 1979,
                duration: "1h 57min",
                rating: "16",
                genre: ["Ficcao Cientifica", "Terror"],
                director: "Ridley Scott",
                cast: ["Sigourney Weaver", "Tom Skerritt", "John Hurt"],
                type: "movie",
                playerId: "348",
                posterUrl: IMG.poster("/vfrQk5IPjeG56Ae0jXNJUJyGk6T.jpg"),
                backdropUrl: IMG.backdrop("/AmR3JG1VQVxU8TfAvljUhfSFUOx.jpg")
            },
            {
                id: 26,
                title: "O Chegado",
                description: "Uma linguista e recrutada para se comunicar com alienigenas que chegaram a Terra antes que tensoes globais levem a guerra.",
                year: 2016,
                duration: "1h 56min",
                rating: "12",
                genre: ["Ficcao Cientifica", "Drama", "Misterio"],
                director: "Denis Villeneuve",
                cast: ["Amy Adams", "Jeremy Renner", "Forest Whitaker"],
                type: "movie",
                playerId: "329865",
                posterUrl: IMG.poster("/x2FJsf1ElAgr63Y3PNPtJrcmpoe.jpg"),
                backdropUrl: IMG.backdrop("/yIZ1xendyqKvY3FGeeUYUd5X9Mm.jpg")
            }
        ]
    },
    {
        id: "horror",
        title: "Terror e Suspense",
        movies: [
            {
                id: 27,
                title: "Hereditario",
                description: "Apos a morte da matriarca, uma familia comeca a desvendar segredos sombrios e aterrorizantes sobre sua ancestralidade.",
                year: 2018,
                duration: "2h 7min",
                rating: "16",
                genre: ["Terror", "Misterio", "Thriller"],
                director: "Ari Aster",
                cast: ["Toni Collette", "Alex Wolff", "Milly Shapiro"],
                type: "movie",
                playerId: "493922",
                posterUrl: IMG.poster("/p9fmuz2Oj3HtEJEqbIwkFGUhVXD.jpg"),
                backdropUrl: IMG.backdrop("/yVwiOMIGf7Pg9pOHQkQJlMxVpdL.jpg")
            },
            {
                id: 28,
                title: "O Iluminado",
                description: "Uma familia se muda para um hotel isolado para o inverno, onde uma presenca sombria leva o pai a violencia.",
                year: 1980,
                duration: "2h 26min",
                rating: "16",
                genre: ["Terror", "Thriller"],
                director: "Stanley Kubrick",
                cast: ["Jack Nicholson", "Shelley Duvall"],
                type: "movie",
                playerId: "694",
                posterUrl: IMG.poster("/nRj5511mZdTl4saWEPoj9QroTIu.jpg"),
                backdropUrl: IMG.backdrop("/mmd1HnuvAzFc4iuVJcnBrhDNEKr.jpg")
            },
            {
                id: 29,
                title: "Corra!",
                description: "Um jovem afro-americano visita a familia de sua namorada branca e descobre algo perturbador.",
                year: 2017,
                duration: "1h 44min",
                rating: "16",
                genre: ["Terror", "Thriller", "Misterio"],
                director: "Jordan Peele",
                cast: ["Daniel Kaluuya", "Allison Williams", "Bradley Whitford"],
                type: "movie",
                playerId: "419430",
                posterUrl: IMG.poster("/tFXcEccSQMf3ZhfndKBYlmJdDzL.jpg"),
                backdropUrl: IMG.backdrop("/sGfRfF5ez9an1u0jJMB0OcCEeWf.jpg")
            },
            {
                id: 30,
                title: "O Silencio dos Inocentes",
                description: "Uma jovem agente do FBI busca a ajuda de um psiquiatra canibal preso para capturar outro serial killer.",
                year: 1991,
                duration: "1h 58min",
                rating: "18",
                genre: ["Thriller", "Crime", "Terror"],
                director: "Jonathan Demme",
                cast: ["Jodie Foster", "Anthony Hopkins"],
                type: "movie",
                playerId: "274",
                posterUrl: IMG.poster("/rplLJ2h3vOQWLl3MzLE0S0nVnTQ.jpg"),
                backdropUrl: IMG.backdrop("/mfwq2nMBzArzQxoY8sGfsTQSPnG.jpg")
            }
        ]
    },
    {
        id: "drama",
        title: "Dramas Premiados",
        movies: [
            {
                id: 31,
                title: "A Lista de Schindler",
                description: "Na Polonia ocupada, o empresario Oskar Schindler salva mais de mil refugiados judeus do Holocausto.",
                year: 1993,
                duration: "3h 15min",
                rating: "14",
                genre: ["Drama", "Historia", "Guerra"],
                director: "Steven Spielberg",
                cast: ["Liam Neeson", "Ralph Fiennes", "Ben Kingsley"],
                type: "movie",
                playerId: "424",
                posterUrl: IMG.poster("/sF1U4EUQS8YHUYjNl3pMGNIQCF0.jpg"),
                backdropUrl: IMG.backdrop("/loRmRzQXZeqG78TqZuyCSlEQfZj.jpg")
            },
            {
                id: 32,
                title: "Cidade de Deus",
                description: "Dois garotos crescem em uma vizinhanca violenta do Rio de Janeiro. Um se torna fotografo, o outro se torna traficante.",
                year: 2002,
                duration: "2h 10min",
                rating: "16",
                genre: ["Crime", "Drama"],
                director: "Fernando Meirelles, Katia Lund",
                cast: ["Alexandre Rodrigues", "Leandro Firmino", "Seu Jorge"],
                type: "movie",
                playerId: "598",
                posterUrl: IMG.poster("/k7eYdxG4bqGKjS2pDKGBfbTBBgD.jpg"),
                backdropUrl: IMG.backdrop("/k4I5QaLYQVx0SLsMq0KjPjbLxIH.jpg")
            },
            {
                id: 33,
                title: "O Pianista",
                description: "Um musico polones luta pela sobrevivencia durante a ocupacao nazista de Varsovia.",
                year: 2002,
                duration: "2h 30min",
                rating: "14",
                genre: ["Drama", "Guerra", "Biografia"],
                director: "Roman Polanski",
                cast: ["Adrien Brody", "Thomas Kretschmann"],
                type: "movie",
                playerId: "423",
                posterUrl: IMG.poster("/2hFvxCCWrTmCYXPcRkPPKJvncQe.jpg"),
                backdropUrl: IMG.backdrop("/bVDFaPGvaxr7h0QvIqgqMiGJNUf.jpg")
            },
            {
                id: 34,
                title: "Green Book",
                description: "Um segurança italo-americano dirige um pianista negro numa turnê pelo sul dos EUA nos anos 60.",
                year: 2018,
                duration: "2h 10min",
                rating: "12",
                genre: ["Drama", "Comedia", "Biografia"],
                director: "Peter Farrelly",
                cast: ["Viggo Mortensen", "Mahershala Ali"],
                type: "movie",
                playerId: "490132",
                posterUrl: IMG.poster("/7BsvSuDQuoqhWmU2fL7W2GOcZHU.jpg"),
                backdropUrl: IMG.backdrop("/78PjwaykLY2QqhMfWRDvmfbC6EV.jpg")
            }
        ]
    },
    {
        id: "comedy",
        title: "Comedias",
        movies: [
            {
                id: 35,
                title: "Se Beber, Nao Case!",
                description: "Tres amigos acordam em Las Vegas sem memoria da noite anterior e precisam encontrar o noivo desaparecido.",
                year: 2009,
                duration: "1h 40min",
                rating: "14",
                genre: ["Comedia"],
                director: "Todd Phillips",
                cast: ["Bradley Cooper", "Ed Helms", "Zach Galifianakis"],
                type: "movie",
                playerId: "18785",
                posterUrl: IMG.poster("/uluhlXubGu1VxkT7S0NkMB0nIeL.jpg"),
                backdropUrl: IMG.backdrop("/uF8TlJLhstGtVdHfagPZYZqkXmE.jpg")
            },
            {
                id: 36,
                title: "Superbad",
                description: "Dois amigos inseparaveis tentam garantir alcool para uma festa antes da formatura.",
                year: 2007,
                duration: "1h 53min",
                rating: "16",
                genre: ["Comedia"],
                director: "Greg Mottola",
                cast: ["Michael Cera", "Jonah Hill", "Christopher Mintz-Plasse"],
                type: "movie",
                playerId: "8363",
                posterUrl: "https://m.media-amazon.com/images/M/MV5BMTcwMTA1NDYxM15BMl5BanBnXkFtZTcwMDMxMDQ2Mw@@._V1_FMjpg_UX1000_.jpg",
                backdropUrl: "https://m.media-amazon.com/images/M/MV5BMTcwMTA1NDYxM15BMl5BanBnXkFtZTcwMDMxMDQ2Mw@@._V1_FMjpg_UX1000_.jpg"
            },
            {
                id: 37,
                title: "O Grande Hotel Budapeste",
                description: "Um lenda concierge e seu protegido se envolvem em intrigas familiares, roubo de arte e um continente em transformacao.",
                year: 2014,
                duration: "1h 39min",
                rating: "12",
                genre: ["Comedia", "Drama", "Aventura"],
                director: "Wes Anderson",
                cast: ["Ralph Fiennes", "Tony Revolori", "Saoirse Ronan"],
                type: "movie",
                playerId: "120467",
                posterUrl: IMG.poster("/eWdyYQreja6JGCzqHWXpWHDrrPo.jpg"),
                backdropUrl: IMG.backdrop("/xN6KMMbUrj3dJJBMRkzJvSFKGKj.jpg")
            }
        ]
    },
    {
        id: "animation",
        title: "Animacao",
        movies: [
            {
                id: 38,
                title: "Homem-Aranha no Aranhaverso",
                description: "Miles Morales se torna o Homem-Aranha e encontra versoes de si mesmo de outras dimensoes.",
                year: 2018,
                duration: "1h 57min",
                rating: "10",
                genre: ["Animacao", "Acao", "Aventura"],
                director: "Peter Ramsey, Bob Persichetti, Rodney Rothman",
                cast: ["Shameik Moore", "Jake Johnson", "Hailee Steinfeld"],
                type: "movie",
                playerId: "324857",
                posterUrl: IMG.poster("/iiZZdoQBEYBv6id8su7ImL0oCbD.jpg"),
                backdropUrl: IMG.backdrop("/7d6EY00g1c39SGZOoCJ5Py9nNth.jpg")
            },
            {
                id: 39,
                title: "Spirited Away",
                description: "Uma garota de 10 anos entra em um mundo de espiritos e precisa trabalhar para libertar seus pais.",
                year: 2001,
                duration: "2h 5min",
                rating: "L",
                genre: ["Animacao", "Fantasia", "Aventura"],
                director: "Hayao Miyazaki",
                cast: ["Rumi Hiiragi", "Miyu Irino"],
                type: "movie",
                playerId: "129",
                posterUrl: IMG.poster("/39wmItIWsg5sZMyRUHLkWBcuVCM.jpg"),
                backdropUrl: IMG.backdrop("/Ab8mkHmkYADjUvaW4b3FmNyGcMu.jpg")
            },
            {
                id: 40,
                title: "Divertida Mente",
                description: "As emocoes de uma garota de 11 anos entram em conflito quando ela se muda para uma nova cidade.",
                year: 2015,
                duration: "1h 35min",
                rating: "L",
                genre: ["Animacao", "Comedia", "Drama"],
                director: "Pete Docter",
                cast: ["Amy Poehler", "Phyllis Smith", "Bill Hader"],
                type: "movie",
                playerId: "150540",
                posterUrl: IMG.poster("/2H1TmgdfNdsKlUfjHde0VQYPVLT.jpg"),
                backdropUrl: IMG.backdrop("/j29ekbcLmBvNiGqIm1ODHnJXkVW.jpg")
            }
        ]
    },
    {
        id: "war",
        title: "Guerra e Historia",
        movies: [
            {
                id: 41,
                title: "1917",
                description: "Dois soldados britanicos recebem a missao impossivel de entregar uma mensagem que pode salvar 1600 vidas.",
                year: 2019,
                duration: "1h 59min",
                rating: "14",
                genre: ["Guerra", "Drama", "Thriller"],
                director: "Sam Mendes",
                cast: ["George MacKay", "Dean-Charles Chapman"],
                type: "movie",
                playerId: "530915",
                posterUrl: IMG.poster("/iZf0KyrE25z1sage4SYFLCCrMi9.jpg"),
                backdropUrl: IMG.backdrop("/nrtbv6Cew7qC7k9GsYSf5uSmuWe.jpg")
            },
            {
                id: 42,
                title: "Dunkirk",
                description: "Soldados aliados cercados pelo inimigo lutam pela sobrevivencia nas praias e mares de Dunkirk.",
                year: 2017,
                duration: "1h 46min",
                rating: "14",
                genre: ["Guerra", "Drama", "Historia"],
                director: "Christopher Nolan",
                cast: ["Fionn Whitehead", "Tom Glynn-Carney", "Harry Styles"],
                type: "movie",
                playerId: "374720",
                posterUrl: IMG.poster("/ebSnODDg9lbsMIaWg2uAbjn7TO5.jpg"),
                backdropUrl: IMG.backdrop("/4yjJNAgXB0zFqxdUFqJnaPUbzGx.jpg")
            },
            {
                id: 43,
                title: "O Resgate do Soldado Ryan",
                description: "Apos o Dia D, um grupo de soldados parte em missao para trazer de volta um paraquedista cujo tres irmaos morreram em combate.",
                year: 1998,
                duration: "2h 49min",
                rating: "16",
                genre: ["Guerra", "Drama"],
                director: "Steven Spielberg",
                cast: ["Tom Hanks", "Matt Damon", "Tom Sizemore"],
                type: "movie",
                playerId: "857",
                posterUrl: IMG.poster("/uqx37cS8cpHg8g3Yf9U5wna6DoU.jpg"),
                backdropUrl: IMG.backdrop("/gRtLcCQOpYUIOThbVxTzjJiPodo.jpg")
            }
        ]
    },
    {
        id: "anime",
        title: "Animes",
        movies: [
            {
                id: 100,
                title: "Attack on Titan",
                description: "A humanidade vive confinada dentro de muralhas para se proteger dos Titans, criaturas gigantes que devoram pessoas. Eren Yeager jura extermina-los.",
                year: 2013,
                duration: "4 temporadas",
                rating: "16",
                genre: ["Anime", "Acao", "Drama", "Fantasia"],
                director: "Tetsuro Araki, Masashi Koizuka",
                cast: ["Yuki Kaji", "Yui Ishikawa", "Marina Inoue"],
                type: "series",
                playerId: "1429",
                posterUrl: IMG.poster("/sHim6U0ANsbzxcmNRYuIubBVXaz.jpg"),
                backdropUrl: IMG.backdrop("/w8TAq0SmpkFbJjJqYsfSM0JRfMm.jpg")
            },
            {
                id: 101,
                title: "Demon Slayer",
                description: "Tanjiro se torna um cacador de demonios apos sua familia ser massacrada e sua irma transformada em demonio.",
                year: 2019,
                duration: "4 temporadas",
                rating: "14",
                genre: ["Anime", "Acao", "Fantasia"],
                director: "Haruo Sotozaki",
                cast: ["Natsuki Hanae", "Akari Kito", "Hiro Shimono"],
                type: "series",
                playerId: "85937",
                posterUrl: IMG.poster("/xUfRZu2mi8jH6SzQEJ1CtjM5Dkn.jpg"),
                backdropUrl: IMG.backdrop("/nTvM4MHqNjHIvAr3Iyg2Ej3FMMo.jpg")
            },
            {
                id: 102,
                title: "Jujutsu Kaisen",
                description: "Yuji Itadori engole um dedo amaldicoado e se torna o receptaculo de Sukuna, entrando para o mundo dos feiticeiros.",
                year: 2020,
                duration: "2 temporadas",
                rating: "16",
                genre: ["Anime", "Acao", "Sobrenatural"],
                director: "Sunghoo Park",
                cast: ["Junya Enoki", "Yuma Uchida", "Asami Seto"],
                type: "series",
                playerId: "95479",
                posterUrl: IMG.poster("/hFWP5HkbVEe40kXVQzUQd3FnJkx.jpg"),
                backdropUrl: IMG.backdrop("/fHpKWd9ayzSk8OiSw4FDBWVHjMa.jpg")
            },
            {
                id: 103,
                title: "Death Note",
                description: "Um estudante encontra um caderno sobrenatural que mata qualquer pessoa cujo nome seja escrito nele.",
                year: 2006,
                duration: "1 temporada",
                rating: "16",
                genre: ["Anime", "Thriller", "Sobrenatural", "Misterio"],
                director: "Tetsuro Araki",
                cast: ["Mamoru Miyano", "Kappei Yamaguchi"],
                type: "series",
                playerId: "13931",
                posterUrl: IMG.poster("/g8hHbsRadHTYxJGdIhMnbhBnJCU.jpg"),
                backdropUrl: IMG.backdrop("/s8jJnfgJcFjJNnBqBCGFBG0aYBm.jpg")
            },
            {
                id: 104,
                title: "Naruto Shippuden",
                description: "Naruto retorna apos dois anos de treinamento para enfrentar a organizacao Akatsuki e trazer Sasuke de volta.",
                year: 2007,
                duration: "21 temporadas",
                rating: "14",
                genre: ["Anime", "Acao", "Aventura"],
                director: "Hayato Date",
                cast: ["Junko Takeuchi", "Chie Nakamura", "Noriaki Sugiyama"],
                type: "series",
                playerId: "31910",
                posterUrl: IMG.poster("/vauCwRcBfUV7BOoKMoDQxJkxJTp.jpg"),
                backdropUrl: IMG.backdrop("/wD7jJnIhRZqJGQfJHjGkNjKqJQw.jpg")
            },
            {
                id: 105,
                title: "One Piece",
                description: "Monkey D. Luffy e sua tripulacao navegam pelo Grand Line em busca do maior tesouro do mundo, o One Piece.",
                year: 1999,
                duration: "20+ temporadas",
                rating: "12",
                genre: ["Anime", "Acao", "Aventura", "Comedia"],
                director: "Konosuke Uda, Munehisa Sakai",
                cast: ["Mayumi Tanaka", "Kazuya Nakai", "Akemi Okamura"],
                type: "series",
                playerId: "37854",
                posterUrl: IMG.poster("/cMD9Ygz11zjJzAovURpO75Qg7rT.jpg"),
                backdropUrl: IMG.backdrop("/2dfS5AqJnGqKkGjGMqJdAqFkIjD.jpg")
            },
            {
                id: 106,
                title: "My Hero Academia",
                description: "Em um mundo onde quase todos tem superpoderes, Izuku Midoriya nasce sem nenhum, mas sonha em ser heroi.",
                year: 2016,
                duration: "6 temporadas",
                rating: "12",
                genre: ["Anime", "Acao", "Superpoderes"],
                director: "Kenji Nagasaki",
                cast: ["Daiki Yamashita", "Kenta Miyake", "Nobuhiko Okamoto"],
                type: "series",
                playerId: "65930",
                posterUrl: IMG.poster("/ivRmGFqJnXbXBYjGnFjXbJkOxVc.jpg"),
                backdropUrl: IMG.backdrop("/jOz6ELhXsCqJnBnBqJtGQw1HqJN.jpg")
            },
            {
                id: 107,
                title: "Fullmetal Alchemist: Brotherhood",
                description: "Dois irmaos buscam a Pedra Filosofal para restaurar seus corpos apos uma transmutacao humana dar errado.",
                year: 2009,
                duration: "1 temporada",
                rating: "14",
                genre: ["Anime", "Acao", "Aventura", "Drama"],
                director: "Yasuhiro Irie",
                cast: ["Romi Paku", "Rie Kugimiya"],
                type: "series",
                playerId: "31911",
                posterUrl: IMG.poster("/5ZFUEOULaVmlCp0Xf4SjJwrkYBq.jpg"),
                backdropUrl: IMG.backdrop("/rqbCbjB19amtOtF4bb3fxYeJxv2.jpg")
            },
            {
                id: 108,
                title: "Your Name",
                description: "Dois adolescentes que nunca se conheceram descobrem que estao trocando de corpo misteriosamente.",
                year: 2016,
                duration: "1h 46min",
                rating: "L",
                genre: ["Anime", "Romance", "Fantasia", "Drama"],
                director: "Makoto Shinkai",
                cast: ["Ryunosuke Kamiki", "Mone Kamishiraishi"],
                type: "movie",
                playerId: "372058",
                posterUrl: IMG.poster("/q719jXXEzOoYaps6babgKnONONZ.jpg"),
                backdropUrl: IMG.backdrop("/nvsdGJHqJdQJGqJCnXJeFqJnJNn.jpg")
            },
            {
                id: 109,
                title: "Demon Slayer: Mugen Train",
                description: "Tanjiro e os Hashiras enfrentam um demonio poderoso dentro de um trem em movimento.",
                year: 2020,
                duration: "1h 57min",
                rating: "14",
                genre: ["Anime", "Acao", "Fantasia"],
                director: "Haruo Sotozaki",
                cast: ["Natsuki Hanae", "Akari Kito", "Satoshi Hino"],
                type: "movie",
                playerId: "635302",
                posterUrl: IMG.poster("/h8Rb9gBr4u4IqI9UxJnJhJnJqJp.jpg"),
                backdropUrl: IMG.backdrop("/jDhXIFjfdJkeJpLJnJnJnJnJnJn.jpg")
            },
            {
                id: 110,
                title: "Solo Leveling",
                description: "O cacador mais fraco da humanidade recebe um poder misterioso que o permite evoluir sem limites.",
                year: 2024,
                duration: "2 temporadas",
                rating: "14",
                genre: ["Anime", "Acao", "Fantasia"],
                director: "Shunsuke Nakashige",
                cast: ["Taito Ban", "Genta Nakamura"],
                type: "series",
                playerId: "225613",
                posterUrl: IMG.poster("/geCRueV3ElhRTr0xtJuEWJtITdV.jpg"),
                backdropUrl: IMG.backdrop("/xJHokMbljvjADYdit5fK5VQsXEG.jpg")
            },
            {
                id: 111,
                title: "Chainsaw Man",
                description: "Denji se funde com seu cachorro-demônio Pochita e se transforma no Chainsaw Man, cacando demonios para sobreviver.",
                year: 2022,
                duration: "1 temporada",
                rating: "16",
                genre: ["Anime", "Acao", "Terror", "Sobrenatural"],
                director: "Ryu Nakayama",
                cast: ["Kikunosuke Toya", "Tomori Kusunoki"],
                type: "series",
                playerId: "114410",
                posterUrl: IMG.poster("/npdB6eGRz7Rl0tYJMaGqjLmJpJf.jpg"),
                backdropUrl: IMG.backdrop("/w8RnQyJGqJnJnJnJnJnJnJnJnJn.jpg")
            },
            {
                id: 112,
                title: "Spy x Family",
                description: "Um espiao, uma assassina e uma telepata formam uma familia falsa, cada um escondendo segredos do outro.",
                year: 2022,
                duration: "2 temporadas",
                rating: "12",
                genre: ["Anime", "Comedia", "Acao"],
                director: "Kazuhiro Furuhashi",
                cast: ["Takuya Eguchi", "Atsumi Tanezaki", "Saori Hayami"],
                type: "series",
                playerId: "122608",
                posterUrl: IMG.poster("/bJQJnJnJnJnJnJnJnJnJnJnJnJn.jpg"),
                backdropUrl: IMG.backdrop("/cJQJnJnJnJnJnJnJnJnJnJnJnJn.jpg")
            }
        ]
    }
];

/**
 * Hero/Banner principal.
 */
const FEATURED = {
    id: 2,
    title: "Duna: Parte Dois",
    description: "Paul Atreides se une aos Fremen numa jornada de vinganca contra os conspiradores que destruiram sua familia. Diante da escolha entre o amor da sua vida e o destino do universo conhecido, ele se esforca para impedir um futuro terrivel que so ele pode prever.",
    year: 2024,
    duration: "2h 46min",
    rating: "14",
    genre: ["Ficcao Cientifica", "Aventura", "Drama"],
    type: "movie",
    playerId: "693134",
    backdropUrl: IMG.backdrop("/xOMo8BRK7PfcJv9JCnx7s5hj0PX.jpg")
};

/**
 * Minha Lista (favoritos do usuario) - com persistencia em localStorage.
 */
let MY_LIST = JSON.parse(localStorage.getItem('superfilmes_mylist') || '[]');

/**
 * Salva MY_LIST no localStorage.
 */
function saveMyList() {
    localStorage.setItem('superfilmes_mylist', JSON.stringify(MY_LIST));
}

/**
 * Adiciona filme a Minha Lista.
 */
function addToMyList(movie) {
    if (!MY_LIST.find(m => m.id === movie.id)) {
        MY_LIST.push(movie);
        saveMyList();
        return true;
    }
    return false;
}

/**
 * Remove filme da Minha Lista.
 */
function removeFromMyList(movieId) {
    MY_LIST = MY_LIST.filter(m => m.id !== movieId);
    saveMyList();
}

/**
 * Verifica se filme esta na Minha Lista.
 */
function isInMyList(movieId) {
    return MY_LIST.some(m => m.id === movieId);
}

/**
 * Gera a URL do player EmbedMovies com autoplay.
 */
function getPlayerUrl(item) {
    if (item.type === "series") {
        return "https://myembed.biz/serie/" + item.playerId + "?autoplay=1";
    }
    return "https://myembed.biz/filme/" + item.playerId + "?autoplay=1";
}

function getEpisodeUrl(item, season, episode) {
    return "https://myembed.biz/serie/" + item.playerId + "/" + season + "/" + episode;
}
