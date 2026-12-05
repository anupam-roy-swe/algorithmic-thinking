// function findMedianSortedArrays(nums1: number[], nums2: number[]): number {
//     // Always perform binary search on the smaller array to ensure O(log(min(m, n))) time
//     if (nums1.length > nums2.length) {
//         return findMedianSortedArrays(nums2, nums1);
//     }

//     const m = nums1.length;
//     const n = nums2.length;
//     let low = 0;
//     let high = m;

//     while (low <= high) {
//         // Partition index for nums1 and corresponding partition index for nums2
//         const partitionX = Math.floor((low + high) / 2);
//         const partitionY = Math.floor((m + n + 1) / 2) - partitionX;

//         // Handle edge cases where partition falls at the start (0) or end (length) of an array
//         const maxLeftX = partitionX === 0 ? -Infinity : nums1[partitionX - 1];
//         const minRightX = partitionX === m ? Infinity : nums1[partitionX];

//         const maxLeftY = partitionY === 0 ? -Infinity : nums2[partitionY - 1];
//         const minRightY = partitionY === n ? Infinity : nums2[partitionY];

//         // Check if we have found the valid partition
//         if (maxLeftX <= minRightY && maxLeftY <= minRightX) {
//             // If combined length is even, return average of the two middle elements
//             if ((m + n) % 2 === 0) {
//                 return (Math.max(maxLeftX, maxLeftY) + Math.min(minRightX, minRightY)) / 2;
//             } 
//             // If combined length is odd, return the max element on the left side
//             else {
//                 return Math.max(maxLeftX, maxLeftY);
//             }
//         } 
//         // Too far right in nums1; move partition left
//         else if (maxLeftX > minRightY) {
//             high = partitionX - 1;
//         } 
//         // Too far left in nums1; move partition right
//         else {
//             low = partitionX + 1;
//         }
//     }

//     throw new Error("Input arrays are not sorted.");
// }

function findMedianSortedArrays(nums1: number[], nums2: number[]): number {
    // 1. Swap references iteratively instead of making a recursive function call
    if (nums1.length > nums2.length) {
        const temp = nums1;
        nums1 = nums2;
        nums2 = temp;
    }

    const m = nums1.length;
    const n = nums2.length;
    const totalLength = m + n;
    
    // 2. Pre-calculate halfLength and parity outside the while loop
    const halfLength = (totalLength + 1) >> 1;
    const isEven = (totalLength & 1) === 0;

    let low = 0;
    let high = m;

    while (low <= high) {
        // 3. Bitwise right shift (>> 1) is faster than Math.floor((low + high) / 2)
        const partitionX = (low + high) >> 1;
        const partitionY = halfLength - partitionX;

        const maxLeftX = partitionX === 0 ? -Infinity : nums1[partitionX - 1];
        const minRightX = partitionX === m ? Infinity : nums1[partitionX];

        const maxLeftY = partitionY === 0 ? -Infinity : nums2[partitionY - 1];
        const minRightY = partitionY === n ? Infinity : nums2[partitionY];

        if (maxLeftX <= minRightY && maxLeftY <= minRightX) {
            const maxLeft = maxLeftX > maxLeftY ? maxLeftX : maxLeftY;
            if (isEven) {
                const minRight = minRightX < minRightY ? minRightX : minRightY;
                return (maxLeft + minRight) * 0.5;
            }
            return maxLeft;
        } else if (maxLeftX > minRightY) {
            high = partitionX - 1;
        } else {
            low = partitionX + 1;
        }
    }

    return 0;
}
