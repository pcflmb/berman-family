// POLYFILLS
if (!String.prototype.startsWith) {
  String.prototype.startsWith = function(searchString, position){
    return this.substr(position || 0, searchString.length) === searchString;
  };
}

// Collection details are generated here ---------------------------------------------------
function buildAllCollections() {
  var photoCollections = [];
  function addPhotoCollection(photoCollection) {
    photoCollections.push(photoCollection);
  }

  // 1 - New Zealand
  addPhotoCollection(buildPhotoCollection('New Zealand', [
    buildPhotoWithDescription('1nz/BNL_0172.webp', ''),
    buildPhotoWithDescription('1nz/BNL_0167.webp', ''),
    buildPhotoWithDescription('1nz/BNL_0176.webp', ''),
    buildPhotoWithDescription('1nz/PC230026.webp', ''),
    buildPhotoWithDescription('1nz/zBWR_08.webp', ''),
    buildPhotoWithDescription('1nz/zLab_08.webp', ''),
    buildPhotoWithDescription('1nz/BNL_0197.webp', ''),
    buildPhotoWithDescription('1nz/BNL_0214.webp', ''),
    buildPhotoWithDescription('1nz/BNL_0222.webp', ''),
    buildPhotoWithDescription('1nz/BNL_0235.webp', ''),
    buildPhotoWithDescription('1nz/BNL_0241.webp', ''),
    buildPhotoWithDescription('1nz/BNL_0250.webp', ''),
    buildPhotoWithDescription('1nz/BNL_0262.webp', ''),
    buildPhotoWithDescription('1nz/BNL_0263.webp', ''),
    buildPhotoWithDescription('1nz/BNL_0277.webp', ''),
    buildPhotoWithDescription('1nz/BNL_0284.webp', ''),
    buildPhotoWithDescription('1nz/BNL_0292.webp', ''),
    buildPhotoWithDescription('1nz/BNL_0328.webp', ''),
    buildPhotoWithDescription('1nz/BNL_0354.webp', ''),
    buildPhotoWithDescription('1nz/BNL_0359.webp', ''),
    buildPhotoWithDescription('1nz/BNL_0404.webp', ''),
    buildPhotoWithDescription('1nz/BNL_0416.webp', ''),
    buildPhotoWithDescription('1nz/BNL_0443.webp', ''),
    buildPhotoWithDescription('1nz/BNL_0456.webp', ''),
    buildPhotoWithDescription('1nz/BNL_0466.webp', ''),
    buildPhotoWithDescription('1nz/BNL_0475.webp', ''),
    buildPhotoWithDescription('1nz/BNL_0476.webp', ''),
    buildPhotoWithDescription('1nz/BNL_0498.webp', ''),
    buildPhotoWithDescription('1nz/BNL_0518.webp', ''),
    buildPhotoWithDescription('1nz/BNL_0536.webp', ''),
    buildPhotoWithDescription('1nz/BNL_0543.webp', ''),
    buildPhotoWithDescription('1nz/jump.webp', ''),
    buildPhotoWithDescription('1nz/fall.webp', ''),
    buildPhotoWithDescription('1nz/bounce.webp', ''),
    buildPhotoWithDescription('1nz/BNL_0557.webp', ''),
    buildPhotoWithDescription('1nz/BNL_0565.webp', ''),
    buildPhotoWithDescription('1nz/BNL_0567.webp', ''),
    buildPhotoWithDescription('1nz/BNL_0572.webp', ''),
    buildPhotoWithDescription('1nz/BNL_0590.webp', ''),
    buildPhotoWithDescription('1nz/BNL_0592.webp', ''),
    buildPhotoWithDescription('1nz/BNL_0594.webp', ''),
    buildPhotoWithDescription('1nz/BNL_0604.webp', ''),
    buildPhotoWithDescription('1nz/BNL_0621.webp', ''),
    buildPhotoWithDescription('1nz/BNL_0625.webp', ''),
    buildPhotoWithDescription('1nz/BNL_0626.webp', ''),
    buildPhotoWithDescription('1nz/BNL_0630.webp', ''),
    buildPhotoWithDescription('1nz/BNL_0640.webp', ''),
    buildPhotoWithDescription('1nz/BNL_0684.webp', ''),
  ]), 'Jan 2019');

  // 2 - Lauren Bday
  addPhotoCollection(buildPhotoCollection('Lauren\'s 30th Birthday', [
    buildPhotoWithDescription('2bday/IMG_0004.webp', ''),
    buildPhotoWithDescription('2bday/IMG_0012.webp', ''),
    buildPhotoWithDescription('2bday/IMG_0044.webp', ''),
    buildPhotoWithDescription('2bday/IMG_3988.webp', ''),
    buildPhotoWithDescription('2bday/IMG_3994.webp', ''),
    buildPhotoWithDescription('2bday/IMG_4038.webp', ''),
    buildPhotoWithDescription('2bday/IMG_4039.webp', ''),
    buildPhotoWithDescription('2bday/IMG_4485.webp', ''),
  ]), 'Jan 2019');

  // 3 - Ski
  addPhotoCollection(buildPhotoCollection('Ski Trip with Friends', [
    buildPhotoWithDescription('3ski/IMG_4594.webp', ''),
    buildPhotoWithDescription('3ski/IMG_4589.webp', ''),
    buildPhotoWithDescription('3ski/IMG_4590.webp', ''),
    buildPhotoWithDescription('3ski/IMG_4628.webp', ''),
    buildPhotoWithDescription('3ski/IMG_4633.webp', ''),
    buildPhotoWithDescription('3ski/IMG_6734.webp', ''),
    buildPhotoWithDescription('3ski/IMG_6736.webp', ''),
    buildPhotoWithDescription('3ski/IMG_6740.webp', ''),
    buildPhotoWithDescription('3ski/IMG_6749.webp', ''),
    buildPhotoWithDescription('3ski/IMG_6751.webp', ''),
    buildPhotoWithDescription('3ski/IMG_6790.webp', ''),
    buildPhotoWithDescription('3ski/IMG_6843.webp', ''),
    buildPhotoWithDescription('3ski/IMG_6852.webp', ''),
    buildPhotoWithDescription('3ski/IMG_6858.webp', ''),
    buildPhotoWithDescription('3ski/IMG_6866.webp', ''),
    buildPhotoWithDescription('3ski/IMG_7011.webp', ''),
    buildPhotoWithDescription('3ski/IMG_7024.webp', ''),
  ]), 'Feb 2019');

  // 4 - Tahoe
  addPhotoCollection(buildPhotoCollection('Tahoe Daytrip', [
    buildPhotoWithDescription('4ski2/IMG_4950.webp', ''),
    buildPhotoWithDescription('4ski2/IMG_4927.webp', ''),
    buildPhotoWithDescription('4ski2/IMG_4931.webp', ''),
    buildPhotoWithDescription('4ski2/IMG_4936.webp', ''),
    buildPhotoWithDescription('4ski2/IMG_4943.webp', ''),
    buildPhotoWithDescription('4ski2/IMG_4956.webp', ''),
    buildPhotoWithDescription('4ski2/IMG_4966.webp', ''),
    buildPhotoWithDescription('4ski2/IMG_4979.webp', ''),
    buildPhotoWithDescription('4ski2/IMG_4980.webp', ''),
  ]), 'Mar 2019');

  // // 3? - Sonoma
  // addPhotoCollection(buildPhotoCollection('Sonoma Wine Tasting', [
  //   buildPhotoWithDescription('3sonoma/IMG_4326.webp', ''),
  //   buildPhotoWithDescription('3sonoma/IMG_4336.webp', ''),
  //   buildPhotoWithDescription('3sonoma/IMG_4332.webp', ''),
  //   buildPhotoWithDescription('3sonoma/IMG_4333.webp', ''),
  //   buildPhotoWithDescription('3sonoma/IMG_4340.webp', ''),
  // ]), 'Apr 2019');

  // 5 - Disney
  addPhotoCollection(buildPhotoCollection('Disney!', [
    buildPhotoWithDescription('5disney/IMG_5083.webp', ''),
    buildPhotoWithDescription('5disney/IMG_5091.webp', ''),
    buildPhotoWithDescription('5disney/IMG_5107.webp', ''),
    buildPhotoWithDescription('5disney/IMG_5096.webp', ''),
    buildPhotoWithDescription('5disney/IMG_5119.webp', ''),
    buildPhotoWithDescription('5disney/IMG_5166.webp', ''),
    buildPhotoWithDescription('5disney/IMG_5168.webp', ''),
    buildPhotoWithDescription('5disney/IMG_5169.webp', ''),
  ]), 'Jan 2019');

  // 6 - 
  addPhotoCollection(buildPhotoCollection('San Diego', [
    buildPhotoWithDescription('6sandiego/IMG_5195.webp', ''),
    buildPhotoWithDescription('6sandiego/57627851882__3664561C-0190-47E3-9E55-AE2730291022.webp', ''),
    buildPhotoWithDescription('6sandiego/IMG_5189.webp', ''),
  ]), 'Jan 2019');

  // 7 - 
  addPhotoCollection(buildPhotoCollection('Wine Pairing Party', [
    buildPhotoWithDescription('7wine/IMG_0024.webp', ''),
    buildPhotoWithDescription('7wine/IMG_5399.webp', ''),
    buildPhotoWithDescription('7wine/IMG_0011.webp', ''),
    buildPhotoWithDescription('7wine/IMG_0019.webp', ''),
    buildPhotoWithDescription('7wine/IMG_0044.webp', ''),
    buildPhotoWithDescription('7wine/IMG_5395.webp', ''),
    buildPhotoWithDescription('7wine/IMG_5403.webp', ''),
    buildPhotoWithDescription('7wine/IMG_5406.webp', ''),
    buildPhotoWithDescription('7wine/IMG_5408.webp', ''),
  ]), 'Jan 2019');

  // 8 - 
  addPhotoCollection(buildPhotoCollection('Vanuatu', [
    buildPhotoWithDescription('8vanuatu/BNL_0197.webp', ''),
    buildPhotoWithDescription('8vanuatu/IMG_5546.webp', ''),
    buildPhotoWithDescription('8vanuatu/BNL_0191.webp', ''),
    buildPhotoWithDescription('8vanuatu/BNL_0289.webp', ''),
    buildPhotoWithDescription('8vanuatu/IMG_5535.webp', ''),
    buildPhotoWithDescription('8vanuatu/IMG_5541.webp', ''),
    buildPhotoWithDescription('8vanuatu/IMG_5550.webp', ''),
    buildPhotoWithDescription('8vanuatu/IMG_5552.webp', ''),
    buildPhotoWithDescription('8vanuatu/IMG_5554.webp', ''),
    buildPhotoWithDescription('8vanuatu/IMG_5555.webp', ''),
    buildPhotoWithDescription('8vanuatu/IMG_5556.webp', ''),
    buildPhotoWithDescription('8vanuatu/IMG_5558.webp', ''),
    buildPhotoWithDescription('8vanuatu/IMG_5560.webp', ''),
    buildPhotoWithDescription('8vanuatu/IMG_5561.webp', ''),
    buildPhotoWithDescription('8vanuatu/IMG_5563.webp', ''),
    buildPhotoWithDescription('8vanuatu/IMG_5566.webp', ''),
    buildPhotoWithDescription('8vanuatu/IMG_5575.webp', ''),
    buildPhotoWithDescription('8vanuatu/IMG_5576.webp', ''),
    buildPhotoWithDescription('8vanuatu/IMG_5581.webp', ''),
    buildPhotoWithDescription('8vanuatu/IMG_5590.webp', ''),
    buildPhotoWithDescription('8vanuatu/IMG_5592.webp', ''),
    buildPhotoWithDescription('8vanuatu/IMG_5597.webp', ''),
    buildPhotoWithDescription('8vanuatu/IMG_5604.webp', ''),
    buildPhotoWithDescription('8vanuatu/IMG_5605.webp', ''),
    buildPhotoWithDescription('8vanuatu/IMG_5617.webp', ''),
    buildPhotoWithDescription('8vanuatu/IMG_5624.webp', ''),
    buildPhotoWithDescription('8vanuatu/IMG_5634.webp', ''),
    buildPhotoWithDescription('8vanuatu/IMG_5649.webp', ''),
  ]), 'May 2019');

  // 9 - 
  addPhotoCollection(buildPhotoCollection('Fiji', [
    buildPhotoWithDescription('9fiji/bnl_0364.webp', ''),
    buildPhotoWithDescription('9fiji/IMG_5704.webp', ''),
    buildPhotoWithDescription('9fiji/BNL_0357.webp', ''),
    buildPhotoWithDescription('9fiji/BNL_0371.webp', ''),
    buildPhotoWithDescription('9fiji/bnl_0435.webp', ''),
    buildPhotoWithDescription('9fiji/BNL_0706.webp', ''),
    buildPhotoWithDescription('9fiji/BNL_0716.webp', ''),
    buildPhotoWithDescription('9fiji/BNL_0724.webp', ''),
    buildPhotoWithDescription('9fiji/BNL_0798.webp', ''),
    buildPhotoWithDescription('9fiji/bnl_0878.webp', ''),
    buildPhotoWithDescription('9fiji/IMG_5715.webp', ''),
    buildPhotoWithDescription('9fiji/IMG_5722.webp', ''),
    buildPhotoWithDescription('9fiji/IMG_5729.webp', ''),
    buildPhotoWithDescription('9fiji/IMG_5730.webp', ''),
    buildPhotoWithDescription('9fiji/IMG_5739.webp', ''),
    buildPhotoWithDescription('9fiji/IMG_5746.webp', ''),
    buildPhotoWithDescription('9fiji/IMG_5749.webp', ''),
    buildPhotoWithDescription('9fiji/IMG_5754.webp', ''),
    buildPhotoWithDescription('9fiji/IMG_5761.webp', ''),
    buildPhotoWithDescription('9fiji/IMG_5764.webp', ''),
    buildPhotoWithDescription('9fiji/IMG_5769.webp', ''),
    buildPhotoWithDescription('9fiji/IMG_5773.webp', ''),
    buildPhotoWithDescription('9fiji/IMG_5774.webp', ''),
    buildPhotoWithDescription('9fiji/IMG_5784.webp', ''),
    buildPhotoWithDescription('9fiji/IMG_5785.webp', ''),
    buildPhotoWithDescription('9fiji/IMG_5787.webp', ''),
    buildPhotoWithDescription('9fiji/IMG_5789.webp', ''),
    buildPhotoWithDescription('9fiji/IMG_5794.webp', ''),
    buildPhotoWithDescription('9fiji/IMG_5795.webp', ''),
    buildPhotoWithDescription('9fiji/IMG_5800.webp', ''),
    buildPhotoWithDescription('9fiji/IMG_5802.webp', ''),
    buildPhotoWithDescription('9fiji/IMG_5820.webp', ''),
    buildPhotoWithDescription('9fiji/IMG_5826.webp', ''),
    buildPhotoWithDescription('9fiji/IMG_5828.webp', ''),
    buildPhotoWithDescription('9fiji/IMG_5837.webp', ''),
    buildPhotoWithDescription('9fiji/IMG_5846.webp', ''),
    buildPhotoWithDescription('9fiji/IMG_5853.webp', ''),
    buildPhotoWithDescription('9fiji/IMG_5872.webp', ''),
    buildPhotoWithDescription('9fiji/IMG_5874.webp', ''),
    buildPhotoWithDescription('9fiji/IMG_5892.webp', ''),
    buildPhotoWithDescription('9fiji/IMG_5917.webp', ''),
    buildPhotoWithDescription('9fiji/IMG_5947.webp', ''),
    buildPhotoWithDescription('9fiji/IMG_6003.webp', ''),
    buildPhotoWithDescription('9fiji/IMG_6008.webp', ''),
  ]), 'May 2019');

  // 10 - 
  addPhotoCollection(buildPhotoCollection('Cherry season', [
    buildPhotoWithDescription('10cherries/IMG_6370.webp', ''),
    buildPhotoWithDescription('10cherries/IMG_6375.webp', ''),
    buildPhotoWithDescription('10cherries/IMG_6378.webp', ''),
    buildPhotoWithDescription('10cherries/IMG_6448.webp', ''),
    buildPhotoWithDescription('10cherries/IMG_6477.webp', ''),
    buildPhotoWithDescription('10cherries/IMG_6552.webp', ''),
    buildPhotoWithDescription('10cherries/IMG_6554.webp', ''),
  ]), 'May 2019');

  // 11 - 
  addPhotoCollection(buildPhotoCollection('2nd Anniversary', [
    buildPhotoWithDescription('11anniversary/IMG_6823.webp', ''),
    buildPhotoWithDescription('11anniversary/IMG_6825.webp', ''),
    buildPhotoWithDescription('11anniversary/IMG_6833.webp', ''),
    buildPhotoWithDescription('11anniversary/IMG_6843.webp', ''),
    buildPhotoWithDescription('11anniversary/IMG_6849.webp', ''),
    buildPhotoWithDescription('11anniversary/IMG_6862.webp', ''),
    buildPhotoWithDescription('11anniversary/IMG_6864.webp', ''),
    buildPhotoWithDescription('11anniversary/IMG_6870.webp', ''),
    buildPhotoWithDescription('11anniversary/IMG_6882.webp', ''),
    buildPhotoWithDescription('11anniversary/IMG_6885.webp', ''),
  ]), 'May 2019');

  // 12 - 
  addPhotoCollection(buildPhotoCollection('Floating Weekend', [
    buildPhotoWithDescription('12float/IMG_6956.webp', ''),
    buildPhotoWithDescription('12float/IMG_6952.webp', ''),
    buildPhotoWithDescription('12float/IMG_6960.webp', ''),
    buildPhotoWithDescription('12float/IMG_7016.webp', ''),
    buildPhotoWithDescription('12float/IMG_7039.webp', ''),
  ]), 'May 2019');

  // 13 - 
  addPhotoCollection(buildPhotoCollection('Salt Lake City trip', [
    buildPhotoWithDescription('13slc/IMG_8237.webp', ''),
    buildPhotoWithDescription('13slc/IMG_8229.webp', ''),
    buildPhotoWithDescription('13slc/IMG_8244.webp', ''),
    buildPhotoWithDescription('13slc/IMG_8166.webp', ''),
    buildPhotoWithDescription('13slc/IMG_8175.webp', ''),
    buildPhotoWithDescription('13slc/IMG_8178.webp', ''),
    buildPhotoWithDescription('13slc/IMG_8184.webp', ''),
    buildPhotoWithDescription('13slc/IMG_8188.webp', ''),
    buildPhotoWithDescription('13slc/IMG_8197.webp', ''),
    buildPhotoWithDescription('13slc/IMG_8205.webp', ''),
  ]), 'May 2019');

  // 14 - 
  addPhotoCollection(buildPhotoCollection('The California Honeydrops', [
    buildPhotoWithDescription('14honeydrops/0914192053_HDR.webp', ''),
    buildPhotoWithDescription('14honeydrops/0914192157a_HDR.webp', ''),
    buildPhotoWithDescription('14honeydrops/0914192227_HDR.webp', ''),
    buildPhotoWithDescription('14honeydrops/0914192307_HDR.webp', ''),
    buildPhotoWithDescription('14honeydrops/IMG_8587.webp', 'We spent the afternoon at the beach.'),
    buildPhotoWithDescription('14honeydrops/IMG_8597.webp', 'We spent the afternoon at the beach.'),
  ]), 'May 2019');

  // 15 - 
  addPhotoCollection(buildPhotoCollection('Wedding Season', [
    buildPhotoWithDescription('15weddings/IMG_8663.webp', ''),
    buildPhotoWithDescription('15weddings/IMG_8670.webp', ''),
    buildPhotoWithDescription('15weddings/IMG_8676.webp', ''),
    buildPhotoWithDescription('15weddings/IMG_8689.webp', ''),
    buildPhotoWithDescription('15weddings/IMG_8896.webp', ''),
    buildPhotoWithDescription('15weddings/IMG_8903.webp', ''),
    buildPhotoWithDescription('15weddings/IMG_8920.webp', ''),
    buildPhotoWithDescription('15weddings/IMG_9069.webp', ''),
    buildPhotoWithDescription('15weddings/IMG_9164.webp', ''),
    buildPhotoWithDescription('15weddings/IMG_9119.webp', ''),
    buildPhotoWithDescription('15weddings/IMG_9123.webp', ''),
    buildPhotoWithDescription('15weddings/IMG_9139.webp', ''),
    buildPhotoWithDescription('15weddings/59406852934__D9C2930C-5BB8-4543-B2CD-242C834BD138.webp', ''),
    buildPhotoWithDescription('15weddings/IMG_9156.webp', ''),
    buildPhotoWithDescription('15weddings/IMG_9166.webp', ''),
    buildPhotoWithDescription('15weddings/IMG_9167.webp', ''),
    buildPhotoWithDescription('15weddings/IMG_9172.webp', ''),
    buildPhotoWithDescription('15weddings/IMG_9181.webp', ''),
    buildPhotoWithDescription('15weddings/IMG_9184.webp', ''),
    buildPhotoWithDescription('15weddings/IMG_9194.webp', ''),
    buildPhotoWithDescription('15weddings/IMG_9201.webp', ''),
    buildPhotoWithDescription('15weddings/IMG_9207.webp', ''),
    buildPhotoWithDescription('15weddings/IMG_9209.webp', ''),
  ]), 'May 2019');

  // 16 - 
  addPhotoCollection(buildPhotoCollection('Mike + Sully 🦜', [
    buildPhotoWithDescription('16birds/IMG_9230.webp', ''),
    buildPhotoWithDescription('16birds/IMG_9286.webp', ''),
    buildPhotoWithDescription('16birds/IMG_9288.webp', ''),
    buildPhotoWithDescription('16birds/IMG_9564.webp', ''),
  ]), 'May 2019');

  // 17 - 
  addPhotoCollection(buildPhotoCollection('Brendan\'s Sedona Birthday', [
    buildPhotoWithDescription('17bday/BNL_0016_Original.webp', ''),
    buildPhotoWithDescription('17bday/BNL_0020_Original.webp', ''),
    buildPhotoWithDescription('17bday/BNL_0029_Original.webp', ''),
    buildPhotoWithDescription('17bday/BNL_0033_Original.webp', ''),
    buildPhotoWithDescription('17bday/BNL_0110_Original.webp', ''),
    buildPhotoWithDescription('17bday/BNL_0132_Original.webp', ''),
    buildPhotoWithDescription('17bday/BNL_0160_Original.webp', ''),
    buildPhotoWithDescription('17bday/BNL_0166_Original.webp', ''),
    buildPhotoWithDescription('17bday/IMG_9336.webp', ''),
    //buildPhotoWithDescription('17bday/IMG_9340.webp', ''),
    buildPhotoWithDescription('17bday/IMG_9348.webp', ''),
    buildPhotoWithDescription('17bday/IMG_9352.webp', ''),
    buildPhotoWithDescription('17bday/IMG_9363.webp', ''),
    buildPhotoWithDescription('17bday/IMG_9365.webp', ''),
    buildPhotoWithDescription('17bday/IMG_9376.webp', ''),
    buildPhotoWithDescription('17bday/IMG_9380.webp', ''),
    buildPhotoWithDescription('17bday/IMG_9383.webp', ''),
    buildPhotoWithDescription('17bday/IMG_9384.webp', ''),
    buildPhotoWithDescription('17bday/IMG_9389.webp', ''),
    buildPhotoWithDescription('17bday/IMG_9393.webp', ''),
  ]), 'May 2019');

  // 18 - 
  addPhotoCollection(buildPhotoCollection('Thanksgiving', [
    buildPhotoWithDescription('18thanks/IMG_0250.webp', ''),
    buildPhotoWithDescription('18thanks/IMG_0253.webp', ''),
    buildPhotoWithDescription('18thanks/IMG_9502.webp', ''),
    buildPhotoWithDescription('18thanks/IMG_9505.webp', ''),
    buildPhotoWithDescription('18thanks/IMG_9507.webp', ''),
    buildPhotoWithDescription('18thanks/IMG_9511.webp', ''),
  ]), 'May 2019');

  // 19 - 
  addPhotoCollection(buildPhotoCollection('Family Photo Shoot', [
    buildPhotoWithDescription('19holiday/Berman_Holiday2019_InstaVersion_Camizzleful-100.webp', ''),
    buildPhotoWithDescription('19holiday/Berman_Holiday2019_InstaVersion_Camizzleful-101.webp', ''),
    buildPhotoWithDescription('19holiday/Berman_Holiday2019_InstaVersion_Camizzleful-102.webp', ''),
    buildPhotoWithDescription('19holiday/Berman_Holiday2019_InstaVersion_Camizzleful-103.webp', ''),
    buildPhotoWithDescription('19holiday/Berman_Holiday2019_InstaVersion_Camizzleful-104.webp', ''),
    buildPhotoWithDescription('19holiday/Berman_Holiday2019_InstaVersion_Camizzleful-105.webp', ''),
    buildPhotoWithDescription('19holiday/Berman_Holiday2019_InstaVersion_Camizzleful-106.webp', ''),
    buildPhotoWithDescription('19holiday/Berman_Holiday2019_InstaVersion_Camizzleful-107.webp', ''),
    buildPhotoWithDescription('19holiday/Berman_Holiday2019_InstaVersion_Camizzleful-108.webp', ''),
    buildPhotoWithDescription('19holiday/Berman_Holiday2019_InstaVersion_Camizzleful-109.webp', ''),
    buildPhotoWithDescription('19holiday/Berman_Holiday2019_InstaVersion_Camizzleful-110.webp', ''),
    buildPhotoWithDescription('19holiday/Berman_Holiday2019_InstaVersion_Camizzleful-111.webp', ''),
    buildPhotoWithDescription('19holiday/Berman_Holiday2019_InstaVersion_Camizzleful-112.webp', ''),
    buildPhotoWithDescription('19holiday/Berman_Holiday2019_InstaVersion_Camizzleful-113.webp', ''),
    buildPhotoWithDescription('19holiday/Berman_Holiday2019_InstaVersion_Camizzleful-114.webp', ''),
    buildPhotoWithDescription('19holiday/Berman_Holiday2019_InstaVersion_Camizzleful-115.webp', ''),
    buildPhotoWithDescription('19holiday/Berman_Holiday2019_InstaVersion_Camizzleful-116.webp', ''),
    buildPhotoWithDescription('19holiday/Berman_Holiday2019_InstaVersion_Camizzleful-117.webp', ''),
  ]), 'May 2019');

  // 20 - 
  addPhotoCollection(buildPhotoCollection('House', [
    buildPhotoWithDescription('20house/1107191151a.webp', ''),
    buildPhotoWithDescription('20house/1107191151_HDR.webp', ''),
    buildPhotoWithDescription('20house/1107191152_HDR.webp', ''),
    buildPhotoWithDescription('20house/1107191148_HDR.webp', 'Provonce Room'),
    buildPhotoWithDescription('20house/1107191148.webp', 'Provonce Room'),
    buildPhotoWithDescription('20house/1211192022.webp', 'Bird Room'),
    buildPhotoWithDescription('20house/1211192022a.webp', 'Bird Room'),
    buildPhotoWithDescription('20house/1107191149.webp', ''),
  ]), 'May 2019');
  return photoCollections;
}
// End of collection details  ----------------------------------------------------------------

function buildPhotoWithDescription(photoUrl, description) {
  return {
    url: './img/2019/' + photoUrl,
    description: description,
  };
}

function buildPhotoCollection(title, photosWithDescriptions, subtitle) {
  return {
    title: title,
    subtitle: subtitle,
    photos: photosWithDescriptions,
  };
}


function titleToClassName(title) {
  title = title.toLowerCase();
  // replace consecutive non-alphanumeric with a single dash
  return title.replace(/[^a-z0-9]+/g, '-');
}

function genFirstImage(photos) {
  var firstPhoto = photos[0];
  var i = document.createElement('img');
  i.src = firstPhoto.url;
  i.onload = resizeAllGridItems;
  var wrap = document.createElement('div');
  wrap.classList.add('collection-image');
  wrap.appendChild(i);
  return wrap;
}

function genCollectionDescription(photoCollection) {
  var description = document.createElement('div');
  description.classList.add('collection-description');
  var title = document.createElement('span');
  title.innerText = photoCollection.title;
  title.classList.add('collection-description--title');
  description.appendChild(title);
  if (photoCollection.subtitle) {
    var subtitle = document.createElement('span');
    subtitle.innerText = photoCollection.subtitle;
    subtitle.classList.add('collection-description--subtitle');
    description.appendChild(subtitle);
  }
  return description;
}

function genLightboxLinks(photos, collectionClassName) {
  // generate links for every photo
  var lightboxLinks = document.createElement('div');
  lightboxLinks.classList.add('lightbox-links')
  for (var i = 0; i < photos.length; i++) {
    var photo = photos[i];
    // create link to image
    var imgLink = document.createElement('a');
    imgLink.href = photo.url;
    imgLink.classList.add(collectionClassName);
    if (photo.description) {
      imgLink.title = photo.description;
    }
    // // add image inside of link
    // var img = document.createElement('img');
    // img.src = photo.url;
    // imgLink.appendChild(img);

    // add link to list of links
    lightboxLinks.appendChild(imgLink);
  }
  return lightboxLinks;
}

function attachLightboxListener(container, collectionClassName) {
  var gallery = halkaBox.run(collectionClassName, {});
  container.addEventListener('click', function(e) {
    // open the first image
    gallery.open(0);
  });
}

function genCollectionElements(photoCollection) {
  var collectionClassName = titleToClassName(photoCollection.title);
  // create container
  var container = document.createElement('div');
  container.classList.add('collection');
  // cover photo for the collection is the first image
  container.appendChild(genFirstImage(photoCollection.photos));
  // add title and subtitle
  container.appendChild(genCollectionDescription(photoCollection));
  // create links for lightbox to work
  container.appendChild(genLightboxLinks(photoCollection.photos, collectionClassName));
  return container;
}

function genCollectionElementsAndAppend(photoCollection, appendTo) {
  // a collection must have photos
  if (!photoCollection.photos.length) {
    return;
  }
  var collectionClassName = titleToClassName(photoCollection.title);
  var container = genCollectionElements(photoCollection);
  appendTo.appendChild(container);
  // attach listner for lightbox
  // NOTE: must be done _after_ the <a> img links are inserted into the DOM
  attachLightboxListener(container, collectionClassName);
}

function renderPhotoCollections(appDiv, photoCollections) {
  // add all photo collections to the DOM in order
  for (var i = 0; i < photoCollections.length; i++) {
    genCollectionElementsAndAppend(photoCollections[i], appDiv);
  }
}

function resizeGridItem(item, rowHeight, rowGap) {
  // get height of all children
  var height = 0;
  var children = item.children;
  for (var i = 0; i < children.length; i++) {
    var child = children.item(i);
    height = height + child.getBoundingClientRect().height;
  }
  var itemStyles = window.getComputedStyle(item, null);
  var paddingTop = parseInt(itemStyles.getPropertyValue('padding-top').match(/\d+/)[0], 10);
  var paddingBottom = parseInt(itemStyles.getPropertyValue('padding-bottom').match(/\d+/)[0], 10);
  height = height + paddingTop + paddingBottom;
  // calculate the number of grid spans to fit the div
  var rowSpan = Math.ceil((height + rowGap) / (rowHeight + rowGap));
  item.style.gridRowEnd = "span " + rowSpan;
}

function resizeAllGridItems() {
  var grid = document.querySelector(".grid");
  var rowHeight = parseInt(window.getComputedStyle(grid).getPropertyValue('grid-auto-rows'));
  var rowGap = parseInt(window.getComputedStyle(grid).getPropertyValue('grid-row-gap'));
  var allCollections = document.getElementsByClassName("collection");
  for (var i = 0; i < allCollections.length; i++) {
    resizeGridItem(allCollections[i], rowHeight, rowGap);
  }
}

function setupMasonry() {
  // run resize once, then listen for future browser resize events
  resizeAllGridItems();
  window.addEventListener("resize", resizeAllGridItems);
}

function main() {
  // Remove "no-js" class from <html> tag
  document.body.parentNode.className = '';

  var collectionsDiv = document.getElementById("photo-collections")

  // setup lightbox options
  halkaBox.options({
    animation: "slide",      // animation type on next/prev ("slide" || "fade")
    theme: "dark",          // lightbox overlay theme ("light" || "dark")
    preload: 3,              // number of images to preload
    isZoomable: true         // ability to zoom image (true || false)
  });

  // setup UI
  renderPhotoCollections(collectionsDiv, buildAllCollections());

  // setup Masonry Grid
  setupMasonry();
}

document.addEventListener("DOMContentLoaded", main);

