const STORAGE_KEY = "dsa_tracker_problems";

const starterProblems = [
    {
        id: 1,
        title: "Two Sum",
        topic: "Arrays",
        difficulty: "Easy",
        status: "Solved",
        url: "https://leetcode.com/problems/two-sum/",
        notes: "Hash map se complement check karo"
    },
    {
        id: 2,
        title: "Sqrt(x)",
        topic: "Binary Search",
        difficulty: "Easy",
        status: "Revision",
        url: "https://leetcode.com/problems/sqrtx/",
        notes: "Use long long for mid * mid to avoid overflow"
    },
    {
        id: 3,
        title: "Fruit Into Baskets",
        topic: "Sliding Window",
        difficulty: "Medium",
        status: "Solved",
        url: "https://leetcode.com/problems/fruit-into-baskets/",
        notes: "Window me max 2 unique types rakho"
    },
    {
        id: 4,
        title: "Longest Substring Without Repeating Characters",
        topic: "Sliding Window",
        difficulty: "Medium",
        status: "Revision",
        url: "https://leetcode.com/problems/longest-substring-without-repeating-characters/",
        notes: "Last seen index store karke left pointer jump karao"
    },
    {
        id: 5,
        title: "Trapping Rain Water",
        topic: "Two Pointers",
        difficulty: "Hard",
        status: "Todo",
        url: "https://leetcode.com/problems/trapping-rain-water/",
        notes: ""
    }
];


function saveProblems(list) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
}

function loadProblems() {
    const rawData = localStorage.getItem(STORAGE_KEY);

    if(rawData === null){
        return starterProblems.map((p) => ({...p}));
    }

    const parsedData = JSON.parse(rawData);
    return parsedData;
}

let problems = loadProblems();
saveProblems(problems);
console.log(problems);
