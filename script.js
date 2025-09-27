const global = {
    currentPage: window.location.pathname
}
var audio = document.getElementsByTagName('audio');
var playlist = $('#playlist');
var tracks = playlist.find('li a');
var current = 0;

const songs = [
        {
            id: 1,
            title: "Everybody Dance",
            year: "1977",
            artist: "Chic",
            image: "everybody_dance.jpg",
            src: "https://www.dbfunk.co.uk/audio/Everybody_Dance.mp3"
        },
      {
            id:2,
            title: "Don't Leave Me This Way",
            year: "1986",
            artist: "The Communards",
            image: "communards.jpg",
            src: "https://www.dbfunk.co.uk/audio/Dont_Leave_Me_This_Way.mp3"
        },
      {
            id:3,
            title: "Le Freak",
            year: "1978",
            artist: "Chic",
            image: "le_freak.jpg",
            src:"https://www.dbfunk.co.uk/audio/Le_Freak.mp3"
        },
    ];

            switch(global.currentPage){
        case '/':
        case '/home':
        case '/index.html':
        initPlayer();
        break;
    }

function initPlayer(){

    len = tracks.length -1;
    audio[0].volume = 1;


    createPlaylist();


    audio[0].addEventListener('ended',function(e){
        current++;
        if(current == len){
            current = 0;
            link = playlist.find('a')[0];
            showInfo(link);
        } else {
            link = playlist.find('a')[current];

            showInfo(link); 
            
        }


        run($(link),audio[0]);
      
        songs.forEach((song) => {
            link = playlist.find('li')[current];  
        });

          showInfo(link);
        
          
    });
    

}
    // End of init player


function showInfo(song) {

            const titleDiv = document.querySelector('.track-title-text');
            const artistDiv = document.querySelector('.track-artist');
            const yearDiv = document.querySelector('.track-year');
            const imageDiv = document.querySelector('.track-image');

    const title = song.getAttribute('data-title');
    const year = song.getAttribute('data-year');
    const artist = song.getAttribute('data-artist');
    const image = song.getAttribute('data-image');

  titleDiv.innerHTML = title;
  yearDiv.innerHTML = year;
  artistDiv.innerHTML = artist;
  imageDiv.firstChild.setAttribute("src", "./images/" + image);

}

    function createPlaylist(){

        songs.forEach((song) => {

            const li = document.createElement('li');
            li.setAttribute("src", song.src);
            li.setAttribute("data-id", song.id);
            li.setAttribute("data-title", song.title);
            li.setAttribute("data-artist", song.artist);
            li.setAttribute("data-year", song.year);
            li.setAttribute("data-image", song.image);

            const link = document.createElement('a');
            link.setAttribute("href", song.src);
            link.text = song.title;
            li.appendChild(link);

        document.getElementById("playlist").appendChild(li);

       
       
        }
    );


        playlist.find('a').click(function(e){
            e.preventDefault();
            link = $(this);
            current = link.parent().index();
            run(link, audio[0]);

            const trackTitle = $(this).closest('li').data('title');
            const trackArtist = $(this).closest('li').data('artist');
            const trackYear = $(this).closest('li').data('year');
            const trackImage = $(this).closest('li').data('image');

            const title = document.querySelector('.track-title-text');
            const artist = document.querySelector('.track-artist');
            const year = document.querySelector('.track-year');
            const image = document.querySelector('.track-image');

            title.innerHTML = trackTitle;
            artist.innerHTML = trackArtist;
            year.innerHTML = trackYear;
            image.firstChild.setAttribute("src", "./images/" + trackImage);


            audio[0].addEventListener('pause', function(e){
                    // for later
            });

            audio[0].addEventListener('play', function(e){    
                // for later
    });
  

        });
    }




function run(link, player){
        player.src = link.attr('href');
        par = link.parent();
        par.addClass('active').siblings().removeClass('active');
        
        audio[0].load();
        audio[0].play();
  
}