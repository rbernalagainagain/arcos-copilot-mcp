import { SignalRGateway } from '../domain/signal-r-gateway';
import { Profile } from '../domain/profile';

export class SignalRService {
  constructor(
    private readonly signalRGateway: SignalRGateway,
    private readonly channel: string,
  ) {}

  async defineProfile(profile: Profile): Promise<string> {
    const profileId = await this.signalRGateway.invoke<string>(
      this.channel,
      'DefineProfile',
      profile,
    );

    if (!profileId) {
      throw new Error('Error invoking DefineProfile on SignalR hub');
    }

    return profileId;
  }

  subscribe(profileId: string): Promise<void> {
    return this.signalRGateway.invoke(
      this.channel,
      'SubscribeProfile',
      profileId,
    );
  }

  async unsubscribe(): Promise<void> {
    return this.signalRGateway.invoke(this.channel, 'Unsubscribe');
  }
}
