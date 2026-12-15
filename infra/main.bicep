targetScope = 'subscription'

param resourceGroupLocation string = 'westeurope'
param storageLocation string = 'germanywestcentral'

var resourceToken = uniqueString(subscription().subscriptionId, storageLocation)

resource rg 'Microsoft.Resources/resourceGroups@2024-03-01' = {
  name: 'rg-greengrocers-web'
  location: resourceGroupLocation
}

module storage 'storage.bicep' = {
  name: 'frontend-storage'
  scope: rg
  params: {
    name: 'stgg${resourceToken}'
    location: storageLocation
  }
}

output accountName string = storage.outputs.accountName
output webEndpoint string = storage.outputs.webEndpoint
