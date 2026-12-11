function myAtoi(s: string): number {
    const INT_MAX: number = 2147483647;  // 2^31 - 1
    const INT_MIN: number = -2147483648; // -2^31
    
    let i: number = 0;
    const n: number = s.length;
    
    
    while (i < n && s[i] === ' ') {
        i++;
    }
    
  
    let sign: number = 1;
    if (i < n && (s[i] === '+' || s[i] === '-')) {
        sign = s[i] === '-' ? -1 : 1;
        i++;
    }
    
   
    let result: number = 0;
    const limit: number = Math.floor(INT_MAX / 10); // 214748364
    
    while (i < n && s[i] >= '0' && s[i] <= '9') {
        const digit: number = s.charCodeAt(i) - 48; // '0' এর ASCII মান 48
        
   
        if (result > limit || (result === limit && digit > 7)) {
            return sign === 1 ? INT_MAX : INT_MIN;
        }
        
        result = result * 10 + digit;
        i++;
    }
    
    return result * sign;
}
