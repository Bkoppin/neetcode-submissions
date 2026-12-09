/**
 * Definition for a binary tree node.
 * class TreeNode {
 *     constructor(val = 0, left = null, right = null) {
 *         this.val = val;
 *         this.left = left;
 *         this.right = right;
 *     }
 * }
 */
class Solution {
    /**
     * @param {TreeNode} root
     * @return {number[]}
     */
    inorderTraversal(root) {
        let output = [];
        this.traverse(root, output)
        return output
    }

    traverse(root, output){
        if(!root) {
            return
        }
        this.traverse(root.left, output)
        output.push(root.val)
        this.traverse(root.right, output)
    }
}
