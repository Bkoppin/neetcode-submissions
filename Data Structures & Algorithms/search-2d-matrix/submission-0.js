class Solution {
    /**
     * @param {number[][]} matrix
     * @param {number} target
     * @return {boolean}
     */
    searchMatrix(matrix, target) {
        for(let i = 0; i < matrix.length; i++) {
            let result = this.search(matrix[i], target)
            console.log(result)
            if(result === target) {
                return true
            }
        }
        return false
    }
    search(nums, target) {
        let l = 0
        let r = nums.length-1

        while(l <= r) {
            let mid = Math.floor((l+r)/2)

            if(nums[mid] < target) {
                l = mid + 1
            } else if(nums[mid] > target) {
                r = mid - 1
            } else {
                return nums[mid]
            }
        }
        return -1
    }
}
