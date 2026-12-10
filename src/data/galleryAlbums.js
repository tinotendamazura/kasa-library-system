// Albums shown on the Gallery page. "folder" is the folder name in Firebase Storage under kasa_gallery/.
export const albums = [
  { folder: 'Social_Sundays', name: 'Social Sundays' },
  { folder: 'Lords_Supper', name: "Lord's Supper" },
  { folder: 'Games', name: 'Games' },
  { folder: 'Chewsday_Service', name: 'Chewsday Service' },
  { folder: 'Sabbath_Shots', name: 'Sabbath Shots' },
  { folder: 'Individual_Shots', name: 'Individual Shots' },
  { folder: 'GYD_Shots', name: 'GYD Shots' },
  { folder: 'Kasa_dinner', name: 'KASA Dinner' },
  { folder: 'PCM_day', name: 'PCM Day' },
];

// Optional captions, keyed by "folder/file name". Without one, the album name is shown.
// Example: 'Social_Sundays/IMG_4016.MOV': 'Games on the lawn',
export const captions = {};
