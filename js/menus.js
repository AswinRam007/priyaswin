/*
  MENUS. Each dish is [Tamil, English].
  A meal is either a plain list of dishes, or a list of [groupKey, dishes] groups.
*/
window.MENU_GROUPS = {
  sw: ["இனிப்பு", "Sweets"],
  sv: ["பலகாரம்", "Savouries"],
  tf: ["சிற்றுண்டி", "Tiffin"],
  ac: ["தொட்டுக்கொள்ள", "Accompaniments"],
  bv: ["பானங்கள்", "Beverages"],
  st: ["ஸ்டார்ட்டர்ஸ்", "Starters"],
  sd: ["பொரியல், பச்சடி", "Sides"],
  rc: ["சாதம், குழம்பு", "Rice & Curries"],
  mn: ["முதன்மை உணவு", "Mains"],
  fn: ["நிறைவாக", "To Finish"]
};

window.MENUS = {
  d1: {
    sub: "WEDNESDAY 24 FEBRUARY · BHUVANA BHAVANAM",
    title: "Day One · Engagement",
    defaultMeal: "Lunch",
    meals: {
      "Breakfast": [
        ["sw", [["பைனாப்பிள் கேசரி", "Pineapple Kesari"], ["முந்திரி பாயசம்", "Cashew Payasam"]]],
        ["tf", [["இட்லி", "Idli"], ["மெதுவடை", "Medu Vada"], ["பிளைன் சேவை", "Plain Rice Sevai"], ["புளி சேவை", "Tamarind Sevai"], ["பருப்பு சேவை", "Lentil Sevai"], ["லெமன் சேவை", "Lemon Sevai"]]],
        ["ac", [["சட்னி", "Chutney"], ["சாம்பார்", "Sambar"], ["வெஜிடபுள் சாலட்", "Vegetable Salad"]]],
        ["bv", [["காபி, டீ", "Coffee & Tea"]]]
      ],
      "Mid-morning": [["தட்டுவடை செட்", "Thattu Vadai Set"], ["ரோஸ் மில்க், சப்ஜா விதை", "Rose Milk with Sabja Seeds"]],
      "Lunch": [
        ["sw", [["குலோப் ஜாமூன்", "Gulab Jamun"], ["சேமியா ஜவ்வரிசி பாயசம்", "Vermicelli & Sago Payasam"]]],
        ["sv", [["வாழைப்பூ வடை", "Banana Flower Vada"]]],
        ["sd", [["ஆவக்காய் ஊறுகாய்", "Andhra Mango Pickle"], ["பூந்தி தயிர் பச்சடி", "Boondi Raita"], ["மஷ்ரூம் பெப்பர் ப்ரை", "Mushroom Pepper Fry"], ["சேனைக்கிழங்கு சாப்ஸ்", "Yam Chops"]]],
        ["rc", [["சாதம், அரிசி அப்பளம்", "Steamed Rice & Rice Papad"], ["பருப்பு பொடி, நெய்", "Lentil Powder with Ghee"], ["முருங்கை சின்ன வெங்காயம் சாம்பார்", "Drumstick & Shallot Sambar"], ["வெள்ளை பூசணி மோர்க்குழம்பு", "Ash Gourd Buttermilk Curry"], ["மைசூர் ரசம்", "Mysore Rasam"]]],
        ["fn", [["தயிர்", "Curd"], ["பட்டர்ஸ்காட்ச் ஐஸ்க்ரீம்", "Butterscotch Ice Cream"], ["பீடா பால்ஸ்", "Paan Balls"]]]
      ],
      "Evening": [["காபி, டீ", "Coffee & Tea"], ["வெஜிடபுள் கட்லெட், சாஸ்", "Vegetable Cutlet with Sauce"], ["பைனாப்பிள் ஜூஸ் (ஷாட்ஸ்)", "Pineapple Juice Shots"], ["தக்காளி சூப், பிரட் க்ரஞ்சஸ்", "Tomato Soup with Croutons"]],
      "Dinner": [
        ["sw", [["அசோகா அல்வா", "Ashoka Halwa"]]],
        ["st", [["கோபி மஞ்சூரியன்", "Gobi Manchurian"]]],
        ["tf", [["காஞ்சிபுரம் இட்லி", "Kanchipuram Idli"], ["மைசூர் மசால் ரோஸ்ட்", "Mysore Masala Roast"], ["சங்குபூ இடியாப்பம்", "Blue Pea Flower Idiyappam"]]],
        ["mn", [["ருமாலி ரொட்டி", "Rumali Roti"], ["பாலக் பனீர் கிரேவி", "Palak Paneer Gravy"], ["தயிர் சாதம்", "Curd Rice"]]],
        ["ac", [["ஆந்திரா நல்ல காரம் பொடி, நல்லெண்ணெய்", "Andhra Spice Powder with Sesame Oil"], ["வெஜிடபுள் பாயா", "Vegetable Paya"], ["சட்னி", "Chutney"], ["சாம்பார்", "Sambar"], ["மா இஞ்சி ஊறுகாய்", "Mango Ginger Pickle"]]],
        ["fn", [["ப்ரூட்ஸ் சாலட்", "Fruit Salad"], ["ஸ்வீட் பீடா", "Sweet Paan"], ["பாதாம் பால் (சூடாக)", "Hot Badam Milk"]]]
      ]
    }
  },
  d2: {
    sub: "THURSDAY 25 FEBRUARY · BHUVANA BHAVANAM",
    title: "Day Two · Wedding",
    defaultMeal: "Lunch",
    meals: {
      "Breakfast": [
        ["sw", [["காசி அல்வா", "Ash Gourd Halwa"], ["தேங்காய் ஸ்வீட் பப்பு ரொட்டை", "Pappu Rottai"]]],
        ["tf", [["பருப்பு ரொட்டை", "Pappu Rottai"], ["மினி ஆனியன் ஊத்தப்பம்", "Mini Onion Uthappam"], ["காரம் தோசை", "Spicy Dosa"]]],
        ["ac", [["பருப்பு ரசம்", "Dal Rasam"], ["சட்னி", "Chutney"], ["சாம்பார்", "Sambar"], ["தக்காளி சட்னி", "Tomato Chutney"], ["பொதினா சட்னி", "Mint Chutney"], ["பாம்பே சாம்பார்", "Bombay Sambar"]]],
        ["bv", [["காபி, டீ", "Coffee & Tea"]]]
      ],
      "Mid-morning": [["தேங்காய் போளி", "Coconut Poli"], ["புளுசு வடை", "Pulusu Vada"], ["நன்னாரி சர்பத், சப்ஜா", "Nannari Sherbet with Sabja Seeds"]],
      "Lunch": [
        ["sw", [["மோத்தி லட்டு", "Motichoor Laddu"], ["அடைப்பிரதமன் பாயசம்", "Ada Pradhaman Payasam"]]],
        ["sv", [["மசால் வடை", "Masala Vada"]]],
        ["sd", [["வடுமாங்காய் ஊறுகாய்", "Tender Mango Pickle"], ["வெள்ளரி தயிர் பச்சடி", "Cucumber Raita"], ["பீட்ரூட் ஸ்வீட் பச்சடி", "Sweet Beetroot Pachadi"], ["உருளை பட்டாணி மசாலா பொறியல்", "Potato & Peas Masala Stir-fry"], ["பீன்ஸ் உசிலி", "Beans with Crumbled Lentils"]]],
        ["rc", [["தேங்காய் சாதம்", "Coconut Rice"], ["கறிவேப்பிலை சாதம்", "Curry Leaf Rice"], ["சாதம், அப்பளம்", "Steamed Rice & Papad"], ["பருப்பு, நெய்", "Dal with Ghee"], ["வெஜிடபுள் சாம்பார்", "Vegetable Sambar"], ["மோர்க்குழம்பு (உருண்டையுடன்)", "Buttermilk Curry with Dumplings"], ["தக்காளி பூண்டு ரசம்", "Tomato Garlic Rasam"]]],
        ["fn", [["தயிர்", "Curd"], ["பாதாம் பிஸ்தா குல்ஃபி ஐஸ்க்ரீம்", "Badam Pista Kulfi Ice Cream"], ["ஸ்வீட் பீடா", "Sweet Paan"], ["வாழைப்பழம்", "Banana"]]]
      ]
    }
  },
  r: {
    sub: "SUNDAY 7 MARCH · S.R KALYANA MAHAL",
    title: "Wedding Reception",
    defaultMeal: "Dinner",
    meals: {
      "Breakfast": [
        ["sw", [["நெல்லை கோதுமை அல்வா", "Tirunelveli Wheat Halwa"]]],
        ["tf", [["ப்ளோட்டிங் சாம்பார் இட்லி", "Floating Sambar Idli"], ["மெதுவடை", "Medu Vada"], ["நெய் பொங்கல்", "Ghee Pongal"], ["பொடி ரோஸ்ட்", "Podi Roast Dosa"]]],
        ["ac", [["சட்னி", "Chutney"], ["சாம்பார்", "Sambar"], ["தக்காளி சட்னி", "Tomato Chutney"]]],
        ["bv", [["காபி, டீ", "Coffee & Tea"]]]
      ],
      "Mid-morning": [["ராஜ்மா பீன்ஸ் சுண்டல்", "Kidney Bean Sundal"], ["ஆந்திரா பூத்தரேகலு", "Andhra Paper Sweet"], ["வெஜ் கார்ன் சூப்", "Vegetable Corn Soup"]],
      "Lunch": [
        ["sw", [["மக்மல் பூரி", "Makhmal Poori"], ["கேரட் கீர்", "Carrot Kheer"]]],
        ["sv", [["வெஜிடபுள் போண்டா", "Vegetable Bonda"]]],
        ["sd", [["ஆவக்காய் மாங்காய் ஊறுகாய்", "Andhra Mango Pickle"], ["வெள்ளரி தயிர் பச்சடி", "Cucumber Raita"], ["பைனாப்பிள் ஸ்வீட் பச்சடி", "Sweet Pineapple Pachadi"], ["பீன்ஸ் உசிலி", "Beans with Crumbled Lentils"], ["உருளைக்கிழங்கு ரோஸ்ட்", "Potato Roast"]]],
        ["rc", [["குடைமிளகாய் சாதம்", "Capsicum Rice"], ["சாதம், அரிசி அப்பளம்", "Steamed Rice & Rice Papad"], ["பருப்பு, நெய்", "Dal with Ghee"], ["வெண்டைக்காய் சாம்பார்", "Okra Sambar"], ["மோர்க்குழம்பு (உளுந்து உருண்டையுடன்)", "Buttermilk Curry with Urad Dal Dumplings"], ["மைசூர் ரசம்", "Mysore Rasam"]]],
        ["fn", [["பானைத் தயிர்", "Clay-pot Curd"], ["ஆரஞ்சு பழம் ஐஸ்க்ரீம்", "Orange Ice Cream"], ["ஸ்வீட் பீடா", "Sweet Paan"]]]
      ],
      "Evening": [["கார்ன் சமோசா, சாஸ்", "Corn Samosa with Sauce"], ["காபி, டீ", "Coffee & Tea"]],
      "Dinner": [
        ["sw", [["ரபடி மோத்திசூர் ஷாட்ஸ்", "Rabri Motichoor Shots"], ["ராஸ்பெர்ரி ரசமலாய்", "Raspberry Rasmalai"], ["அரபிக் பக்லவா", "Arabic Baklava"]]],
        ["st", [["ஹனி கோபி மஞ்சூரியன்", "Honey Gobi Manchurian"]]],
        ["tf", [["காஞ்சிபுரம் இட்லி", "Kanchipuram Idli"], ["செட் தோசை", "Set Dosa"], ["சோளப் பணியாரம்", "Jowar Paniyaram"]]],
        ["mn", [["மிண்ட் ருமாலி ரொட்டி", "Mint Rumali Roti"], ["பஞ்சாபி பனீர் மசாலா", "Punjabi Paneer Masala"], ["சைவ மட்டன் பிரியாணி", "Veg Mutton Biryani"], ["தயிர் சாதம்", "Curd Rice"]]],
        ["ac", [["ஆந்திரா நல்ல காரம் பொடி, நல்லெண்ணெய்", "Andhra Spice Powder with Sesame Oil"], ["வடகறி", "Vada Curry"], ["சட்னி", "Chutney"], ["சாம்பார்", "Sambar"], ["கார சட்னி", "Spicy Chutney"], ["ஆனியன் ராய்த்தா", "Onion Raita"], ["மா இஞ்சி ஊறுகாய்", "Mango Ginger Pickle"]]],
        ["fn", [["பட்டர்ஸ்காட்ச் ஐஸ்க்ரீம்", "Butterscotch Ice Cream"], ["ஸ்வீட் பீடா", "Sweet Paan"]]]
      ]
    }
  }
};
