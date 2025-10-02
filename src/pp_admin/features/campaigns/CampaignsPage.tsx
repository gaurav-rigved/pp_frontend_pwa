import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export default function CampaignsPage() {
  return (
    <div className='space-y-6'>
      <div>
        <h1 className='text-3xl font-bold'>Campaigns</h1>
        <p className='text-muted-foreground'>Manage and monitor marketing campaigns</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Campaign Management</CardTitle>
        </CardHeader>
        <CardContent>
          <p className='text-muted-foreground'>Campaign management features coming soon...</p>
        </CardContent>
      </Card>
    </div>
  );
}
