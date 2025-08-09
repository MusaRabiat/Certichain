/**
 * CertiChain Certificate Registry Integration Service
 * Provides TypeScript interface for interacting with the Certificate Registry Clarity contract
 */

import {
  Cl,
  ClarityValue,
  StringAsciiCV,
  UIntCV,
  PrincipalCV,
  BufferCV,
  OptionalCV,
  ResponseOkCV,
  ResponseErrorCV,
  makeContractCall,
  broadcastTransaction,
  AnchorMode,
} from '@stacks/transactions';
import { 
  StacksNetwork, 
  STACKS_TESTNET, 
  STACKS_MAINNET 
} from '@stacks/network';
import { 
  fetchCallReadOnlyFunction
} from '@stacks/transactions';

export interface CertificateData {
  certificateId: string;
  certificateType: string;
  issuer: string;
  issuerName: string;
  subject: string;
  documentHash: Uint8Array;
  metadataHash: Uint8Array;
  issueDate: number;
  expiryDate: number;
  status: number;
  lastUpdated: number;
  lastUpdatedBy: string;
}

export interface IssuerData {
  issuerName: string;
  authorizedDate: number;
  isActive: boolean;
}

export interface CertificateType {
  description: string;
  defaultValidityPeriod: number;
  requiresVerification: boolean;
  isActive: boolean;
}

export enum CertificateStatus {
  PENDING = 0,
  ISSUED = 1,
  VERIFIED = 2,
  EXPIRED = 3,
  REVOKED = 4,
}

export class CertificateRegistryClient {
  private network: StacksNetwork;
  private contractAddress: string;
  private contractName: string;

  constructor(
    contractAddress: string,
    contractName: string = 'certificate-registry',
    network: StacksNetwork = STACKS_TESTNET
  ) {
    this.network = network;
    this.contractAddress = contractAddress;
    this.contractName = contractName;
  }

  // ===== READ-ONLY FUNCTIONS =====

  /**
   * Get complete certificate details
   */
  async getCertificate(certificateId: string): Promise<CertificateData | null> {
    try {
      const result = await callReadOnlyFunction({
        contractAddress: this.contractAddress,
        contractName: this.contractName,
        functionName: 'get-certificate',
        functionArgs: [Cl.stringAscii(certificateId)],
        network: this.network,
        senderAddress: this.contractAddress,
      });

      if (result.type === 'optional' && result.value) {
        return this.parseCertificateData(result.value);
      }
      return null;
    } catch (error) {
      console.error('Error getting certificate:', error);
      throw error;
    }
  }

  /**
   * Check if certificate is valid (not expired or revoked)
   */
  async isCertificateValid(certificateId: string): Promise<boolean> {
    try {
      const result = await callReadOnlyFunction({
        contractAddress: this.contractAddress,
        contractName: this.contractName,
        functionName: 'is-certificate-valid',
        functionArgs: [Cl.stringAscii(certificateId)],
        network: this.network,
        senderAddress: this.contractAddress,
      });

      if (result.type === 'response-ok') {
        return result.value.type === 'bool' && result.value.value;
      }
      return false;
    } catch (error) {
      console.error('Error checking certificate validity:', error);
      throw error;
    }
  }

  /**
   * Get certificate status
   */
  async getCertificateStatus(certificateId: string): Promise<CertificateStatus | null> {
    try {
      const result = await callReadOnlyFunction({
        contractAddress: this.contractAddress,
        contractName: this.contractName,
        functionName: 'get-certificate-status',
        functionArgs: [Cl.stringAscii(certificateId)],
        network: this.network,
        senderAddress: this.contractAddress,
      });

      if (result.type === 'response-ok' && result.value.type === 'uint') {
        return parseInt(result.value.value) as CertificateStatus;
      }
      return null;
    } catch (error) {
      console.error('Error getting certificate status:', error);
      throw error;
    }
  }

  /**
   * Verify document hash matches certificate
   */
  async verifyDocumentHash(certificateId: string, documentHash: Uint8Array): Promise<boolean> {
    try {
      const result = await callReadOnlyFunction({
        contractAddress: this.contractAddress,
        contractName: this.contractName,
        functionName: 'verify-document-hash',
        functionArgs: [
          Cl.stringAscii(certificateId),
          Cl.buffer(documentHash),
        ],
        network: this.network,
        senderAddress: this.contractAddress,
      });

      if (result.type === 'response-ok') {
        return result.value.type === 'bool' && result.value.value;
      }
      return false;
    } catch (error) {
      console.error('Error verifying document hash:', error);
      throw error;
    }
  }

  /**
   * Check if issuer is authorized
   */
  async isIssuerAuthorized(issuerAddress: string): Promise<boolean> {
    try {
      const result = await callReadOnlyFunction({
        contractAddress: this.contractAddress,
        contractName: this.contractName,
        functionName: 'is-issuer-authorized',
        functionArgs: [Cl.principal(issuerAddress)],
        network: this.network,
        senderAddress: this.contractAddress,
      });

      if (result.type === 'response-ok') {
        return result.value.type === 'bool' && result.value.value;
      }
      return false;
    } catch (error) {
      console.error('Error checking issuer authorization:', error);
      throw error;
    }
  }

  /**
   * Get authorized issuer details
   */
  async getAuthorizedIssuer(issuerAddress: string): Promise<IssuerData | null> {
    try {
      const result = await callReadOnlyFunction({
        contractAddress: this.contractAddress,
        contractName: this.contractName,
        functionName: 'get-authorized-issuer',
        functionArgs: [Cl.principal(issuerAddress)],
        network: this.network,
        senderAddress: this.contractAddress,
      });

      if (result.type === 'optional' && result.value) {
        return this.parseIssuerData(result.value);
      }
      return null;
    } catch (error) {
      console.error('Error getting authorized issuer:', error);
      throw error;
    }
  }

  /**
   * Get certificate type details
   */
  async getCertificateType(certificateType: string): Promise<CertificateType | null> {
    try {
      const result = await callReadOnlyFunction({
        contractAddress: this.contractAddress,
        contractName: this.contractName,
        functionName: 'get-certificate-type',
        functionArgs: [Cl.stringAscii(certificateType)],
        network: this.network,
        senderAddress: this.contractAddress,
      });

      if (result.type === 'optional' && result.value) {
        return this.parseCertificateType(result.value);
      }
      return null;
    } catch (error) {
      console.error('Error getting certificate type:', error);
      throw error;
    }
  }

  /**
   * Get contract statistics
   */
  async getContractStats(): Promise<{ totalCertificates: number; contractVersion: string; currentBlock: number }> {
    try {
      const result = await callReadOnlyFunction({
        contractAddress: this.contractAddress,
        contractName: this.contractName,
        functionName: 'get-contract-stats',
        network: this.network,
        senderAddress: this.contractAddress,
      });

      if (result.type === 'response-ok' && result.value.type === 'tuple') {
        const tuple = result.value.data;
        return {
          totalCertificates: parseInt(tuple['total-certificates'].value),
          contractVersion: tuple['contract-version'].value,
          currentBlock: parseInt(tuple['current-block'].value),
        };
      }
      throw new Error('Invalid contract stats response');
    } catch (error) {
      console.error('Error getting contract stats:', error);
      throw error;
    }
  }

  // ===== TRANSACTION FUNCTIONS =====

  /**
   * Issue a new certificate (requires authorized issuer)
   */
  async issueCertificate(
    certificateId: string,
    certificateType: string,
    issuerName: string,
    subject: string,
    documentHash: Uint8Array,
    metadataHash: Uint8Array,
    expiryDate: number,
    senderKey: string
  ): Promise<string> {
    const functionArgs = [
      Cl.stringAscii(certificateId),
      Cl.stringAscii(certificateType),
      Cl.stringAscii(issuerName),
      Cl.stringAscii(subject),
      Cl.buffer(documentHash),
      Cl.buffer(metadataHash),
      Cl.uint(expiryDate),
    ];

    const txOptions = {
      contractAddress: this.contractAddress,
      contractName: this.contractName,
      functionName: 'issue-certificate',
      functionArgs,
      senderKey,
      network: this.network,
      anchorMode: AnchorMode.Any,
    };

    const transaction = await makeContractCall(txOptions);
    const result = await broadcastTransaction(transaction, this.network);
    return result.txid;
  }

  /**
   * Verify a certificate (requires authorized issuer)
   */
  async verifyCertificate(certificateId: string, senderKey: string): Promise<string> {
    const functionArgs = [Cl.stringAscii(certificateId)];

    const txOptions = {
      contractAddress: this.contractAddress,
      contractName: this.contractName,
      functionName: 'verify-certificate',
      functionArgs,
      senderKey,
      network: this.network,
      anchorMode: AnchorMode.Any,
    };

    const transaction = await makeContractCall(txOptions);
    const result = await broadcastTransaction(transaction, this.network);
    return result.txid;
  }

  /**
   * Revoke a certificate (requires issuer or contract owner)
   */
  async revokeCertificate(
    certificateId: string,
    reason: string | null,
    senderKey: string
  ): Promise<string> {
    const functionArgs = [
      Cl.stringAscii(certificateId),
      reason ? Cl.some(Cl.stringAscii(reason)) : Cl.none(),
    ];

    const txOptions = {
      contractAddress: this.contractAddress,
      contractName: this.contractName,
      functionName: 'revoke-certificate',
      functionArgs,
      senderKey,
      network: this.network,
      anchorMode: AnchorMode.Any,
    };

    const transaction = await makeContractCall(txOptions);
    const result = await broadcastTransaction(transaction, this.network);
    return result.txid;
  }

  // ===== ADMIN FUNCTIONS =====

  /**
   * Add authorized issuer (requires contract owner)
   */
  async addAuthorizedIssuer(
    issuerAddress: string,
    issuerName: string,
    ownerKey: string
  ): Promise<string> {
    const functionArgs = [
      Cl.principal(issuerAddress),
      Cl.stringAscii(issuerName),
    ];

    const txOptions = {
      contractAddress: this.contractAddress,
      contractName: this.contractName,
      functionName: 'add-authorized-issuer',
      functionArgs,
      senderKey: ownerKey,
      network: this.network,
      anchorMode: AnchorMode.Any,
    };

    const transaction = await makeContractCall(txOptions);
    const result = await broadcastTransaction(transaction, this.network);
    return result.txid;
  }

  /**
   * Register certificate type (requires contract owner)
   */
  async registerCertificateType(
    certificateType: string,
    description: string,
    validityPeriod: number,
    requiresVerification: boolean,
    ownerKey: string
  ): Promise<string> {
    const functionArgs = [
      Cl.stringAscii(certificateType),
      Cl.stringAscii(description),
      Cl.uint(validityPeriod),
      Cl.bool(requiresVerification),
    ];

    const txOptions = {
      contractAddress: this.contractAddress,
      contractName: this.contractName,
      functionName: 'register-certificate-type',
      functionArgs,
      senderKey: ownerKey,
      network: this.network,
      anchorMode: AnchorMode.Any,
    };

    const transaction = await makeContractCall(txOptions);
    const result = await broadcastTransaction(transaction, this.network);
    return result.txid;
  }

  // ===== UTILITY FUNCTIONS =====

  private parseCertificateData(data: ClarityValue): CertificateData {
    if (data.type !== 'tuple') {
      throw new Error('Invalid certificate data format');
    }

    const tuple = data.data;
    return {
      certificateId: '', // Not included in response, provided by caller
      certificateType: tuple['certificate-type'].value,
      issuer: tuple['issuer'].address,
      issuerName: tuple['issuer-name'].value,
      subject: tuple['subject'].value,
      documentHash: tuple['document-hash'].buffer,
      metadataHash: tuple['metadata-hash'].buffer,
      issueDate: parseInt(tuple['issue-date'].value),
      expiryDate: parseInt(tuple['expiry-date'].value),
      status: parseInt(tuple['status'].value),
      lastUpdated: parseInt(tuple['last-updated'].value),
      lastUpdatedBy: tuple['last-updated-by'].address,
    };
  }

  private parseIssuerData(data: ClarityValue): IssuerData {
    if (data.type !== 'tuple') {
      throw new Error('Invalid issuer data format');
    }

    const tuple = data.data;
    return {
      issuerName: tuple['issuer-name'].value,
      authorizedDate: parseInt(tuple['authorized-date'].value),
      isActive: tuple['is-active'].value,
    };
  }

  private parseCertificateType(data: ClarityValue): CertificateType {
    if (data.type !== 'tuple') {
      throw new Error('Invalid certificate type format');
    }

    const tuple = data.data;
    return {
      description: tuple['description'].value,
      defaultValidityPeriod: parseInt(tuple['default-validity-period'].value),
      requiresVerification: tuple['requires-verification'].value,
      isActive: tuple['is-active'].value,
    };
  }
}

// ===== USAGE EXAMPLES =====

/**
 * Example usage of the Certificate Registry Client
 */
export class CertificateRegistryExample {
  private client: CertificateRegistryClient;

  constructor(contractAddress: string, network?: StacksNetwork) {
    this.client = new CertificateRegistryClient(contractAddress, 'certificate-registry', network);
  }

  /**
   * Example: Complete certificate issuance workflow
   */
  async exampleCertificateWorkflow() {
    try {
      // 1. Check if issuer is authorized
      const isAuthorized = await this.client.isIssuerAuthorized('SP1ABC...');
      if (!isAuthorized) {
        console.log('Issuer not authorized');
        return;
      }

      // 2. Issue certificate
      const certificateId = 'CERT-2024-001';
      const txId = await this.client.issueCertificate(
        certificateId,
        'phytosanitary',
        'Agricultural Ministry',
        'Organic wheat export to EU',
        new Uint8Array(32), // document hash
        new Uint8Array(32), // metadata hash
        1000000, // expiry block
        'your-private-key-here'
      );

      console.log('Certificate issued, TX ID:', txId);

      // 3. Wait for transaction confirmation...
      // 4. Verify the certificate was created
      const certificate = await this.client.getCertificate(certificateId);
      console.log('Certificate details:', certificate);

      // 5. Check certificate validity
      const isValid = await this.client.isCertificateValid(certificateId);
      console.log('Certificate is valid:', isValid);

      // 6. Verify document hash
      const hashValid = await this.client.verifyDocumentHash(
        certificateId,
        new Uint8Array(32) // expected hash
      );
      console.log('Document hash valid:', hashValid);

    } catch (error) {
      console.error('Error in certificate workflow:', error);
    }
  }

  /**
   * Example: Verify existing certificate
   */
  async exampleCertificateVerification(certificateId: string) {
    try {
      // Get certificate details
      const certificate = await this.client.getCertificate(certificateId);
      if (!certificate) {
        console.log('Certificate not found');
        return;
      }

      // Check if valid
      const isValid = await this.client.isCertificateValid(certificateId);
      const status = await this.client.getCertificateStatus(certificateId);

      console.log('Certificate Verification Report:');
      console.log('- Certificate ID:', certificateId);
      console.log('- Type:', certificate.certificateType);
      console.log('- Subject:', certificate.subject);
      console.log('- Issuer:', certificate.issuerName);
      console.log('- Status:', CertificateStatus[status || 0]);
      console.log('- Valid:', isValid);
      console.log('- Issue Date:', new Date(certificate.issueDate * 1000));
      console.log('- Expiry Date:', new Date(certificate.expiryDate * 1000));

    } catch (error) {
      console.error('Error verifying certificate:', error);
    }
  }
}

export default CertificateRegistryClient;
