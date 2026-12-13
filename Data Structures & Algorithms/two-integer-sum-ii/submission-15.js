class Solution {
    /**
     * @param {number[]} numbers
     * @param {number} target
     * @return {number[]}
     */
    twoSum(numbers, target) {
        let l = 0
        let r = numbers.length - 1
        let sum = 0;
        while(l < r) {
            sum = numbers[l] + numbers[r]
            if(sum > target) {
                r -= 1
            } else if(target > sum){
                l += 1
            } else {
                return [l + 1, r + 1]
            }
        }
        return []
    }
}
