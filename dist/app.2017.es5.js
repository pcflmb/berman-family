// POLYFILLS
if (!String.prototype.startsWith) {
    String.prototype.startsWith = function(searchString, position){
      return this.substr(position || 0, searchString.length) === searchString;
  };
}

var yearEvents = [
    // each event will be represented by an array with the following order:
    // [start_day, end_day, start_lat_lon, end_lat_lon, path_color, text, photos_url_list]
    
    // start in hoi-an
    [-100, -100, [105.3394, 20.2214], [105.3394, 20.2214], null, "",
    ['/img/2017/DSC_0018.webp', '/img/2017/DSC_0042.webp', '/img/2017/DSC_0045.webp', '/img/2017/BNL_2353.webp', '/img/2017/BNL_2411.webp']],
    // hoi-an to hao-long bay
    [-10, -4, [105.3394, 20.2214], [106.3721, 21.6681], null, "Just before the new year we were in Vietnam",
    ['/img/2017/DSC_0190.webp', ['/img/2017/BNL_2518.webp', ''], ['/img/2017/BNL_2504.webp', ''], ['/img/2017/BNL_2506.webp', ''], ['/img/2017/BNL_2524.webp', ''], ['/img/2017/BNL_2534.webp', '']]],
    // hao-long bay to siam reap
    [-4, 1, [106.3721, 21.6681], [104.8230, 13.3044], null, "Then we flew to Cambodia to ring in 2017!",
    ['/img/2017/DSC_0285.webp', '/img/2017/DSC_0314.webp', ['/img/2017/BNL_0003.webp', ''], ['/img/2017/BNL_0024.webp', ''], ['/img/2017/BNL_0086.webp', ''], ['/img/2017/BNL_0109.webp', ''], ['/img/2017/BNL_0123.webp', ''], ['/img/2017/BNL_0129.webp', ''], ['/img/2017/BNL_0160.webp', '']]],
    // siam reap to chang mai
    [1, 5, [104.8230, 13.3044], [100.6920, 17.2881], null, "Our last stop in SE Asia was Thailand",
    ['/img/2017/DSC_0436.webp', '/img/2017/DSC_0440.webp', '/img/2017/DSC_0509.webp', '/img/2017/DSC_0514.webp',
    ['/img/2017/BNL_0206.webp', ''], ['/img/2017/BNL_0230.webp', ''], ['/img/2017/DSC_0950.webp', ''], ['/img/2017/DSC_0953.webp', ''], ['/img/2017/DSC_0980.webp', ''], ['/img/2017/DSC_0982.webp', ''],
    ['/img/2017/DSC_0985.webp', ''], ['/img/2017/DSC_1029.webp', ''], ['/img/2017/DSC_1030.webp', ''], ['/img/2017/DSC_1056.webp', ''], ['/img/2017/DSC_1076.webp', ''], ['/img/2017/DSC_1258.webp', ''],
    ['/img/2017/DSC_1376.webp', ''], ['/img/2017/DSC_1389.webp', ''], ['/img/2017/DSC_1446.webp', ''], ['/img/2017/DSC_1502.webp', ''], ['/img/2017/DSC_1594.webp', '']]],
    // chang mai to bangkok
    [5, 10, [100.6920, 17.2881], [101.2084, 13.3044], null, "Our last stop in SE Asia was Thailand",
    ['/img/2017/DSC_0916.webp', '/img/2017/DSC_0917.webp', ['/img/2017/BNL_0248.webp', ''], ['/img/2017/BNL_0275.webp', ''], ['/img/2017/BNL_0292.webp', 'Sneaky photo of the Jade Buddah'], ['/img/2017/BNL_0303.webp', '']]],
    // bangkok to san francisco 
    [10, 14, [101.2084, 13.3044], [-122.2364, 37.4852], null, "", []],
    // lake tahoe
    [28, 35, [-122.2364, 37.4852], [-120.1207, 39.2751], null, "We went skiing in Tahoe",
    [['/img/2017/IMG_6064.webp', ''], ['/img/2017/IMG_6069.webp', ''], ['/img/2017/IMG_6073.webp', '']]],
    [38, 45, [-120.1207, 39.2751], [-122.2364, 37.4852], null, "We went skiing in Tahoe", []],
    // pinnacles
    [65, 75, [-122.2364, 37.4852], [-121.1825, 36.4906], null, "We took a day trip to Pinnacles NP",
    [['/img/2017/BNL_0007.webp', ''], ['/img/2017/BNL_0014.webp', ''], ['/img/2017/BNL_0020.webp', ''], ['/img/2017/BNL_0031.webp', ''],
    ['/img/2017/BNL_0033.webp', ''], ['/img/2017/BNL_0045.webp', ''], ['/img/2017/BNL_0056.webp', ''], ['/img/2017/BNL_0058.webp', ''],
    ['/img/2017/BNL_0060.webp', ''], ['/img/2017/BNL_0066.webp', '']]],
    [75, 80, [-121.1825, 36.4906], [-122.2364, 37.4852], null, "We took a day trip to Pinnacles NP", []],
    // Hanging out in the bay area
    [80, 80.01, [-122.2364, 37.4852], [-122.2364, 37.4852], null, "For the next few months, we hung out around the bay...",
    [['/img/2017/IMG_6188.webp', ''], ['/img/2017/IMG_6214.webp', ''], ['/img/2017/IMG_6229.webp', ''], ['/img/2017/IMG_6250.webp', ''],
    ['/img/2017/IMG_6430.webp', ''], ['/img/2017/IMG_6558.webp', ''], ['/img/2017/IMG_6587.webp', '']]],
    [80.01, 130, [-122.2364, 37.4852], [-122.2364, 37.4852], null, "For the next few months, we hung out around the bay...", []],
    // Lauren in San Diego for Laura Martin
    [130, 136, [-122.2364, 37.4852], [-117.1611, 32.7157], "#e23434", "Lauren went to San Diego for Laura Martin's bachelorette",
    [['/img/2017/IMG_6496.webp', ''], ['/img/2017/IMG_6503.webp', '']]],
    [138, 140, [-117.1611, 32.7157], [-122.2364, 37.4852], "#e23434", "Lauren went to San Diego for Laura Martin's bachelorette", []],
    // bridal shower
    [140, 142, [-122.2364, 37.4852], [-122.4286, 37.4636], "#e23434", "",
    [['/img/2017/IMG_5079.webp', ''], ['/img/2017/IMG_5080.webp', ''], ['/img/2017/IMG_5083.webp', ''], ['/img/2017/IMG_5108.webp', ''],
    ['/img/2017/IMG_5113.webp', ''], ['/img/2017/IMG_5114.webp', ''], ['/img/2017/IMG_5121.webp', ''], ['/img/2017/IMG_5133.webp', ''],
    ['/img/2017/IMG_5140.webp', ''], ['/img/2017/IMG_5151.webp', ''], ['/img/2017/IMG_5166.webp', ''], ['/img/2017/IMG_5190.webp', ''],
    ['/img/2017/IMG_5202.webp', ''], ['/img/2017/IMG_5203.webp', ''], ['/img/2017/IMG_5208.webp', ''], ['/img/2017/IMG_5211.webp', ''],
    ['/img/2017/IMG_5212.webp', ''], ['/img/2017/IMG_5213.webp', ''], ['/img/2017/IMG_5219.webp', ''], ['/img/2017/IMG_5223.webp', ''],
    ['/img/2017/IMG_5225.webp', ''], ['/img/2017/IMG_5251.webp', ''], ['/img/2017/IMG_5256.webp', ''], ['/img/2017/IMG_5259.webp', ''],
    ['/img/2017/IMG_5261.webp', ''], ['/img/2017/IMG_6544.webp', ''], ['/img/2017/IMG_6548.webp', ''], ['/img/2017/IMG_6562.webp', ''], ['/img/2017/IMG_6563.webp', '']]],
    [142, 144, [-122.4286, 37.4636], [-122.2364, 37.4852], "#e23434", "", []],
    // portland
    [144, 149, [-122.2364, 37.4852], [-122.6765, 45.5231], "#e23434", "Lauren's bachelorette party was in Portland, OR!",
    ['/img/2017/IMG_6632.webp', '/img/2017/IMG_6640.webp', '/img/2017/IMG_6644.webp', '/img/2017/IMG_6654.webp', '/img/2017/IMG_6655.webp', '/img/2017/IMG_6657.webp', '/img/2017/IMG_6660.webp',
    '/img/2017/IMG_6668.webp', '/img/2017/IMG_6675.webp', '/img/2017/IMG_6680.webp', '/img/2017/IMG_6702.webp', '/img/2017/IMG_6708.webp', '/img/2017/IMG_6710.webp', '/img/2017/IMG_6746.webp',
    '/img/2017/IMG_6749.webp', '/img/2017/IMG_6750.webp', '/img/2017/IMG_6772.webp', '/img/2017/IMG_6775.webp', '/img/2017/IMG_6776.webp', '/img/2017/IMG_6777.webp', '/img/2017/IMG_6779.webp',
    '/img/2017/IMG_6780.webp', '/img/2017/IMG_6794.webp', '/img/2017/IMG_6817.webp', '/img/2017/IMG_6825.webp']],
    [149, 154, [-122.6765, 45.5231], [-122.2364, 37.4852], "#e23434", "Lauren's bachelorette party was in Portland, OR!", []],
    // austin
    [154, 159, [-122.2364, 37.4852], [-97.7431, 30.2672], "#0e3374", "Brendan went down to Austin, TX for his bachelor party", []],
    [159, 164, [-97.7431, 30.2672], [-122.2364, 37.4852], "#0e3374", "Brendan went down to Austin, TX for his bachelor party", []],
    // Brendan in Japan
    [170, 174, [-122.2364, 37.4852], [135.5022, 34.6937], "#0e3374", "Brendan went to Japan for a business trip.", []],
    [174, 177, [135.5022, 34.6937], [139.6917, 35.6895], "#0e3374", "Bullet train to Tokyo!", []],
    [177, 180, [139.6917, 35.6895], [135.5022, 34.6937], "#0e3374", "Bullet train to Tokyo!", []],
    [180, 184, [135.5022, 34.6937], [-122.2364, 37.4852], "#0e3374", "", []],
    // LM Wedding in Ohio
    [185, 187, [-122.2364, 37.4852], [-81.6944, 41.4993], null, "Going to Ohio for Laura's wedding",
    ['/img/2017/IMG_7034.webp', '/img/2017/IMG_7007.webp', '/img/2017/IMG_6989.webp', '/img/2017/MM_001.webp', '/img/2017/IMG_7018.webp',
    '/img/2017/IMG_7026.webp', '/img/2017/MM_002.webp', ]],
    [188, 190, [-81.6944, 41.4993], [-122.2364, 37.4852], null, "Going to Ohio for Laura's wedding", []],
    // sonoma... wedding!
    [195, 196, [-122.2364, 37.4852], [-122.4580, 38.2919], null, "Headed to Sonoma for our big day!",
    ['/img/2017/11.webp', '/img/2017/13.webp', '/img/2017/19.webp', '/img/2017/2.webp', '/img/2017/22.webp', '/img/2017/27.webp', '/img/2017/32.webp', '/img/2017/35.webp', '/img/2017/39.webp', '/img/2017/4.webp', '/img/2017/40.webp', '/img/2017/41.webp', '/img/2017/55.webp', '/img/2017/7.webp', '/img/2017/8.webp', '/img/2017/0002.webp', '/img/2017/0004.webp', '/img/2017/0005.webp', '/img/2017/0006.webp', '/img/2017/0022.webp', '/img/2017/0029.webp', '/img/2017/0030.webp', '/img/2017/0031.webp', '/img/2017/0032.webp', '/img/2017/0033.webp', '/img/2017/0034.webp', '/img/2017/0035.webp', '/img/2017/0040.webp', '/img/2017/0060.webp', '/img/2017/0067.webp', '/img/2017/0070.webp', '/img/2017/0077.webp', '/img/2017/0084.webp', '/img/2017/0085.webp', '/img/2017/0087.webp', '/img/2017/0096.webp', '/img/2017/0098.webp', '/img/2017/0101.webp', '/img/2017/0105.webp', '/img/2017/0114.webp', '/img/2017/0149.webp', '/img/2017/0150.webp', '/img/2017/0155.webp', '/img/2017/0156rev.webp', '/img/2017/0158rev.webp', '/img/2017/0162.webp', '/img/2017/0166.webp', '/img/2017/0170.webp', '/img/2017/0175.webp', '/img/2017/0178.webp', '/img/2017/0181.webp', '/img/2017/0184.webp', '/img/2017/0188.webp', '/img/2017/0189.webp', '/img/2017/0196.webp', '/img/2017/0198.webp', '/img/2017/0201.webp', '/img/2017/0203.webp', '/img/2017/0206.webp', '/img/2017/0219.webp', '/img/2017/0222.webp', '/img/2017/0224.webp', '/img/2017/0225.webp', '/img/2017/0230.webp', '/img/2017/0240.webp', '/img/2017/0243.webp', '/img/2017/0248.webp', '/img/2017/0249.webp', '/img/2017/0252.webp', '/img/2017/0257.webp', '/img/2017/0266.webp', '/img/2017/0268.webp', '/img/2017/0272.webp', '/img/2017/0273.webp', '/img/2017/0277.webp', '/img/2017/0280.webp', '/img/2017/0282.webp', '/img/2017/0286.webp', '/img/2017/0295.webp', '/img/2017/0334.webp', '/img/2017/0339.webp', '/img/2017/0348.webp', '/img/2017/0360.webp', '/img/2017/0379.webp', '/img/2017/0396.webp', '/img/2017/0408.webp', '/img/2017/0426.webp', '/img/2017/0438.webp', '/img/2017/0456.webp', '/img/2017/0457.webp', '/img/2017/0475.webp', '/img/2017/0482.webp', '/img/2017/0484.webp', '/img/2017/0491.webp', '/img/2017/0492.webp', '/img/2017/0493.webp', '/img/2017/0495.webp', '/img/2017/0497.webp', '/img/2017/0503.webp', '/img/2017/0508.webp', '/img/2017/0511.webp', '/img/2017/0513.webp', '/img/2017/0517.webp', '/img/2017/0518.webp', '/img/2017/0519.webp', '/img/2017/0521.webp', '/img/2017/0523.webp', '/img/2017/0528.webp', '/img/2017/0529.webp', '/img/2017/0532.webp', '/img/2017/0582.webp', '/img/2017/0624.webp', '/img/2017/0631.webp', '/img/2017/0644.webp', '/img/2017/0659.webp', '/img/2017/0664.webp', '/img/2017/0668.webp', '/img/2017/0677.webp', '/img/2017/0681.webp', '/img/2017/0686.webp', '/img/2017/0688.webp', '/img/2017/0693.webp', '/img/2017/0694.webp', '/img/2017/0695.webp', '/img/2017/0697.webp', '/img/2017/0702.webp', '/img/2017/0704.webp', '/img/2017/0709.webp', '/img/2017/0714.webp', '/img/2017/0721.webp', '/img/2017/0722.webp', '/img/2017/0726.webp', '/img/2017/0728.webp', '/img/2017/0731rev.webp', '/img/2017/0734.webp', '/img/2017/0735.webp', '/img/2017/0743.webp', '/img/2017/0754.webp', '/img/2017/0763.webp', '/img/2017/0765.webp', '/img/2017/0766.webp', '/img/2017/0769.webp', '/img/2017/0772.webp', '/img/2017/0773.webp', '/img/2017/0774.webp', '/img/2017/0776.webp', '/img/2017/0777.webp', '/img/2017/0780.webp', '/img/2017/0781.webp', '/img/2017/0783.webp', '/img/2017/0785.webp', '/img/2017/0786.webp', '/img/2017/0788.webp', '/img/2017/0790rev.webp', '/img/2017/0794.webp', '/img/2017/0798.webp', '/img/2017/0800.webp', '/img/2017/0803.webp', '/img/2017/0814.webp', '/img/2017/0847.webp', '/img/2017/0851.webp', '/img/2017/0855.webp']],
    [196, 203, [-122.4580, 38.2919], [-122.2364, 37.4852], null, "Headed to Sonoma for our big day!", []],
    // Ireland
    [203, 205, [-122.2364, 37.4852], [-6.2603, 53.3498], null, "Off for our Honeymoon... First stop is Ireland 🇮🇪",
    ['/img/2017/img_20170723_154842.webp', '/img/2017/img_20170724_145351.webp', '/img/2017/img_20170724_160541.webp', '/img/2017/img_20170724_172550_01.webp']],
    [205, 207, [-6.2603, 53.3498], [-9.4265, 52.9719], null, "Off for our Honeymoon... First stop is Ireland 🇮🇪",
    ['/img/2017/img_20170725_115315.webp', '/img/2017/img_20170725_153207.webp', '/img/2017/file_0001.webp']],
    [207, 209, [-9.4265, 52.9719], [-9.5044, 52.0599], null, "Off for our Honeymoon... First stop is Ireland 🇮🇪",
    ['/img/2017/bnl_0213.webp', '/img/2017/file_002.webp', '/img/2017/img_20170727_143505.webp', '/img/2017/lauren-22.webp', '/img/2017/lauren_2.webp']],
    [209, 211, [-9.5044, 52.0599], [-6.2603, 53.3498], null, "Off for our Honeymoon... First stop is Ireland 🇮🇪",
    ['/img/2017/lauren-7.webp', '/img/2017/img_20170724_160541.webp', '/img/2017/img_20170724_172550_01.webp', '/img/2017/img_20170724_145351.webp', '/img/2017/img_20170723_154842.webp']],
    // Germany / Switzerland
    [211, 211.5, [-6.2603, 53.3498], [8.6821, 50.1109], null, "Next, we headed to Germany 🇩🇪", []],
    [211.5, 212, [8.6821, 50.1109], [7.7273, 50.1065], null, "Next, we headed to Germany 🇩🇪",
    ['/img/2017/img_20170730_151002.webp', '/img/2017/lauren-16.webp', '/img/2017/lauren-23.webp', '/img/2017/lauren-6.webp']],
    [212, 213, [7.7273, 50.1065], [8.2285, 48.7656], null, "Next, we headed to Germany 🇩🇪",
    ['/img/2017/img_20170731_174728.webp', '/img/2017/img_20170801_115221.webp', '/img/2017/img_20170801_115259.webp', '/img/2017/img_20170801_125218.webp', '/img/2017/img_20170802_231016.webp']],
    [216, 216.5, [8.2285, 48.7656], [9.6789, 47.5798], null, "Next, we headed to Germany 🇩🇪",
    []],
    [216.5, 217, [9.6789, 47.5798], [9.3767, 47.4245], null, "Bye-bye Germany. Hello Switzerland 🇨🇭",
    ['/img/2017/BNL_0400.webp', '/img/2017/BNL_0405.webp', '/img/2017/BNL_0414.webp', '/img/2017/BNL_0464.webp', '/img/2017/BNL_0517.webp', '/img/2017/BNL_0548.webp', '/img/2017/BNL_0611.webp', '/img/2017/BNL_0656.webp']],
    [217, 219, [9.3767, 47.4245], [9.3767, 47.4245], null, "Bye-bye Germany. Hello Switzerland 🇨🇭",
    ['/img/2017/BNL_0400.webp', '/img/2017/BNL_0405.webp', '/img/2017/BNL_0414.webp', '/img/2017/BNL_0464.webp', '/img/2017/BNL_0517.webp', '/img/2017/BNL_0548.webp', '/img/2017/BNL_0611.webp', '/img/2017/BNL_0656.webp']],
    [219, 220, [9.3767, 47.4245], [11.5820, 48.1351], null, "",
    ['/img/2017/BNL_0002.webp', '/img/2017/BNL_H0060.webp', '/img/2017/BNL_0680.webp']],
    // Sicily
    [220, 221, [11.5820, 48.1351], [15.2853, 37.8516], null, "We spent the final week of our honeymoon in Toarmina, Sicily 🇮🇹",
    ['/img/2017/BNL_0082.webp', '/img/2017/BNL_0103.webp', '/img/2017/BNL_0130.webp', '/img/2017/BNL_0151.webp', '/img/2017/BNL_0255.webp', '/img/2017/BNL_0266.webp', '/img/2017/BNL_0342.webp', '/img/2017/BNL_0351.webp', '/img/2017/BNL_0424.webp', '/img/2017/BNL_0450.webp']],
    [221, 227, [15.2853, 37.8516], [15.2853, 37.8516], null, "We spent the final week of our honeymoon in Toarmina, Sicily 🇮🇹",
    ['/img/2017/BNL_0082.webp', '/img/2017/BNL_0103.webp', '/img/2017/BNL_0130.webp', '/img/2017/BNL_0151.webp', '/img/2017/BNL_0255.webp', '/img/2017/BNL_0266.webp', '/img/2017/BNL_0342.webp', '/img/2017/BNL_0351.webp', '/img/2017/BNL_0424.webp', '/img/2017/BNL_0450.webp']],
    [227, 228, [15.2853, 37.8516], [-6.2603, 53.3498], null, "Headed back home 🇺🇸", []],
    [228, 230, [-6.2603, 53.3498], [-122.2364, 37.4852], null, "Headed back home 🇺🇸", []],
    // yosemite
    [240, 250, [-122.2364, 37.4852], [-119.5383, 37.8651], null, "We camped in Yosemite NP and climed Half Dome!",
    ['/img/2017/BNL_Y0722.webp', '/img/2017/BNL_Y0015.webp', '/img/2017/BNL_Y0556.webp', '/img/2017/BNL_Y0681.webp', '/img/2017/BNL_Y0696.webp', '/img/2017/BNL_Y0711.webp',
    '/img/2017/BNL_Y0562.webp', '/img/2017/BNL_Y0600.webp', '/img/2017/BNL_Y0604.webp', '/img/2017/BNL_Y0634.webp', '/img/2017/BNL_Y0028.webp']],
    [250, 252, [-119.5383, 37.8651], [-122.2364, 37.4852], null, "We camped in Yosemite NP and climed Half Dome!", []],
    // big sur
    [320, 330, [-122.2364, 37.4852], [-121.412190, 36.013758], null, "We did a weekend camping trip in Big Sur and brought the dogs along!",
    ['/img/2017/IMG_8235.webp', '/img/2017/IMG_8236.webp', '/img/2017/IMG_8237.webp', '/img/2017/IMG_8245.webp', '/img/2017/IMG_8258.webp', '/img/2017/IMG_8283.webp', '/img/2017/IMG_8286.webp', '/img/2017/IMG_8289.webp', '/img/2017/IMG_8290.webp']],
    [330, 335, [-121.412190, 36.013758], [-122.2364, 37.4852], null, "We did a weekend camping trip in Big Sur and brought the dogs along!", []],
]

var DAYS_IN_YEAR = 365

function buildTimeline (timelineDiv, totalWidth) {
    var months = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"]
    timelineDiv.style.width = totalWidth + 'px'
    var divWidth = (totalWidth - (months.length + 1)) / months.length
    for (m in months) {
        var month = months[m]
        // create month div element
        var monthDiv = document.createElement("div")
        monthDiv.style.width = divWidth + 'px'
        monthDiv.className = 'timeline-month'
        if (month !== months[0])
            monthDiv.style.marginLeft = -1 + 'px'
        monthDiv.innerText = month

        timelineDiv.appendChild(monthDiv)
    }
    // add events to the timeline as well
    for (e in yearEvents) {
        var yearEvent = yearEvents[e]
        var startDay = yearEvent[0],
            endDay = yearEvent[1],
            origin = yearEvent[2],
            destination = yearEvent[3],
            color = yearEvent[4]
        if (endDay <= 0 || (origin[0] === destination[0] && origin[1] === destination[1])) {
            // don't show events prior to the start of the year or events that start and end in the same location
            continue
        }
        var eventTimelineDiv = document.createElement("div")
        eventTimelineDiv.className = 'timeline-event'
        eventTimelineDiv.style.width = ((endDay - Math.max(startDay, 0)) / DAYS_IN_YEAR * totalWidth) + 'px'
        if (color !== null) {
            // eventTimelineDiv.style.borderColor = color
            eventTimelineDiv.style.backgroundColor = color + '33'  // set alpha channel to 0.2
        }
        eventTimelineDiv.style.left = (Math.max(startDay, 0) / DAYS_IN_YEAR * totalWidth) + 'px'
        timelineDiv.appendChild(eventTimelineDiv)
    }
}

// magic constants... taken from http://www.tnoda.com/flightanimation
var mapWidth = 938
var mapHeight = 620

function setupWorldMap (fixedDiv) {
    var fullWidth = window.innerWidth

    var projection = d3.geo.mercator()
        .rotate([110, 0])
        .scale(150)
        .translate([mapWidth / 2, mapHeight / 1.5])

    var path = d3.geo.path()
        .projection(projection)

    var svg = d3.select("#map").append("svg")
        .attr("preserveAspectRatio", "xMidYMid")
        .attr("viewBox", "0 0 " + mapWidth + " " + mapHeight)
        .attr("width", fullWidth)
        .attr("height", fullWidth * mapHeight / mapWidth)

    svg.append("rect")
        .attr("class", "background")
        .attr("width", mapWidth)
        .attr("height", mapHeight)

    var g = svg.append("g")
    d3.json("./data/countries.topo.json", function(error, topo) {
        g.append("g")
            .attr("id", "countries")
            .selectAll("path")
            .data(topojson.feature(topo, topo.objects.countries).features)
            .enter()
            .append("path")
            .attr("id", function (d) { return d.id } )
            .attr("d", path)
    })

    d3.json("./data/states.topo.json", function(error, topo) {
        g.append("g")
            .attr("id", "states")
            .selectAll("path")
            .data(topojson.feature(topo, topo.objects.states).features)
            .enter()
            .append("path")
            .attr("id", function (d) { return d.id } )
            .attr("d", path)
    })

    var galleriesDiv = document.getElementById("galleries")

    var i = 0
    for (e in yearEvents) {
        var yearEvent = yearEvents[e]
        // create SVG route
        var origin = yearEvent[2],
            destination = yearEvent[3]
        if (origin === null) {
            yearEvent.push(null)
            continue
        }
        var pathId = "travelpath" + i
        svg.append("path")
            .datum({type: "LineString", coordinates: [origin, destination]})
            .attr("class", "route")
            .attr("id", pathId)
            .attr("d", path)
        var routeDiv = document.getElementById(pathId)
        var strokeColor = yearEvent[4]
        if (strokeColor !== null) {
            routeDiv.style.stroke = strokeColor
        }
        var length = routeDiv.getTotalLength()
        routeDiv.style.strokeDasharray = length + ' ' + length
        routeDiv.style.strokeDashoffset = length

        // create text span
        var eventTextDiv = document.createElement("span")
        eventTextDiv.className = "event-text"
        eventTextDiv.innerHTML = yearEvent[5]
        fixedDiv.appendChild(eventTextDiv)

        // create location marker
        // add circles to svg
        var destinationId = "destination" + i
        svg.append("circle")
            .attr("cx", projection(destination)[0] )
            .attr("cy", projection(destination)[1] )
            .attr("r", "3")
            .attr("class", "destination-marker")
            .attr("id", destinationId)
        var destinationMarkerCircle = document.getElementById(destinationId)

        // create images gallery
        var tooltipDiv = null
        if (yearEvent[6].length > 0) {
            // generate the gallery
            var galleryId = 'gallery' + i
            for (d in yearEvent[6]) {
                var imageData = yearEvent[6][d]
                var imageURL = imageData
                var imageTitle = null
                if (Array.isArray(imageData)) {
                    imageURL = imageData[0]
                    imageTitle = imageData[1]
                }
                var galleryImgA = document.createElement('a')
                if (window.location.protocol === 'file:' && imageURL[0] === '/') {
                    imageURL = imageURL.substring(1);
                } else if (!imageURL.startsWith('http')) {
                    imageURL = window.location.protocol + '//' + window.location.host + imageURL;
                }
                galleryImgA.href = imageURL
                if (imageTitle !== null) {
                    galleryImgA.title = imageTitle
                }
                galleryImgA.className = galleryId
                galleriesDiv.appendChild(galleryImgA)
            }
            // create a tooltip to point to the active location
            tooltipDiv = document.createElement("div")
            tooltipDiv.className = 'tooltip'
            tooltipDiv.innerHTML = 'Click for photos &nbsp;➡'
            galleriesDiv.appendChild(tooltipDiv)
            // add event listeners to display the gallery
            var galleryListener = function(gid){ return function(e){ halkaBox.run(gid).open(0) } }(galleryId);
            eventTextDiv.addEventListener('click', galleryListener)
            destinationMarkerCircle.addEventListener('click', galleryListener)
            tooltipDiv.addEventListener('click', galleryListener)
        }

        // store the route div and event text div elements at the end of the event array
        yearEvent.push({route: routeDiv, text: eventTextDiv, marker: destinationMarkerCircle, tooltip: tooltipDiv})

        // increment counter
        i += 1
    }

    return [projection, path, svg, g]
}

function registerListener (event, func) {
    window.addEventListener(event, func)
    func()
}

function updateTimelinePosition (timelineDiv, scrollPercent, timelineLength) {
    // start at 50% of the screen width, move left timelineLength pixels based on percent
    timelineDiv.style.left = ((window.innerWidth / 2) - (scrollPercent * timelineLength)) + 'px'
}

function updateRouteHighlights (scrollPercent) {
    // convert scroll percentage into a day number
    var dayNum = scrollPercent * DAYS_IN_YEAR
    for (e in yearEvents) {
        var yearEvent = yearEvents[e]
        var startDay = yearEvent[0],
            endDay = yearEvent[1]
        var route = yearEvent[yearEvent.length - 1].route
        if (route === null) continue
        var length = route.getTotalLength()
        var percentCompleted = Math.min(Math.max((endDay - dayNum) / (endDay - startDay), -1), 1)  // clamp between [-1,1]
        // starts at (length) and goes to (0)
        route.style.strokeDashoffset = percentCompleted * length
    }
}

function updateEventText (scrollPercent) {
    // convert scroll percentage into a day number
    var dayNum = scrollPercent * DAYS_IN_YEAR
    var i = 0
    for (e in yearEvents) {
        var yearEvent = yearEvents[e]
        var startDay = yearEvent[0],
            endDay = yearEvent[1]
        var eventTextDiv = yearEvent[yearEvent.length - 1].text
        // find the end day for this text
        var j = 1
        while (i + j < yearEvents.length) {
            var evt = yearEvents[i + j]
            if (evt[evt.length - 1].text.innerText !== eventTextDiv.innerText) {
                break
            } else {
                endDay = evt[1]
            }
            j += 1
        }
        // display or hide the event text
        var prevEvent = yearEvents[i - 1]
        if (dayNum >= startDay && dayNum <= endDay && prevEvent[prevEvent.length - 1].text.innerText !== eventTextDiv.innerText) {
            eventTextDiv.className = 'event-text active'
        } else {
            eventTextDiv.className = 'event-text'
        }
        i += 1
    }
}

function setCircleClass (destinationMarkerCircle, classes) {
    var userAgent = navigator.userAgent
    if (userAgent.indexOf('Edge') >= 0 || userAgent.indexOf('MSIE') >= 0 || userAgent.indexOf('rv:') >= 0) {
        destinationMarkerCircle.className["baseVal"] = classes
    } else {
        destinationMarkerCircle.classList = [classes]
    }
}

function updateDestinationMarker (scrollPercent) {
    // convert scroll percentage into a day number
    var dayNum = scrollPercent * DAYS_IN_YEAR
    var lastActive = null
    var lastTooltip = null
    for (e in yearEvents) {
        var yearEvent = yearEvents[e]
        var startDay = yearEvent[0],
            endDay = yearEvent[1]
        var destinationMarkerCircle = yearEvent[yearEvent.length - 1].marker
        var tooltipDiv = yearEvent[yearEvent.length - 1].tooltip
        if (dayNum >= endDay) {
            setCircleClass(destinationMarkerCircle, 'destination-marker active')
            lastActive = destinationMarkerCircle
            if (lastTooltip !== null) {
                // hide old tooltips
                lastTooltip.style.display = 'none'
            }
            lastTooltip = tooltipDiv
        } else {
            setCircleClass(destinationMarkerCircle, 'destination-marker')
            if (tooltipDiv !== null) {
                tooltipDiv.style.display = 'none'
            }
        }
    }
    if (lastActive !== null) {
        setCircleClass(lastActive, 'destination-marker active most-recent')
        if (lastTooltip !== null) {
            // set tooltip position
            var markerLocation = lastActive.getBoundingClientRect()
            lastTooltip.style.display = 'block'
            lastTooltip.style.left = (markerLocation.left + markerLocation.width / 2) + 'px'
            lastTooltip.style.top = (markerLocation.top + markerLocation.height / 2 - 38) + 'px'
        }
    }
}

document.addEventListener("DOMContentLoaded", function () {
    // Remove "no-js" class from <html> tag
    document.body.parentNode.className = ''

    var scrollLength = 20000
    var initialTextHeight = 600
    var timelineLength = 5000
    var contentDiv = document.getElementById("content")
    var fixedDiv = document.getElementById("fixed")
    var timelineDiv = document.getElementById("timeline")
    var mapDiv = document.getElementById("map")
    var scrollPercent = 0

    // setup UI
    buildTimeline(timelineDiv, timelineLength)
    var worldMap = setupWorldMap(fixedDiv)
    var mapProjection = worldMap[0],
        mapPath = worldMap[1],
        mapSVG = worldMap[2],
        mapG = worldMap[3]
    document.getElementById("initial-text").style.height = initialTextHeight

    var renderInProgress = false
    var render = function () {
        // lock
        if (renderInProgress)
            return
        renderInProgress = true

        // do render
        scrollPercent = Math.min((window.pageYOffset - initialTextHeight) / scrollLength, 1)
        // fixedDiv.innerText = (scrollPercent * 100) + '%'
        updateTimelinePosition(timelineDiv, scrollPercent, timelineLength)
        updateRouteHighlights(scrollPercent)
        updateEventText(scrollPercent)
        updateDestinationMarker(scrollPercent)

        // unlock
        renderInProgress = false
    }
    registerListener('scroll', render)

    var updateContentDivHeight = function () {
        // update content div length
        contentDiv.style.height = (window.innerHeight + initialTextHeight + scrollLength) + 'px'
        // update map location
        var w = mapDiv.clientWidth
        var h = mapDiv.clientHeight
        var svgHeight = w * mapHeight / mapWidth
        mapSVG.attr("width", w)
        mapSVG.attr("height", svgHeight)
        mapSVG.attr("style", "margin-top: -" + ((svgHeight - h) / 2) + 'px')
        // re-render
        render()
    }
    registerListener('resize', updateContentDivHeight)

})
