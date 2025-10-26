'use client';

import { useState } from 'react';
import { useAccount, useBalance, useWriteContract } from 'wagmi';
import { parseEther } from 'viem';

const YOUR_CONTRACT = '0x55BD7D515945b43378fa86aef308BEb79EED25eB';

export function EduFundFaucet() {
  const { address, isConnected } = useAccount();
  const { data: balance, refetch } = useBalance({ address });
  const { writeContract, isPending } = useWriteContract();
  const [isLoading, setIsLoading] = useState(false);

  const handleGetETH = async () => {
    if (!address) return;

    setIsLoading(true);
    try {
      writeContract({
        address: YOUR_CONTRACT,
        abi: [
          {
            inputs: [
              {
                internalType: "string",
                name: "_newGreeting",
                type: "string",
              },
            ],
            name: "setGreeting",
            outputs: [],
            stateMutability: "payable",
            type: "function",
          },
        ],
        functionName: "setGreeting",
        args: ["Hello from EduFund!"],
        value: parseEther("0"),
      }, {
        onSuccess: (txHash) => {
          console.log('Transaction sent:', txHash);
          setTimeout(() => {
            refetch();
            setIsLoading(false);
            alert('For real ETH faucet, please use the main Scaffold-ETH page');
          }, 2000);
        },
        onError: (error) => {
          console.error('Error:', error);
          setIsLoading(false);
          alert('This is just a demo. Use main page for real faucet.');
        }
      });
    } catch (error) {
      console.error('Error:', error);
      setIsLoading(false);
    }
  };

  if (!isConnected) return null;

  return (
    <div style={{ 
      display: 'flex', 
      alignItems: 'center', 
      gap: '16px',
      background: 'linear-gradient(135deg, #f8faff, #e0e7ff)',
      padding: '12px 20px',
      borderRadius: '16px',
      border: '2px solid #c7d2fe',
      boxShadow: '0 4px 12px rgba(79, 70, 229, 0.1)'
    }}>
      <div style={{ textAlign: 'center' }}>
        <div style={{ 
          fontSize: '12px', 
          fontWeight: '600', 
          color: '#4f46e5',
          marginBottom: '4px'
        }}>
          BALANCE
        </div>
        <div style={{ 
          fontSize: '16px', 
          fontWeight: '700', 
          color: '#4f46e5'
        }}>
          {balance ? parseFloat(balance.formatted).toFixed(4) : '0.0000'} ETH
        </div>
      </div>
      
      <div style={{ width: '1px', height: '30px', background: '#c7d2fe' }}></div>
      
      <a 
        href="/" 
        style={{ 
          fontSize: '14px', 
          padding: '10px 20px',
          background: 'linear-gradient(135deg, #4f46e5, #6366f1)',
          color: 'white',
          border: 'none',
          borderRadius: '12px',
          fontWeight: '600',
          cursor: 'pointer',
          textDecoration: 'none',
          transition: 'all 0.3s ease',
          boxShadow: '0 4px 12px rgba(79, 70, 229, 0.3)'
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.background = 'linear-gradient(135deg, #4338ca, #4f46e5)';
          e.currentTarget.style.transform = 'translateY(-2px)';
          e.currentTarget.style.boxShadow = '0 8px 20px rgba(79, 70, 229, 0.4)';
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.background = 'linear-gradient(135deg, #4f46e5, #6366f1)';
          e.currentTarget.style.transform = 'translateY(0)';
          e.currentTarget.style.boxShadow = '0 4px 12px rgba(79, 70, 229, 0.3)';
        }}
      >
        💰 Get Test ETH
      </a>
    </div>
  );
}