const express = require('express');
const app = express();
const port = 2435;

const movieNames = [
    {
        id: 1,
        title: 'The Days of Jackal',
        dateReleased: 2024,
        author: 'Frederick Forsyth',
        link: 'https://9jarocks.net/videodownload/the-day-of-the-jackal-season-1-id309009.html'
    },
    {
        id: 2,
        title: 'The Night Agent',
        dateReleased: 'January 15, 2019',
        author: 'Matthew Quirk',
        link: 'https://9jarocks.net/videodownload/the-night-agent-season-1-complete-id242594.html'
    },
    {
        id: 3,
        title: 'War Machine',
        dateReleased: 'March 6, 2026',
        author: 'Patrick Hughes',
        link: 'https://wildshare.net/805b6ea3060e410d/War.Machine.2026.NaijaPrey.com.mkv'
    },
    {
        id: 4,
        title: 'Crime101',
        dateReleased: 2026,
        author: 'Don Winslow',
        link: 'https://wildshare.net/f7635c975d3984eb/Crime.101.2026.NaijaPrey.com.mkv'
    },
    {
        id: 5,
        title: 'All American',
        dateReleased: 'October 10, 2018',
        author: 'April Blair',
        link: 'https://9jarocks.net/videodownload/all-american-season-1-4-complete-id312374.html'
    },
    {
        id: 6,
        title: 'The Shadow Edge',
        dateReleased: 2025,
        author: ' Larry Yang',
        link: 'https://loadedfiles.org/b9905458fedb1ce9/The.Shadows.Edge.2025.540p.x265.AAC.[9jaRocks.Com].mkv'
    },
    {
        id: 7,
        title: 'The Last of Us',
        dateReleased: 'Early 2025',
        author: 'Craig Mazin & Neil Druckmann',
        link: 'https://www.9jarocks.net/videodownload/the-last-of-us-season-1-id238783.html'
    },
    {
        id: 8,
        title: 'Peacemaker',
        dateReleased: 'August 2025',
        author: 'James Gunn',
        link: 'https://www.9jarocks.net/videodownload/peacemaker-season-1-id206129.html'
    },
    {
        id: 9,
        title: 'The Terminal List: Dark Wolf',
        dateReleased: '2025 (Expected)',
        author: 'David DiGilio',
        link: 'https://www.9jarocks.net/videodownload/the-terminal-list-dark-wolf-season-1-id346321.html'
    },
    {
        id: 10,
        title: 'Tulsa King',
        dateReleased: 2024,
        author: 'Taylor Sheridan',
        link: 'https://www.9jarocks.net/videodownload/tulsa-king-season-1-id232190.html'
    },
    {
        id: 11,
        title: 'Tracker',
        dateReleased: 2024,
        author: 'Ben H. Winters',
        link: 'https://www.9jarocks.net/videodownload/tracker-season-1-episode-1-added-id286703.html'
    },
    {
        id: 12,
        title: 'House of the Dragon',
        dateReleased: 2024,
        author: 'Ryan Condal',
        link: 'https://www.9jarocks.net/videodownload/house-of-the-dragon-season-1-id226419.html'
    },
    {
        id: 13,
        title: 'Daredevil: Born Again',
        dateReleased: 'March 4, 2025',
        author: 'Dario Scardapane',
        link: ''
    },
    {
        id: 14,
        title: 'The Old Man',
        dateReleased: 'September 12, 2024',
        author: 'Jonathan E. Steinberg & Robert Levine',
        link: 'https://www.9jarocks.net/videodownload/the-old-man-season-1-id220419.html'
    },
    {
        id: 15,
        title: 'Reacher',
        dateReleased: 'February 2025',
        author: 'Nick Santora',
        link: 'https://www.9jarocks.net/videodownload/reacher-season-1-episode-1-8-complete-id208844.html'
    }
]

app.get('/home', (req, res) => {
    res.sendFile(__dirname + '/index.html')
})

app.get('/signup', (req, res) => {
    res.sendFile(__dirname + '/signup.html')
})

app.get('/signin', (req, res) => {
    res.sendFile(__dirname + '/signin.html')
})

app.get('/api/movies', (req, res) => {
    res.json(movieNames)
})

app.listen(port, () =>{
    console.log(`Server is running on port ${port}`);
})