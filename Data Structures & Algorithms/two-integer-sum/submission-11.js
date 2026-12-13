class Solution {
    /**
     * @param {number[]} nums
     * @param {number} target
     * @return {number[]}
     */

    // look through the array
    // how do we compare?
    // compare every index to every index
    // brute force not super effective

    // keep track of what we have already checked
    // use hash map to see if number exists
    // O(n) time technically, though its 2n as look through for hash
    // then check if target

    twoSum(nums, target) {
        let output = []
        let hash = {}
        for (let j = 0; j < nums.length; j++) {
            if(!hash[nums[j]]) {
                hash[nums[j]] = j
            }
        }
        let pair = 0;
        for(let i = 0; i < nums.length; i++) {
            pair = target - nums[i]
            if(hash[pair] && hash[pair] !== i) {
                output.push(hash[pair], i)
                return output
            }
        }
    }
}
