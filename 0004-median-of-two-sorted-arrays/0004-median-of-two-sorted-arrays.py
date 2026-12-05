from typing import List

class Solution:
    def findMedianSortedArrays(self, nums1: List[int], nums2: List[int]) -> float:
        # Always perform binary search on the smaller array to ensure O(log(min(m, n))) time
        if len(nums1) > len(nums2):
            nums1, nums2 = nums2, nums1

        m, n = len(nums1), len(nums2)
        low, high = 0, m

        while low <= high:
            # Partition index for nums1 and corresponding partition index for nums2
            partitionX = (low + high) // 2
            partitionY = (m + n + 1) // 2 - partitionX

            # Handle edge cases where partition falls at the start (0) or end (length) of an array
            maxLeftX = float('-inf') if partitionX == 0 else nums1[partitionX - 1]
            minRightX = float('inf') if partitionX == m else nums1[partitionX]

            maxLeftY = float('-inf') if partitionY == 0 else nums2[partitionY - 1]
            minRightY = float('inf') if partitionY == n else nums2[partitionY]

            # Check if we have found the valid partition
            if maxLeftX <= minRightY and maxLeftY <= minRightX:
                # If combined length is even, return average of the two middle elements
                if (m + n) % 2 == 0:
                    return (max(maxLeftX, maxLeftY) + min(minRightX, minRightY)) / 2.0
                # If combined length is odd, return the max element on the left side
                else:
                    return float(max(maxLeftX, maxLeftY))
            # Too far right in nums1; move partition left
            elif maxLeftX > minRightY:
                high = partitionX - 1
            # Too far left in nums1; move partition right
            else:
                low = partitionX + 1

        raise ValueError("Input arrays are not sorted.")
