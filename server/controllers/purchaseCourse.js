import Stripe from 'stripe';
import Course from '../models/Course.js';
import { CoursePurchase } from '../models/purchaseCourse.model.js';



const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);

export const createCheckoutSession = async (req, res) => {
     try {
      const userId = req.id;
      const { courseId } = req.body;

      const course = await Course.findById(courseId);
      if (!course) {
        return res.status(404).json({ message: 'Course not found' });
      }

      const  newPurchase = new CoursePurchase({
        courseId: course._id,
        userId: userId,
        amount: course.coursePrice,
        status: 'pending',
        
      });
      const session = await stripe.checkout.sessions.create({
        payment_method_types: ['card'],
        line_items: [
          {
            price_data: {
              currency: 'inr',
              product_data: {
                name: course.courseTitle,
                description: course.courseDescription,
                images: [course.courseThumbnail],
              },
              unit_amount: course.coursePrice * 100, // Amount in paise
            },
            quantity: 1,
          },
        ],
        mode: 'payment',
        success_url: `${process.env.CLIENT_URL}/course-progress/${courseId}`,
        cancel_url: `${process.env.CLIENT_URL}/course-detail/${courseId}`,
        metadata: {
          courseId: courseId,
          userId: userId,
        },
        shipping_address_collection: {
          allowed_countries: ['IN'],
        },
      });
      if (!session.url) {
        return res.status(500).json({ message: 'Failed to create checkout session' });
      }


      newPurchase.paymentId = session.id;
      await newPurchase.save();
      return res.status(200).json({ url: session.url });

       
     } catch (error) {
      console.error('Error creating checkout session:', error);
     }
}

export const stripeWebhooks = async (request, response) => {

  let event;
  try {
    const payloadString = JSON.stringify(req.body, null, 2);
    const secret = process.env.STRIPE_WEBHOOK_SECRET;

    const header = stripe.webhooks.generateTestHeaderString({
      payload: payloadString,
      secret: secret,
    });

    event = stripe.webhooks.constructEvent(payloadString, header, secret);
  } catch (error) {
    console.error('Webhook signature verification failed.', error.message);
    response.status(400).send(`webhook Error: ${error.message}`)
  }

  //handle the event 
  switch (event.type) {
    case "payment_intent.succeeded": {
      const paymentIntent = event.data.object;
      const paymentIntentId = paymentIntent.id;

      //getting session metadeta
      const session = await stripeInstance.checkout.sessions.list({
        payment_intent: paymentIntentId,
      });

      const { orderId, userId } = session.data[0].metadata;

      //mark payment as paid
      await Order.findByIdAndUpdate(orderId, {isPaid: true})
      //clear user cart
      await User.findByIdAndUpdate(userId, {cartItems: {}});
      break;
    }
    case "payment_intent.payment_failed": {
       const paymentIntent = event.data.object;
      const paymentIntentId = paymentIntent.id;

      //getting session metadeta
      const session = await stripeInstance.checkout.sessions.list({
        payment_intent: paymentIntentId,
      });

      const { orderId } = session.data[0].metadata;
      await Order.findByIdAndDelete(orderId);
      break;


    }


    default:
      console.error(`Unhabndled event type ${event.type}`)
      break;
  }
    response.json({received: true});
}
