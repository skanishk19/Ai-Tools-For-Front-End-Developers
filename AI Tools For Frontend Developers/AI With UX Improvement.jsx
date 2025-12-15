import React, { useState, useEffect } from 'react';


const fetchAIPersonalizedCTA = async (userProfile) => {
    await new Promise(resolve => setTimeout(resolve, 300)); 
    let ctaText = "Start Your Free Trial";
    if (userProfile.user_segment === "new_visitor") {
        ctaText = "Learn How It Works"; 
    } else if (userProfile.user_segment === "high_value") {
        ctaText = "Upgrade Your Plan Today"; 
    } else if (userProfile.user_segment === "low_engagement") {
        ctaText = "Get 20% Off Instantly";
    }
    return ctaText;
};


const mockUserProfile = {
    id: 'user-456',
    user_segment: Math.random() < 0.4 ? "new_visitor" : (Math.random() < 0.6 ? "high_value" : "low_engagement"),
    device: 'desktop',
    location: 'US',
};

const PersonalizedCTA = () => {
    const [ctaText, setCtaText] = useState('Loading...');
    const [isLoading, setIsLoading] = useState(true);
    const [conversionTracked, setConversionTracked] = useState(false);
    

    useEffect(() => {
        setIsLoading(true);
        fetchAIPersonalizedCTA(mockUserProfile)
            .then(decision => {
                setCtaText(decision);
            })
            .catch(error => {
                console.error("Failed to fetch AI CTA, falling back to default.", error);
                setCtaText("Sign Up Now"); 
            })
            .finally(() => {
                setIsLoading(false);
            });
    }, []);

   
    const handleCTAClick = () => {
        if (conversionTracked) return;

        
        
      
        console.log(`[AI Feedback] Tracking reward for CTA: "${ctaText}"`);
        
        setConversionTracked(true);
        alert(`Action taken: "${ctaText}". Reward tracked for AI feedback!`);
 
    };

    return (
        <div style={styles.container}>
            <p style={styles.header}>Personalized Offer Just For You:</p>
            {isLoading ? (
                <div style={styles.loading}>AI is optimizing your experience...</div>
            ) : (
                <button 
                    onClick={handleCTAClick} 
                    style={{ 
                        ...styles.ctaButton, 
                        backgroundColor: conversionTracked ? '#28a745' : '#007bff'
                    }}
                    disabled={conversionTracked}
                >
                    {ctaText}
                </button>
            )}
            <small style={styles.info}>
                Your experience is optimized based on your segment: <strong>{mockUserProfile.user_segment}</strong>
            </small>
        </div>
    );
};

const styles = {
    container: {
        padding: '20px',
        margin: '50px auto',
        maxWidth: '400px',
        border: '1px solid #ccc',
        borderRadius: '8px',
        textAlign: 'center',
        boxShadow: '0 4px 6px rgba(0,0,0,0.1)'
    },
    header: {
        fontSize: '16px',
        color: '#555',
        marginBottom: '15px'
    },
    ctaButton: {
        padding: '12px 25px',
        fontSize: '18px',
        color: '#fff',
        border: 'none',
        borderRadius: '5px',
        cursor: 'pointer',
        transition: 'background-color 0.3s',
        minHeight: '50px'
    },
    loading: {
        fontSize: '16px',
        color: '#007bff',
        minHeight: '50px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center'
    },
    info: {
        display: 'block',
        marginTop: '15px',
        color: '#888'
    }
};

export default PersonalizedCTA;