// app/phishing.js
const templates = [
  {
    title: "🎁 You’ve Won Free YouTube Premium!",
    message: "Activate your free subscription before it expires.",
    buttonText: "Activate Now",
  },
  {
    title: "🚀 Upgrade to YouTube Premium for Free",
    message: "Enjoy ad-free videos and exclusive content. Limited time offer!",
    buttonText: "Get Premium",
  },
  {
    title: "🎉 Special YouTube Giveaway!",
    message: "Claim your free YouTube Premium access today.",
    buttonText: "Claim Access",
  },
];

function getRandomPhishingTemplate() {
  return templates[Math.floor(Math.random() * templates.length)];
}

module.exports = { getRandomPhishingTemplate };
