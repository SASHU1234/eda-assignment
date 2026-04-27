const fs = require('fs');

const REAL_NAMES = [
  "Alex Thompson", "Sarah Chen", "Marcus Rodriguez", "Emma Wilson", "David Park",
  "Sofia Kowalski", "James O'Connor", "Linda Wu", "Michael Brown", "Priya Sharma",
  "Chris Evans", "Yuki Tanaka", "Fatima Al-Sayed", "Robert Miller", "Olivia Davis",
  "William Moore", "Elizabeth Taylor", "Joseph Anderson", "Barbara Thomas", "Thomas Jackson",
  "Kevin White", "Jessica Lee", "Daniel Kim", "Rachel Green", "Matthew Perry",
  "Courteney Cox", "Lisa Kudrow", "David Schwimmer", "Jennifer Aniston", "Paul Rudd",
  "Steve Carell", "Rainn Wilson", "John Krasinski", "Jenna Fischer", "B.J. Novak",
  "Ed Helms", "Mindy Kaling", "Craig Robinson", "Ellie Kemper", "Zach Woods",
  "Will Ferrell", "Amy Poehler", "Tina Fey", "Maya Rudolph", "Kristen Wiig",
  "Bill Hader", "Seth Meyers", "Andy Samberg", "Fred Armisen", "Kenan Thompson"
];

const ECOMMERCE_COMMENTS = {
  "Shipping Delays": [
    { t: "My anniversary gift arrived 10 days late. Completely ruined the surprise.", r: 1 },
    { t: "Paid for overnight shipping. It took four days.", r: 1 },
    { t: "Package was marked as delivered but never arrived.", r: 1 },
    { t: "The 'estimated delivery' date kept moving back every single day.", r: 1 },
    { t: "Waited 3 weeks for an item that was 'in stock'.", r: 1 },
    { t: "Worst shipping experience. The carrier left my $500 monitor out in the rain.", r: 1 },
    { t: "Delivery was slow and the packaging was so flimsy that the product box inside was heavily dented.", r: 2 },
    { t: "Took over a week to even process the order before it shipped.", r: 2 },
    { t: "Tracking link didn't work for the first 5 days. Had no idea where my package was.", r: 2 },
    { t: "Arrived three days after the guaranteed window. They offered a $5 coupon as compensation.", r: 2 },
    { t: "They used a cheap regional carrier that lost the package for two days before finding it.", r: 2 },
    { t: "Shipping was on time, but the box was left in the rain because the driver didn't ring the doorbell.", r: 3 },
    { t: "Arrived a day earlier than expected. The packaging was very secure and eco-friendly.", r: 4 }
  ],
  "Defective Product": [
    { t: "The laptop screen had a massive crack right out of the box.", r: 1 },
    { t: "The blender motor started smoking during the first use.", r: 1 },
    { t: "The stitching on the jacket came undone after one wash.", r: 2 },
    { t: "One of the earbuds stopped working after a week.", r: 2 },
    { t: "The smart bulb keeps disconnecting from the Wi-Fi. Hardware seems faulty.", r: 2 },
    { t: "The item works, but there's a small scratch on the back.", r: 3 },
    { t: "The battery life is only half of what was advertised. Misleading specs.", r: 3 },
    { t: "It's a decent product for the price, but feels a bit flimsy.", r: 3 },
    { t: "Fabric feels great. Fits perfectly. Would give 5 stars if there were more color options.", r: 4 },
    { t: "Excellent variety and quality. Exactly as described in the listing.", r: 4 }
  ],
  "Poor Customer Service": [
    { t: "Spent 3 hours on hold only to be disconnected.", r: 1 },
    { t: "They resolved my issue eventually, but it took four different agents and ten emails.", r: 2 },
    { t: "Support was helpful once I got through, but the initial bot was useless.", r: 3 },
    { t: "Email support takes 48 hours to reply. It's okay, but not great.", r: 3 },
    { t: "Had a small issue with a discount code and the agent fixed it within 5 minutes.", r: 4 },
    { t: "The returns process was surprisingly painless. Quick refund processed.", r: 4 },
    { t: "They went above and beyond. My package was stolen, and they sent a replacement overnight for free.", r: 5 },
    { t: "The support rep stayed on the phone with me for an hour to help me set it up.", r: 5 }
  ],
  "Billing Errors": [
    { t: "I was double-billed for my subscription. It's been three weeks and I still haven't seen a refund.", r: 1 },
    { t: "Applied a $50 gift card but it wasn't deducted from the total.", r: 1 },
    { t: "The 'free shipping' code didn't work at checkout even though I met the $100 minimum.", r: 2 },
    { t: "Invoice had the wrong tax amount. They fixed it, but I shouldn't have to audit my receipts.", r: 3 },
    { t: "Love the Apple Pay integration. Makes buying things on the go incredibly fast without billing hiccups.", r: 4 }
  ],
  "Website Bug": [
    { t: "The 'Complete Purchase' button is unresponsive on Safari.", r: 1 },
    { t: "Can't update my shipping address in my profile. It keeps reverting.", r: 2 },
    { t: "The 'Wishlist' feature doesn't always save items.", r: 3 },
    { t: "The clean layout makes it easy to find what I'm looking for.", r: 4 }
  ],
  "Product Quality": [
    { t: "The build quality of the speakers is impressive.", r: 4 },
    { t: "This is hands down the best quality headphones I've ever owned.", r: 5 },
    { t: "Incredible craftsmanship. It feels like a product that will last a lifetime.", r: 5 },
    { t: "Exceeded all my expectations. The material is luxurious and it functions flawlessly.", r: 5 }
  ]
};

const SOCIAL_MEDIA_COMMENTS = {
  "Algorithm & Feed": [
    { t: "The new algorithm is terrible. My feed is flooded with ads.", r: 1 },
    { t: "I only see posts from three people now. It completely ignores the hundreds of others I follow.", r: 1 },
    { t: "The timeline is no longer chronological. I'm seeing posts from 4 days ago right at the top.", r: 1 },
    { t: "Stop shoving 'suggested reels' down my throat!", r: 1 },
    { t: "The search function is useless. I search for a specific friend and it shows me influencers first.", r: 2 },
    { t: "Hashtags don't work anymore. You only get visibility if you pay to boost your post.", r: 2 },
    { t: "The 'following' tab is hidden behind three menus now.", r: 2 },
    { t: "It's okay for killing time, but I miss the old days when it was just about connecting with friends.", r: 3 },
    { t: "The content variety is lacking. It's becoming an echo chamber.", r: 3 },
    { t: "The discover page has actually been showing me really interesting, relevant creators lately.", r: 4 }
  ],
  "App Stability": [
    { t: "The app crashes every time I try to upload a video or open the camera.", r: 1 },
    { t: "Battery drains by 20% in just ten minutes of scrolling.", r: 1 },
    { t: "Images often fail to load, showing blank gray boxes.", r: 2 },
    { t: "Notifications are wildly delayed.", r: 2 },
    { t: "Video compression is too aggressive. High-quality uploads look pixelated.", r: 3 }
  ],
  "Content Moderation": [
    { t: "Reported obvious bot accounts and support said it 'didn't violate guidelines'.", r: 1 },
    { t: "My benign comment was deleted for 'hate speech'. Broken system.", r: 1 },
    { t: "The reporting system is entirely automated.", r: 2 },
    { t: "Moderation is inconsistent. Some days strict, other days anything goes.", r: 3 },
    { t: "The account verification process is too opaque.", r: 3 },
    { t: "They actually responded to my support ticket within a day.", r: 4 },
    { t: "The community guidelines are finally being enforced fairly.", r: 4 },
    { t: "The safety tools for creators are top-notch.", r: 5 },
    { t: "Support recovered my hacked account in less than an hour.", r: 5 }
  ],
  "Ads & Spam": [
    { t: "I'm getting 5 scam messages a day in my DMs.", r: 1 },
    { t: "The ratio of ads to actual posts is now 1:1.", r: 1 },
    { t: "Pop-up ads blocking the entire screen when I just open the app.", r: 2 },
    { t: "Ads are annoying but at least some of them are relevant.", r: 3 },
    { t: "The built-in ad blocker for premium users works flawlessly.", r: 4 },
    { t: "Ad targeting has actually led me to some great products recently.", r: 5 }
  ],
  "Privacy & Security": [
    { t: "Found a major bug where my 'private' stories were visible.", r: 1 },
    { t: "They keep prompting me to sync my contacts every single day.", r: 2 },
    { t: "The privacy settings are robust but too complicated to navigate.", r: 3 },
    { t: "Love the new granular controls over who can comment on my posts.", r: 4 },
    { t: "Two-factor authentication setup was seamless.", r: 5 }
  ],
  "UI/UX Design": [
    { t: "The new layout is completely unintuitive.", r: 3 },
    { t: "The recent redesign of the profile page looks very sleek and modern.", r: 4 },
    { t: "Group chats are finally organized properly.", r: 4 },
    { t: "Absolutely love the minimalist design.", r: 5 },
    { t: "The interface is buttery smooth. Animations are perfect.", r: 5 }
  ]
};

const MUSIC_PLAYER_COMMENTS = {
  "Streaming Quality": [
    { t: "Constant buffering even on high-speed Wi-Fi.", r: 1 },
    { t: "The audio randomly drops to a terribly low bitrate.", r: 1 },
    { t: "Songs skip constantly in the middle of playback.", r: 1 },
    { t: "Volume normalization is all over the place.", r: 2 },
    { t: "Casting to my TV works only half the time.", r: 2 },
    { t: "Audio quality is fine for casual listening, but audiophiles will notice the compression.", r: 3 },
    { t: "Recommendations are hit or miss.", r: 3 },
    { t: "The curated playlists are consistently excellent.", r: 4 }
  ],
  "Playback Bugs": [
    { t: "The shuffle mode is broken. Plays the same 10 songs.", r: 1 },
    { t: "The app randomly pauses when my phone screen turns off.", r: 1 },
    { t: "Crossfade abruptly cuts off the ends of songs.", r: 1 },
    { t: "The queue system is very confusing.", r: 2 },
    { t: "Lock screen controls disappear randomly.", r: 2 },
    { t: "The app uses a lot of RAM. Older phones might struggle.", r: 3 },
    { t: "Car play integration is decent, but the UI is clunky.", r: 3 },
    { t: "Transitions between songs are fairly smooth now.", r: 4 },
    { t: "Gapless playback finally works as intended.", r: 5 }
  ],
  "Subscription Issues": [
    { t: "I was charged for a family plan instead of individual.", r: 1 },
    { t: "Cancelled my trial but still got billed.", r: 1 },
    { t: "Student discount verification is broken.", r: 2 },
    { t: "The price is fair, but they keep removing features from the basic tier.", r: 3 },
    { t: "The family plan is great value.", r: 4 },
    { t: "Customer service quickly refunded an accidental purchase.", r: 4 },
    { t: "Been a subscriber for 5 years and never had a single billing issue.", r: 5 },
    { t: "The annual plan saves me a lot of money.", r: 5 }
  ],
  "Ad Experience": [
    { t: "The amount of unskippable ads on the free tier is ridiculous.", r: 1 },
    { t: "I pay for premium and still hear host-read ads in podcasts.", r: 1 },
    { t: "The visual banner ads cover up play buttons.", r: 2 },
    { t: "Ads are loud compared to the music.", r: 3 },
    { t: "Premium is totally worth it to never hear an ad again.", r: 5 }
  ],
  "Offline Playback": [
    { t: "Downloaded songs simply won't play when I'm on a plane.", r: 1 },
    { t: "Downloads clear themselves automatically.", r: 2 },
    { t: "The offline mode works, but you have to manually toggle it.", r: 3 },
    { t: "Smart downloads feature is great.", r: 4 },
    { t: "Never skips a beat even in subway tunnels.", r: 5 }
  ],
  "Audio Quality": [
    { t: "The 'High Fidelity' audio is okay, but I can't really tell the difference.", r: 3 },
    { t: "Spatial audio support is a game changer.", r: 4 },
    { t: "The custom equalizer is fantastic.", r: 4 },
    { t: "Best sounding music app on the market.", r: 5 },
    { t: "The remaster quality on classic albums is breathtaking.", r: 5 }
  ]
};

const AI_CHATBOT_COMMENTS = {
  "Latency & Speed": [
    { t: "The response time has slowed to a crawl. Takes 30 seconds for a paragraph.", r: 1 },
    { t: "Network errors constantly interrupt long outputs.", r: 1 },
    { t: "During peak hours, it just hangs on 'generating' forever.", r: 1 },
    { t: "Voice mode latency is terrible.", r: 1 },
    { t: "The mobile app takes way longer to respond than the desktop site.", r: 2 },
    { t: "Code generation is painfully slow character-by-character.", r: 2 },
    { t: "Image generation takes up to 5 minutes sometimes.", r: 2 },
    { t: "Speed is generally okay, but degrades noticeably on weekends.", r: 3 },
    { t: "Sometimes it's blazing fast, other times it crawls.", r: 3 },
    { t: "The new lightweight model is blazingly fast. Instant responses.", r: 5 }
  ],
  "Hallucination & Accuracy": [
    { t: "Confidently gave me completely wrong legal advice.", r: 1 },
    { t: "Fabricated citations and links to non-existent papers.", r: 1 },
    { t: "It struggles heavily with logic puzzles, contradicting itself.", r: 2 },
    { t: "The knowledge cutoff date is incredibly frustrating.", r: 2 },
    { t: "It's good for creative writing, but I wouldn't trust it with hard facts.", r: 3 },
    { t: "Translation is decent for common languages, but struggles with idioms.", r: 3 },
    { t: "Reasoned through a complex philosophical argument flawlessly.", r: 5 },
    { t: "Fact-checking abilities are improving.", r: 4 }
  ],
  "Instruction Following": [
    { t: "Seems to have developed a 'lazy' streak. Tells me to do it myself.", r: 1 },
    { t: "Asked for NO markdown, still formatted headers.", r: 1 },
    { t: "I ask it to be concise, and it still gives an essay.", r: 2 },
    { t: "Generally does what you ask, but you have to be very specific.", r: 3 },
    { t: "Follows complex formatting instructions perfectly.", r: 4 },
    { t: "The new system prompts keep the bot focused.", r: 4 },
    { t: "Executes multi-step instructions with 100% accuracy.", r: 5 },
    { t: "Perfectly captured the exact tone of voice I asked for.", r: 5 }
  ],
  "Usage Limits": [
    { t: "Hit the 'message cap' after only 10 prompts today.", r: 1 },
    { t: "Tokens are consumed too quickly when uploading documents.", r: 2 },
    { t: "Free tier is fine, but limits hit quickly if you're working.", r: 3 },
    { t: "Pro plan limits are generous.", r: 4 },
    { t: "Never hit the API rate limit on enterprise tier.", r: 5 }
  ],
  "Context & Memory": [
    { t: "Loses the context of the conversation after 3 messages.", r: 1 },
    { t: "Switching models wipes chat history context.", r: 2 },
    { t: "Remembers the start of chat well, forgets the middle.", r: 3 },
    { t: "The new memory feature actually remembers my preferences.", r: 4 },
    { t: "Context window is massive now, reads entire books.", r: 5 }
  ],
  "Response Quality": [
    { t: "The output is technically correct but often feels very generic.", r: 3 },
    { t: "Nuance and depth of the generated text is fantastic.", r: 4 },
    { t: "Coding abilities are top-tier. Saved me hours.", r: 4 },
    { t: "The most human-like AI I've ever used.", r: 5 },
    { t: "An indispensable tool. Revolutionized my workflow.", r: 5 }
  ]
};

const PREDICTION_BOT_COMMENTS = {
  "Real-time Latency": [
    { t: "The 'live' signals are delayed by 5 seconds.", r: 1 },
    { t: "Chart updates freeze constantly during high volatility events.", r: 1 },
    { t: "Alerts push to my phone 10 minutes after price target hit.", r: 1 },
    { t: "The backtesting engine is incredibly slow.", r: 2 },
    { t: "Mobile app charts are laggy. Zooming in is a stuttering mess.", r: 2 },
    { t: "Latency is fine for swing trading, but not day trading.", r: 3 },
    { t: "Server uptime has been flawless. Didn't stutter once.", r: 5 }
  ],
  "Prediction Accuracy": [
    { t: "Predicted an 80% chance of a market surge that turned into a crash.", r: 1 },
    { t: "Win rate claimed on website is a fabrication.", r: 1 },
    { t: "Works okay in a bull market, but gets destroyed during consolidation.", r: 2 },
    { t: "Sentiment analysis misinterprets sarcasm on social media.", r: 2 },
    { t: "Useful tool for confirmation, but wouldn't trade blindly.", r: 3 },
    { t: "The auto-fibonacci tool is often inaccurate.", r: 3 },
    { t: "The momentum indicator caught the bottom perfectly.", r: 4 },
    { t: "Pattern recognition is uncanny.", r: 5 }
  ],
  "Technical Support": [
    { t: "Took 3 days to send me a link to the docs I already read.", r: 1 },
    { t: "My automated strategy glitched and support refused responsibility.", r: 1 },
    { t: "There's no live chat, only a ticket system.", r: 2 },
    { t: "Support lacks deep technical knowledge for algorithmic questions.", r: 3 },
    { t: "The onboarding specialist was extremely helpful.", r: 4 },
    { t: "They regularly host webinars that teach advanced features.", r: 4 },
    { t: "World-class support. Patched a bug within 24 hours.", r: 5 },
    { t: "VIP support channel is worth every penny.", r: 5 }
  ],
  "Hidden Fees": [
    { t: "Started charging a 'transaction fee' on top of subscription.", r: 1 },
    { t: "Premium indicators cost extra even on highest tier.", r: 2 },
    { t: "Pricing is transparent enough, but still quite expensive.", r: 3 },
    { t: "No hidden fees at all. Flat monthly rate is refreshing.", r: 4 },
    { t: "Best value in the space by far.", r: 5 }
  ],
  "Data Reliability": [
    { t: "Pulling data from a source that's clearly lagging.", r: 1 },
    { t: "Historical data has gaps. Several days missing.", r: 2 },
    { t: "Data is generally solid, but occasionally spikes incorrectly.", r: 3 },
    { t: "Multi-exchange data aggregation is fantastic.", r: 4 },
    { t: "Tick data is immaculately clean.", r: 5 }
  ],
  "UI/Navigation": [
    { t: "The UI is packed with features, making it overwhelming.", r: 3 },
    { t: "The dashboard is incredibly clean and customizable.", r: 4 },
    { t: "Charting tools are top-notch. Intuitive drawing tools.", r: 4 },
    { t: "The most powerful and intuitive trading interface I've used.", r: 5 },
    { t: "Scripting custom indicators is a breeze.", r: 5 }
  ]
};

const formatReviews = (sector, catMapping, namePrefix) => {
  const result = [];
  let idCounter = 0;
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'];

  for (const [cat, items] of Object.entries(catMapping)) {
    for (const item of items) {
      const monthStr = months[Math.floor(Math.random() * months.length)];
      result.push({
        id: sector.replace(/\s+/g, '-').toLowerCase() + '-rev-' + idCounter,
        user: namePrefix + ' User ' + (idCounter + 1),
        rating: item.r,
        text: item.t,
        issueCategory: cat,
        date: monthStr + ' ' + String(Math.floor(Math.random() * 28) + 1).padStart(2, '0') + ', 2025'
      });
      idCounter++;
    }
  }

  // Ensure exactly 50 items (pad or truncate)
  if (result.length > 50) result.length = 50;
  while (result.length < 50) {
    const randomCat = Object.keys(catMapping)[Math.floor(Math.random() * Object.keys(catMapping).length)];
    const monthStr = months[Math.floor(Math.random() * months.length)];
    result.push({
      id: sector.replace(/\s+/g, '-').toLowerCase() + '-rev-' + idCounter,
      user: namePrefix + ' User ' + (idCounter + 1),
      rating: 3,
      text: "Generic feedback to fill space.",
      issueCategory: randomCat,
      date: monthStr + ' ' + String(Math.floor(Math.random() * 28) + 1).padStart(2, '0') + ', 2025'
    });
    idCounter++;
  }

  // Shuffle the result array slightly to mix things up
  result.sort(() => Math.random() - 0.5);

  return result;
};

const allData = {
  'E-Commerce': formatReviews('E-Commerce', ECOMMERCE_COMMENTS, 'EC'),
  'Social Media': formatReviews('Social Media', SOCIAL_MEDIA_COMMENTS, 'SM'),
  'Music Player': formatReviews('Music Player', MUSIC_PLAYER_COMMENTS, 'MP'),
  'AI Chatbot': formatReviews('AI Chatbot', AI_CHATBOT_COMMENTS, 'AI'),
  'Prediction Bot': formatReviews('Prediction Bot', PREDICTION_BOT_COMMENTS, 'PB')
};

// Assign real names to the formatted data
for (const sector in allData) {
  for (let i = 0; i < allData[sector].length; i++) {
    allData[sector][i].user = REAL_NAMES[i];
  }
}

const newContent = "export const SECTORS = [\n" +
  "  'E-Commerce',\n" +
  "  'Social Media',\n" +
  "  'Music Player',\n" +
  "  'AI Chatbot',\n" +
  "  'Prediction Bot'\n" +
  "];\n\n" +
  "export const initialReviewsData: Record<string, any[]> = " + JSON.stringify(allData, null, 2) + ";\n\n" +
  "export interface ParetoItem {\n" +
  "  category: string;\n" +
  "  count: number;\n" +
  "  percentage: number;\n" +
  "  cumulativePercentage: number;\n" +
  "  isVitalFew: boolean;\n" +
  "}\n\n" +
  "export function computeParetoData(reviews: any[]): { paretoData: ParetoItem[]; totalComplaints: number; totalReviews: number } {\n" +
  "  const totalReviews = reviews.length;\n" +
  "  const complaints = reviews.filter(r => r.rating <= 3);\n" +
  "  const totalComplaints = complaints.length;\n\n" +
  "  if (totalComplaints === 0) return { paretoData: [], totalComplaints: 0, totalReviews };\n\n" +
  "  const frequencyMap: Record<string, number> = {};\n" +
  "  complaints.forEach(r => { frequencyMap[r.issueCategory] = (frequencyMap[r.issueCategory] || 0) + 1; });\n\n" +
  "  const sorted = Object.entries(frequencyMap)\n" +
  "    .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))\n" +
  "    .map(([category, count]) => ({ category, count }));\n\n" +
  "  let cumulativeCount = 0;\n" +
  "  let crossed80 = false;\n" +
  "  const paretoData: ParetoItem[] = sorted.map(item => {\n" +
  "    cumulativeCount += item.count;\n" +
  "    const percentage = (item.count / totalComplaints) * 100;\n" +
  "    const cumulativePercentage = (cumulativeCount / totalComplaints) * 100;\n" +
  "    let isVitalFew = false;\n" +
  "    if (!crossed80) { isVitalFew = true; if (cumulativePercentage >= 80) crossed80 = true; }\n" +
  "    return {\n" +
  "      category: item.category,\n" +
  "      count: item.count,\n" +
  "      percentage: Math.round(percentage * 10) / 10,\n" +
  "      cumulativePercentage: Math.round(cumulativePercentage * 10) / 10,\n" +
  "      isVitalFew\n" +
  "    };\n" +
  "  });\n" +
  "  return { paretoData, totalComplaints, totalReviews };\n" +
  "}\n\n" +
  "export function generateParetoAnalysis(reviews: any[]): string {\n" +
  "  const { paretoData, totalComplaints, totalReviews } = computeParetoData(reviews);\n" +
  "  if (paretoData.length === 0) return `All ${totalReviews} reviews are positive. No complaints to analyze.`;\n" +
  "  const vitalFew = paretoData.filter(d => d.isVitalFew);\n" +
  "  const vitalFewCumulative = vitalFew.length > 0 ? vitalFew[vitalFew.length - 1].cumulativePercentage : 0;\n" +
  "  const vitalFewNames = vitalFew.map(d => `\"${d.category}\" (${d.count})`).join(', ');\n" +
  "  const topIssue = paretoData[0];\n" +
  "  const complaintRate = ((totalComplaints / totalReviews) * 100).toFixed(0);\n" +
  "  return `Analysis of ${totalReviews} reviews reveals ${totalComplaints} complaints (${complaintRate}% rate). ${vitalFew.length} categories — ${vitalFewNames} — account for ${vitalFewCumulative}% of feedback. The top issue is \"${topIssue.category}\" (${topIssue.percentage}%). Prioritize these \"vital few\" for maximum impact.`;\n" +
  "}\n\n" +
  "export const getSectorChartData = (reviews: any[]) => {\n" +
  "  const data = [\n" +
  "    { name: 'Wk 1', value: 0 },\n" +
  "    { name: 'Wk 2', value: 0 },\n" +
  "    { name: 'Wk 3', value: 0 },\n" +
  "    { name: 'Wk 4', value: 0 },\n" +
  "  ];\n" +
  "  reviews.forEach(r => {\n" +
  "    if (r.rating <= 3) {\n" +
  "      const parts = r.date.split(' ');\n" +
  "      if (parts.length >= 2) {\n" +
  "        const dayStr = parts[1].replace(',', '');\n" +
  "        const day = parseInt(dayStr, 10);\n" +
  "        if (day <= 7) data[0].value++;\n" +
  "        else if (day <= 14) data[1].value++;\n" +
  "        else if (day <= 21) data[2].value++;\n" +
  "        else data[3].value++;\n" +
  "      }\n" +
  "    }\n" +
  "  });\n" +
  "  return data;\n" +
  "};\n";

fs.writeFileSync('src/data.ts', newContent, 'utf8');
console.log('Successfully updated data.ts with varied skews and dynamic functions.');
