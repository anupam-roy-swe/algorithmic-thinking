class Solution:
    def myAtoi(self, s):
        INT_MAX = 2147483647   # 2^31 - 1
        INT_MIN = -2147483648  # -2^31
        
        i = 0
        n = len(s)
        
        while i < n and s[i] == ' ':
            i += 1
            
        sign = 1
        if i < n and (s[i] == '+' or s[i] == '-'):
            sign = -1 if s[i] == '-' else 1
            i += 1
            
        result = 0
        limit = INT_MAX // 10
        
        while i < n and '0' <= s[i] <= '9':
            digit = ord(s[i]) - ord('0')
            
            if result > limit or (result == limit and digit > 7):
                return INT_MAX if sign == 1 else INT_MIN
                
            result = result * 10 + digit
            i += 1
            
        return result * sign
