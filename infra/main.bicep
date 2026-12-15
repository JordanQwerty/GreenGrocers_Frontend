targetScope = 'subscription'

param location string = 'westeurope'

var resourceToken = uniqueString(subscription().subscriptionId, location)

resource rg 'Microsoft.Resources/resourceGroups@2024-03-01' = {
  name: 'rg-greengrocers-web'
  location: location
}

module swa 'br/public:avm/res/web/static-site:0.3.0' = {
  name: 'client'
  scope: rg
  params: {
    name: 'swa-${resourceToken}'
    location: location
    sku: 'Free'
  }
}

output endpoint string = swa.outputs.defaultHostname
output staticWebAppName string = swa.outputs.name
