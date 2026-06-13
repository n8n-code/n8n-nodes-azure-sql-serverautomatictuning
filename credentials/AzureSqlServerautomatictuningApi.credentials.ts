import type {
        IAuthenticateGeneric,
        Icon,
        ICredentialType,
        INodeProperties,
} from 'n8n-workflow';

export class AzureSqlServerautomatictuningApi implements ICredentialType {
        name = 'N8nDevAzureSqlServerautomatictuningApi';

        displayName = 'Azure SQL Serverautomatictuning API';

        icon: Icon = { light: 'file:../nodes/AzureSqlServerautomatictuning/azure-sql-serverautomatictuning.png', dark: 'file:../nodes/AzureSqlServerautomatictuning/azure-sql-serverautomatictuning.dark.png' };

        documentationUrl = '';

        properties: INodeProperties[] = [
          {
                        displayName: 'Base URL',
                        name: 'url',
                        type: 'string',
                        default: '',
                        required: true,
                        placeholder: 'https://api.example.com',
                        description: 'The base URL of your Azure SQL Serverautomatictuning API server',
                },
                {
                        displayName: 'API Key',
                        name: 'apiKey',
                        type: 'string',
                        typeOptions: { password: true },
                        default: '',
                        required: false,
                },
        
        ];

  authenticate: IAuthenticateGeneric = {
                type: 'generic',
                properties: {
                        headers: {
                                Authorization: '=Bearer {{$credentials.apiKey}}',
                        },
                },
        };


}
