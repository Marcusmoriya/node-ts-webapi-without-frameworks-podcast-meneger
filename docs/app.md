# Podcast SPFC


### Descrisão
Um app estilo netflix, aonde possa centralizar diferemtes episodios podcast separados por categorias

### Dominio
Podcasts feitos em video

### Features 
-Listar os episodios podcasts em sessões de categorias
  - [saude, bodybuilder, mentalidade, humor]

- Filtrar episodios por nome de podcast.

## Como

-Listar os episodios podcasts em sessões de categorias

### Como vou implementar

GET: Retorna lista de episodio

 response:
    ```js
     [
     {
        podcastName:"flow",
        episode:"CBUM - Flow 319",
        videoId:"pQSuQmUfS30"
        cover: "https://i.ytimg.com/vi/pQSuQmUfS30/hq720.jpg?sqp=-…BACGAY4AUAB&rs=AOn4CLCeNGQeHGq3EN9VBoh7CCsKQU0L4Q",
        link: "https://www.youtube.com/watch?v=pQSuQmUfS30&pp=ygUJY2J1bSBmbG930gcJCbIJAYcqIYzv"
        category: ["Saude", "bodybuilder"]
     }
     ]
    ```
