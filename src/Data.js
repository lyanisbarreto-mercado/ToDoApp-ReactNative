const data = [
    {
        key: 1,
        completed: false, //Figure out how to make this part of a toggle rather than as a true false statement
        description: "Make the bed",
    },
    {
        key: 2,
        completed: false, //Figure out how to make this part of a toggle rather than as a true false statement
        description: "Do the laundry",
    },
    {
        key: 3,
        completed: false, //Figure out how to make this part of a toggle rather than as a true false statement
        description: "Dishes",
    },
    {
        key: 4,
        completed: false, //Figure out how to make this part of a toggle rather than as a true false statement
        description: "Finish Hw",
    }
];

export default {
    async fetchInitialDeals() {
        await new Promise(resolve => setTimeout(resolve, 500));

        return data;
    }
}