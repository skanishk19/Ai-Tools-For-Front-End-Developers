import React, { useState, useEffect, useCallback } from 'react';


const useAIOptimizer = (client_metrics) => {
  const [optimalDelay, setOptimalDelay] = useState(500); // Default to 500ms

  useEffect(() => {
  
    const fetchOptimalDelay = async () => {
      console.log('Fetching AI-optimized delay based on metrics:', client_metrics);
      
    
      await new Promise(resolve => setTimeout(resolve, 100));
     
      let predictedDelay = 500; 
      if (client_metrics.cpu < 0.3) {
   
        predictedDelay = 200; 
      } else if (client_metrics.networkLatency > 150) {

        predictedDelay = 800; 
      }


      setOptimalDelay(predictedDelay);
    };

    if (client_metrics.cpu && client_metrics.networkLatency) {
      fetchOptimalDelay();
    }
  }, [client_metrics]);

  return optimalDelay;
};


/

const useDebounce = (callback, delay) => {
  const latestCallback = React.useRef();
  latestCallback.current = callback;

  return useCallback(
    (...args) => {
      const handler = setTimeout(() => {
        latestCallback.current(...args);
      }, delay);

      return () => {
        clearTimeout(handler);
      };
    },
    [delay]
  );
};



const DynamicSearch = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [searchResults, setSearchResults] = useState([]);
  const [clientMetrics, setClientMetrics] = useState({ cpu: null, networkLatency: null });

  const aiOptimalDelay = useAIOptimizer(clientMetrics);


  useEffect(() => {

    setClientMetrics({
      cpu: Math.random() * 1,
      networkLatency: Math.random() * 200 + 50, 
    });
  }, []);


  const fetchAPI = (term) => {
    console.log(`[API CALL] Searching for: "${term}" with a delay of ${aiOptimalDelay}ms`);
  
    setSearchResults([`Result for ${term} (1)`, `Result for ${term} (2)`]);
  };

  const debouncedFetchAPI = useDebounce(fetchAPI, aiOptimalDelay);

  const handleInputChange = (event) => {
    const newTerm = event.target.value;
    setSearchTerm(newTerm);

    debouncedFetchAPI(newTerm);
  };
  
  return (
    <div className="search-container">
      <h2>AI-Optimized Search Debounce</h2>
      <p>Current AI-Suggested Delay: <strong>{aiOptimalDelay}ms</strong></p>
      <p>Simulated CPU Load: {clientMetrics.cpu ? clientMetrics.cpu.toFixed(2) : '...'}</p>
      
      <input
        type="text"
        placeholder="Start typing to search..."
        value={searchTerm}
        onChange={handleInputChange}
        style={{ padding: '10px', width: '300px' }}
      />
      
      <div className="results">
        <h3>Search Results:</h3>
        {searchResults.length > 0 ? (
          <ul>
            {searchResults.map((res, index) => <li key={index}>{res}</li>)}
          </ul>
        ) : (
          <p>No results yet.</p>
        )}
      </div>
    </div>
  );
};

export default DynamicSearch;