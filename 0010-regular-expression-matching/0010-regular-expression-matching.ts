function isMatch(s: string, p: string): boolean {
    const m = s.length;
    const n = p.length;
    
    // dp[i][j] = true if s[0..i-1] matches p[0..j-1]
    const dp: boolean[][] = Array.from({ length: m + 1 }, () => 
        new Array(n + 1).fill(false)
    );
    
    // Empty string matches empty pattern
    dp[0][0] = true;
    
    // Handle patterns like a*, a*b*, a*b*c* matching an empty string
    for (let j = 2; j <= n; j++) {
        if (p[j - 1] === '*') {
            dp[0][j] = dp[0][j - 2];
        }
    }
    
    for (let i = 1; i <= m; i++) {
        for (let j = 1; j <= n; j++) {
            if (p[j - 1] === '.' || p[j - 1] === s[i - 1]) {
                dp[i][j] = dp[i - 1][j - 1];
            } else if (p[j - 1] === '*') {
                // Case 1: Match 0 occurrences of preceding char
                dp[i][j] = dp[i][j - 2];
                
                // Case 2: Match 1 or more occurrences if preceding char matches s[i-1]
                const prevPatternChar = p[j - 2];
                if (prevPatternChar === '.' || prevPatternChar === s[i - 1]) {
                    dp[i][j] = dp[i][j] || dp[i - 1][j];
                }
            }
        }
    }
    
    return dp[m][n];
}
